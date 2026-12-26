from datetime import datetime, timedelta, timezone
from typing import Annotated
from fastapi import Cookie
from backend.services.email_verification_service import send_verification_email

import jwt

from fastapi import (
    APIRouter,
    Depends,
    HTTPException,
    Response,
    status,
)

from sqlalchemy import select
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from backend.core.config import settings
from backend.core.database import get_db

from backend.core.security import (
    hash_password,
    verify_password,
    create_access_token,
    create_refresh_token,
    hash_refresh_token,
)

from backend.models.user import User
from backend.models.refresh_token import RefreshToken

from backend.schemas.auth import (
    UserSignup,
    UserLogin,
    UserResponse,
    AuthResponse,
    TokenResponse,
)

from backend.dependencies.auth import get_current_active_user


router = APIRouter(
    prefix="/api/v1/auth",
    tags=["Authentication"],
)


# =====================================
# REFRESH TOKEN HELPERS
# =====================================

def set_refresh_cookie(
    response: Response,
    token: str,
):
    response.set_cookie(
        key=settings.REFRESH_TOKEN_COOKIE_NAME,
        value=token,
        httponly=True,
        secure=settings.REFRESH_TOKEN_COOKIE_SECURE,
        samesite=settings.REFRESH_TOKEN_COOKIE_SAMESITE,
        max_age=settings.REFRESH_TOKEN_EXPIRE_DAYS * 86400,
        path="/api/v1/auth",
    )


def delete_refresh_cookie(response: Response):
    response.delete_cookie(
        key=settings.REFRESH_TOKEN_COOKIE_NAME,
        httponly=True,
        secure=settings.REFRESH_TOKEN_COOKIE_SECURE,
        samesite=settings.REFRESH_TOKEN_COOKIE_SAMESITE,
        path="/api/v1/auth",
    )


def create_refresh_session(
    db: Session,
    user: User,
) -> str:

    raw_token = create_refresh_token()

    refresh_record = RefreshToken(
        token_hash=hash_refresh_token(raw_token),
        user_id=user.id,
        expires_at=(
            datetime.now(timezone.utc)
            + timedelta(days=settings.REFRESH_TOKEN_EXPIRE_DAYS)
        ),
    )

    db.add(refresh_record)
    db.commit()

    return raw_token


def create_auth_response(
    user: User,
    refresh_token: str,
    response: Response,
) -> AuthResponse:

    set_refresh_cookie(response, refresh_token)

    access_token = create_access_token(
        data={"sub": str(user.id)}
    )

    return AuthResponse(
        message="Authentication successful",
        user=UserResponse.model_validate(user),
        token=TokenResponse(
            access_token=access_token,
        ),
    )


# =====================================
# USER SIGNUP
# =====================================

@router.post("/signup")
def signup(
    request: UserSignup,
    db: Session = Depends(get_db),
):
    email = str(request.email).lower()

    existing_user = db.scalar(
        select(User).where(User.email == email)
    )

    if existing_user:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="Email is already registered.",
        )

    user = User(
        name=request.name,
        email=email,
        hashed_password=hash_password(request.password),
        is_verified=False,
    )

    try:
        db.add(user)
        db.flush()

        send_verification_email(db, user)

    except Exception:
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Unable to complete registration. Please try again.",
        )

    db.refresh(user)

    return {
        "message": "Account created. Please check your email to verify your account.",
        "user": UserResponse.model_validate(user),
    }


# =====================================
# USER LOGIN
# =====================================

@router.post(
    "/login",
    response_model=AuthResponse,
)
def login(
    user_data: UserLogin,
    response: Response,
    db: Annotated[Session, Depends(get_db)],
):

    email = str(user_data.email).strip().lower()

    user = db.scalar(
        select(User).where(User.email == email)
    )

    if user is None or not verify_password(
        user_data.password,
        user.hashed_password,
    ):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password",
            headers={"WWW-Authenticate": "Bearer"},
        )
    
    if not user.is_verified:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Please verify your email before logging in.",
        )

    if not user.is_active:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Your account is inactive",
        )

    refresh_token = create_refresh_session(db, user)

    return create_auth_response(
        user,
        refresh_token,
        response,
    )


@router.get(
    "/me",
    response_model=UserResponse,
)
def get_authenticated_user(
    current_user: Annotated[
        User,
        Depends(get_current_active_user),
    ],
) -> User:
    return current_user


# =====================================
# REFRESH ACCESS TOKEN
# =====================================

@router.post(
    "/refresh",
    response_model=TokenResponse,
)
def refresh_access_token(
    response: Response,
    db: Annotated[Session, Depends(get_db)],
    refresh_token: Annotated[
        str | None,
        Cookie(alias=settings.REFRESH_TOKEN_COOKIE_NAME)
    ] = None,
):

    if not refresh_token:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Refresh token is missing",
        )

    token_hash = hash_refresh_token(refresh_token)

    # Lock token record to prevent concurrent rotation
    stored_token = db.scalar(
        select(RefreshToken)
        .where(RefreshToken.token_hash == token_hash)
        .with_for_update()
    )

    if stored_token is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid refresh token",
        )

    now = datetime.now(timezone.utc)

    # Detect refresh token reuse
    if stored_token.revoked_at is not None:

        family_tokens = db.scalars(
            select(RefreshToken).where(
                RefreshToken.family_id == stored_token.family_id,
                RefreshToken.revoked_at.is_(None),
            )
        ).all()

        for token in family_tokens:
            token.revoked_at = now

        db.commit()

        delete_refresh_cookie(response)

        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Refresh token reuse detected. Please login again.",
        )

    # Check expiry
    if stored_token.expires_at <= now:

        stored_token.revoked_at = now
        db.commit()

        delete_refresh_cookie(response)

        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Refresh token expired. Please login again.",
        )

    # Get user
    user = db.get(User, stored_token.user_id)

    if user is None or not user.is_active:

        stored_token.revoked_at = now
        db.commit()

        delete_refresh_cookie(response)

        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="User account is unavailable",
        )

    # Generate new refresh token
    new_raw_token = create_refresh_token()

    new_record = RefreshToken(
        token_hash=hash_refresh_token(new_raw_token),
        user_id=user.id,
        family_id=stored_token.family_id,
        expires_at=(
            now + timedelta(days=settings.REFRESH_TOKEN_EXPIRE_DAYS)
        ),
    )

    db.add(new_record)
    db.flush()

    # Revoke previous token
    stored_token.revoked_at = now
    stored_token.replaced_by_id = new_record.id

    db.commit()

    # Update refresh cookie
    set_refresh_cookie(response, new_raw_token)

    # Generate new access token
    access_token = create_access_token(
        data={"sub": str(user.id)}
    )

    return TokenResponse(
        access_token=access_token,
    )


# =====================================
# USER LOGOUT
# =====================================

@router.post(
    "/logout",
    status_code=status.HTTP_200_OK,
)
def logout(
    response: Response,
    db: Annotated[Session, Depends(get_db)],
    refresh_token: Annotated[
        str | None,
        Cookie(alias=settings.REFRESH_TOKEN_COOKIE_NAME)
    ] = None,
):

    if refresh_token:

        token_hash = hash_refresh_token(refresh_token)

        stored_token = db.scalar(
            select(RefreshToken).where(
                RefreshToken.token_hash == token_hash
            )
        )

        if stored_token and stored_token.revoked_at is None:

            stored_token.revoked_at = datetime.now(timezone.utc)

            db.commit()

    delete_refresh_cookie(response)

    return {
        "message": "Logged out successfully"
    }
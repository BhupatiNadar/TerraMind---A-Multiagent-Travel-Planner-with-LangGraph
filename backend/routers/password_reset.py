from fastapi import APIRouter, Depends, HTTPException , status
from sqlalchemy import select
from sqlalchemy.orm import Session

from backend.core.database import get_db
from backend.models.user import User
from backend.schemas.password_reset import (
    ForgotPasswordRequest,
    ForgotPasswordResponse,
    ResetPasswordRequest,
    ResetPasswordResponse
)
from backend.services.password_reset_service import (
    send_password_reset_email,
    reset_user_password
)


router = APIRouter(
    prefix="/api/v1/auth",
    tags=["Password Reset"],
)


GENERIC_RESPONSE = (
    "If an eligible account exists for this email, "
    "a password reset link will be sent."
)


@router.post(
    "/forgot-password",
    response_model=ForgotPasswordResponse,
)
def forgot_password(
    request: ForgotPasswordRequest,
    db: Session = Depends(get_db),
):
    email = str(request.email).lower()

    user = db.scalar(
        select(User).where(User.email == email)
    )

    # Only active and verified accounts can request password resets.
    if (
        user is not None
        and user.is_active
        and user.is_verified
    ):
        try:
            send_password_reset_email(db, user)

        except RuntimeError:
            # Avoid revealing whether an account exists.
            # Log the underlying exception securely in production.
            pass

    return {
        "message": GENERIC_RESPONSE
    }
    

@router.post(
    "/reset-password",
    response_model=ResetPasswordResponse,
)
def reset_password(
    request: ResetPasswordRequest,
    db: Session = Depends(get_db),
):
    success = reset_user_password(
        db=db,
        raw_token=request.token,
        new_password=request.new_password,
    )

    if not success:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid, expired, or already used password reset link.",
        )

    return {
        "message": (
            "Password reset successfully. "
            "Please log in using your new password."
        )
    }
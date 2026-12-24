from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import select
from sqlalchemy.orm import Session

from backend.core.database import get_db
from backend.models.user import User
from backend.schemas.email_verification import (
    VerifyEmailRequest,
    ResendVerificationRequest,
    EmailVerificationResponse,
)
from backend.services.email_verification_service import (
    send_verification_email,
    verify_email_token,
)


router = APIRouter(
    prefix="/api/v1/auth",
    tags=["Email Verification"],
)


@router.post(
    "/verify-email",
    response_model=EmailVerificationResponse,
)
def verify_email(
    request: VerifyEmailRequest,
    db: Session = Depends(get_db),
):
    user = verify_email_token(db, request.token)

    if user is None:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid or expired verification link.",
        )

    return {
        "message": "Email verified successfully. You can now log in."
    }


@router.post(
    "/resend-verification",
    response_model=EmailVerificationResponse,
)
def resend_verification(
    request: ResendVerificationRequest,
    db: Session = Depends(get_db),
):
    email = str(request.email).lower()

    user = db.scalar(
        select(User).where(User.email == email)
    )

    # Return the same response whether the account exists or not.
    # This prevents exposing registered email addresses.
    generic_message = (
        "If an unverified account exists for this email, "
        "a verification email will be sent."
    )

    if user is None or user.is_verified or not user.is_active:
        return {"message": generic_message}

    try:
        send_verification_email(db, user)
    except RuntimeError:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Unable to send verification email. Please try again later.",
        )

    return {"message": generic_message}
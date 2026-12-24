from datetime import datetime, timedelta, timezone
from urllib.parse import urlencode

from sqlalchemy import select, update
from sqlalchemy.orm import Session

from backend.core.config import settings
from backend.core.security import (
    create_email_verification_token,
    hash_email_verification_token,
)
from backend.models.email_verification_token import EmailVerificationToken
from backend.models.user import User
from backend.services.email_service import send_email


VERIFICATION_TOKEN_EXPIRE_MINUTES = 30


def send_verification_email(
    db: Session,
    user: User,
) -> None:
    """Create, store and email a verification token."""

    if user.is_verified:
        return

    raw_token = create_email_verification_token()
    token_hash = hash_email_verification_token(raw_token)

    now = datetime.now(timezone.utc)

    # Invalidate previous unused verification tokens.
    db.execute(
        update(EmailVerificationToken)
        .where(
            EmailVerificationToken.user_id == user.id,
            EmailVerificationToken.used_at.is_(None),
        )
        .values(used_at=now)
    )

    verification_token = EmailVerificationToken(
        user_id=user.id,
        token_hash=token_hash,
        expires_at=now + timedelta(
            minutes=VERIFICATION_TOKEN_EXPIRE_MINUTES
        ),
    )

    db.add(verification_token)
    db.commit()

    # Build the frontend verification URL.
    query = urlencode({"token": raw_token})
    verification_url = (
        f"{settings.FRONTEND_URL.rstrip('/')}"
        f"/verify-email?{query}"
    )

    text_body = f"""
Hello {user.name},

Welcome to TerraMind!

Please verify your email address using this link:

{verification_url}

This link expires in 30 minutes.

If you did not create a TerraMind account, you can ignore this email.

TerraMind Team
"""

    html_body = f"""
    <html>
        <body>
            <h2>Welcome to TerraMind!</h2>
            <p>Hello {user.name},</p>
            <p>Please verify your email address to activate your account.</p>
            <p>
                <a href="{verification_url}">
                    Verify My Email
                </a>
            </p>
            <p>This link expires in 30 minutes.</p>
            <p>TerraMind Team</p>
        </body>
    </html>
    """

    send_email(
        to_email=user.email,
        subject="Verify your TerraMind email",
        body=text_body,
        html_body=html_body,
    )


def verify_email_token(
    db: Session,
    raw_token: str,
) -> User | None:
    """Validate a token and mark its user as verified."""

    token_hash = hash_email_verification_token(raw_token)
    now = datetime.now(timezone.utc)

    verification = db.scalar(
        select(EmailVerificationToken)
        .where(
            EmailVerificationToken.token_hash == token_hash,
            EmailVerificationToken.used_at.is_(None),
        )
        .with_for_update()
    )

    if verification is None:
        return None

    expires_at = verification.expires_at

    # Handle databases that return a naive datetime.
    if expires_at.tzinfo is None:
        expires_at = expires_at.replace(tzinfo=timezone.utc)

    if expires_at <= now:
        verification.used_at = now
        db.commit()
        return None

    user = db.get(User, verification.user_id)

    if user is None or not user.is_active:
        verification.used_at = now
        db.commit()
        return None

    user.is_verified = True
    verification.used_at = now

    db.commit()
    db.refresh(user)

    return user
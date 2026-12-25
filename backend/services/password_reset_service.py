from datetime import datetime, timedelta, timezone
from html import escape
from urllib.parse import urlencode

from sqlalchemy import update,select
from sqlalchemy.orm import Session

from backend.core.config import settings
from backend.core.security import (
    create_password_reset_token,
    hash_password_reset_token,
    hash_password,
)
from backend.models.password_reset_token import PasswordResetToken
from backend.models.user import User
from backend.services.email_service import send_email
from backend.models.refresh_token import RefreshToken


PASSWORD_RESET_TOKEN_EXPIRE_MINUTES = 30


def send_password_reset_email(
    db: Session,
    user: User,
) -> None:
    """Generate, store and email a password-reset token."""

    raw_token = create_password_reset_token()
    token_hash = hash_password_reset_token(raw_token)

    now = datetime.now(timezone.utc)

    # Invalidate previously issued unused reset tokens.
    db.execute(
        update(PasswordResetToken)
        .where(
            PasswordResetToken.user_id == user.id,
            PasswordResetToken.used_at.is_(None),
        )
        .values(used_at=now)
    )

    reset_token = PasswordResetToken(
        user_id=user.id,
        token_hash=token_hash,
        expires_at=now + timedelta(
            minutes=PASSWORD_RESET_TOKEN_EXPIRE_MINUTES
        ),
    )

    db.add(reset_token)
    db.commit()

    query = urlencode({"token": raw_token})

    reset_url = (
        f"{settings.FRONTEND_URL.rstrip('/')}"
        f"/reset-password?{query}"
    )

    safe_name = escape(user.name)

    text_body = f"""
Hello {user.name},

We received a request to reset your TerraMind password.

Use this link to reset your password:

{reset_url}

This link expires in 30 minutes and can only be used once.

If you did not request a password reset, you can ignore this email.

TerraMind Team
"""

    html_body = f"""
    <html>
        <body>
            <h2>Password Reset Request</h2>

            <p>Hello {safe_name},</p>

            <p>
                We received a request to reset your TerraMind password.
            </p>

            <p>
                <a href="{escape(reset_url, quote=True)}">
                    Reset My Password
                </a>
            </p>

            <p>
                This link expires in 30 minutes and can only be used once.
            </p>

            <p>
                If you did not request this, you can safely ignore this email.
            </p>

            <p>TerraMind Team</p>
        </body>
    </html>
    """

    send_email(
        to_email=user.email,
        subject="Reset your TerraMind password",
        body=text_body,
        html_body=html_body,
    )
    

def reset_user_password(
    db: Session,
    raw_token: str,
    new_password: str,
) -> bool:
    """
    Validate a password-reset token, update the password,
    and revoke all active refresh-token sessions.

    Returns:
        True if password reset succeeds, otherwise False.
    """

    token_hash = hash_password_reset_token(raw_token)
    now = datetime.now(timezone.utc)

    # Lock the token row to prevent concurrent token reuse.
    reset_token = db.scalar(
        select(PasswordResetToken)
        .where(
            PasswordResetToken.token_hash == token_hash,
            PasswordResetToken.used_at.is_(None),
        )
        .with_for_update()
    )

    if reset_token is None:
        return False

    expires_at = reset_token.expires_at

    if expires_at.tzinfo is None:
        expires_at = expires_at.replace(tzinfo=timezone.utc)

    if expires_at <= now:
        reset_token.used_at = now
        db.commit()
        return False

    user = db.get(User, reset_token.user_id)

    if user is None or not user.is_active:
        reset_token.used_at = now
        db.commit()
        return False

    try:
        # Hash the new password using Argon2.
        user.hashed_password = hash_password(new_password)

        # Mark the reset token as used.
        reset_token.used_at = now

        # Revoke every active refresh-token session.
        db.execute(
            update(RefreshToken)
            .where(
                RefreshToken.user_id == user.id,
                RefreshToken.revoked_at.is_(None),
            )
            .values(revoked_at=now)
        )

        db.commit()

        return True

    except Exception:
        db.rollback()
        raise
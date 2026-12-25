from datetime import datetime, timedelta, timezone
from typing import Any

import jwt
from pwdlib import PasswordHash

from backend.core.config import settings

import hashlib
import secrets


# Initialize Argon2 password hasher
password_hasher = PasswordHash.recommended()


# --------------------------------
# PASSWORD HASHING
# --------------------------------

def hash_password(password: str) -> str:
    """
    Hash a plain-text password using Argon2.
    """

    return password_hasher.hash(password)


def verify_password(
    plain_password: str,
    hashed_password: str
) -> bool:
    """
    Verify a plain-text password against its hash.
    """

    return password_hasher.verify(
        plain_password,
        hashed_password
    )


# --------------------------------
# JWT ACCESS TOKEN
# --------------------------------

def create_access_token(
    data: dict[str, Any],
    expires_delta: timedelta | None = None
) -> str:
    """
    Generate a JWT access token.
    """

    to_encode = data.copy()

    if expires_delta is None:
        expires_delta = timedelta(
            minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES
        )

    expire = datetime.now(timezone.utc) + expires_delta

    to_encode.update({
        "exp": expire,
        "iat": datetime.now(timezone.utc),
        "type": "access"
    })

    encoded_jwt = jwt.encode(
        to_encode,
        settings.JWT_SECRET_KEY,
        algorithm=settings.JWT_ALGORITHM
    )

    return encoded_jwt


# --------------------------------
# JWT TOKEN VERIFICATION
# --------------------------------

def decode_access_token(token: str) -> dict[str, Any]:
    """
    Decode and verify a JWT access token.
    """

    payload = jwt.decode(
        token,
        settings.JWT_SECRET_KEY,
        algorithms=[settings.JWT_ALGORITHM]
    )

    if payload.get("type") != "access":
        raise jwt.InvalidTokenError("Invalid token type")

    return payload


# =====================================
# REFRESH TOKEN GENERATION
# =====================================

def create_refresh_token() -> str:
    """
    Generate a cryptographically secure
    opaque refresh token.
    """

    return secrets.token_urlsafe(64)


# =====================================
# REFRESH TOKEN HASHING
# =====================================

def hash_refresh_token(token: str) -> str:
    """
    Hash refresh token using SHA-256.
    """

    return hashlib.sha256(
        token.encode("utf-8")
    ).hexdigest()
    

def create_email_verification_token() -> str:
    """Generate a cryptographically secure verification token."""
    return secrets.token_urlsafe(32)


def hash_email_verification_token(token: str) -> str:
    """Store only the SHA-256 hash of the verification token."""
    return hashlib.sha256(token.encode("utf-8")).hexdigest()


def create_password_reset_token() -> str:
    """Generate a secure password-reset token."""
    return secrets.token_urlsafe(32)


def hash_password_reset_token(token: str) -> str:
    """Hash a password-reset token before database storage."""
    return hashlib.sha256(token.encode("utf-8")).hexdigest()
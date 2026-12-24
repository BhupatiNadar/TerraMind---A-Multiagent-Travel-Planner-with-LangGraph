from datetime import datetime
from typing import Literal

from pydantic import (
    BaseModel,
    ConfigDict,
    EmailStr,
    Field,
)


# =====================================
# USER SIGNUP SCHEMA
# =====================================

class UserSignup(BaseModel):

    name: str = Field(
        min_length=2,
        max_length=100
    )

    email: EmailStr

    password: str = Field(
        min_length=8,
        max_length=128
    )


# =====================================
# USER LOGIN SCHEMA
# =====================================

class UserLogin(BaseModel):

    email: EmailStr

    password: str = Field(
        min_length=1,
        max_length=128
    )


# =====================================
# USER RESPONSE SCHEMA
# =====================================

class UserResponse(BaseModel):

    id: int

    name: str

    email: EmailStr

    is_active: bool

    created_at: datetime

    model_config = ConfigDict(
        from_attributes=True
    )


# =====================================
# TOKEN RESPONSE SCHEMA
# =====================================

class TokenResponse(BaseModel):

    access_token: str

    token_type: Literal["bearer"] = "bearer"


# =====================================
# AUTHENTICATION RESPONSE SCHEMA
# =====================================

class AuthResponse(BaseModel):

    message: str

    user: UserResponse

    token: TokenResponse
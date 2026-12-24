from typing import Annotated

from fastapi import APIRouter, Depends

from backend.dependencies.auth import (
    get_current_user,
    get_current_active_user,
)

from backend.models.user import User


router = APIRouter(
    prefix="/api/v1/test",
    tags=["Authentication Testing"],
)


@router.get("/protected")
def protected_route(
    current_user: Annotated[
        User,
        Depends(get_current_active_user)
    ],
):

    return {
        "message": "Authentication successful!",
        "user_id": current_user.id,
        "name": current_user.name,
        "email": current_user.email,
    }
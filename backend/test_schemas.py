from backend.schemas.auth import (
    UserSignup,
    UserLogin,
)


# Test signup validation
user = UserSignup(
    name="Bhupati Nadar",
    email="bhupati@example.com",
    password="TerraMind@123"
)

print("Signup validation successful!")
print(user.model_dump(exclude={"password"}))


# Test login validation
login = UserLogin(
    email="bhupati@example.com",
    password="TerraMind@123"
)

print("Login validation successful!")
print(login.email)
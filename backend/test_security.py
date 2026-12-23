from backend.core.security import (
    hash_password,
    verify_password,
    create_access_token,
    decode_access_token
)


# Test password hashing
password = "TerraMind@123"

hashed = hash_password(password)

print("Hashed password:", hashed)


# Test password verification
print(
    "Correct password:",
    verify_password(password, hashed)
)

print(
    "Incorrect password:",
    verify_password("WrongPassword", hashed)
)


# Test JWT
token = create_access_token(
    data={"sub": "1"}
)

print("JWT Token:", token)


# Test JWT verification
payload = decode_access_token(token)

print("Decoded payload:", payload)
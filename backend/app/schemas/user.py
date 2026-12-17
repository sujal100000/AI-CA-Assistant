from pydantic import Field, field_validator, BaseModel, EmailStr, ConfigDict


# Schema for user registration
class UserCreate(BaseModel):
    full_name: str = Field(max_length=100, pattern=r"\S")
    email: EmailStr
    username: str = Field(max_length=50, pattern=r"^\S+$")
    password: str = Field(min_length=8)

    @field_validator("password")
    @classmethod
    def password_bytes(cls, value):
        if len(value.encode()) > 72:
            raise ValueError("Password exceeds 72 bytes")
        return value


# Schema for login
class UserLogin(BaseModel):
    username: str
    password: str


# Schema for API responses
class UserResponse(BaseModel):
    id: int
    full_name: str
    email: EmailStr
    username: str

    model_config = ConfigDict(from_attributes=True)


class Token(BaseModel):
    access_token: str
    token_type: str

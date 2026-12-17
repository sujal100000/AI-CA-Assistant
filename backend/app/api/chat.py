from fastapi import APIRouter, Depends
from pydantic import BaseModel, Field



from app.dependencies.auth import get_current_user
from app.models.user import User
from app.services.ai_service import generate_response

router = APIRouter(prefix="/chat", tags=["Chat"])


class ChatRequest(BaseModel):
    message: str = Field(max_length=4000, pattern=r"\S")


@router.post("")
def chat(
    request: ChatRequest,
    current_user: User = Depends(get_current_user),
):
    return {"user": current_user.username, "response": generate_response(request.message)}

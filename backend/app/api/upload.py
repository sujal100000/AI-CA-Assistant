from secrets import token_hex
from threading import Lock, Timer
from fastapi import APIRouter, Depends, HTTPException, UploadFile

from app.dependencies.auth import get_current_user
from app.services.document_service import extract_pdf_text

router = APIRouter()
LIMIT = 5 * 1024 * 1024
_documents = {}
_lock = Lock()


def discard(key):
    with _lock:
        _documents.pop(key, None)


def document_text(filename: str, user=Depends(get_current_user)):
    with _lock:
        text = _documents.get((user.id, filename))
    if text is None:
        raise HTTPException(404, "Document unavailable. Upload it again.")
    return text


@router.post("/upload")
def upload_file(file: UploadFile, user=Depends(get_current_user)):
    data = file.file.read(LIMIT + 1)
    if len(data) > LIMIT:
        raise HTTPException(413, "Maximum PDF size is 5 MiB.")
    text = extract_pdf_text(data)
    handle = token_hex(16)
    key = (user.id, handle)
    with _lock:
        if len(_documents) >= 100:
            raise HTTPException(503, "Document capacity reached. Try again later.")
        _documents[key] = text
    timer = Timer(600, discard, args=(key,))
    timer.daemon = True
    timer.start()
    return {"filename": handle, "characters": len(text)}

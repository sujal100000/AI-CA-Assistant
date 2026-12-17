from fastapi import APIRouter, Depends, Response

from app.api.upload import document_text
from app.services.ai_service import analyze_document
from app.services.report_service import generate_report

router = APIRouter()


@router.post("/analyze")
def analyze_report(filename: str, text: str = Depends(document_text)):
    return {"filename": filename, "analysis": analyze_document(text)}


@router.post("/generate-report")
def create_report(text: str = Depends(document_text)):
    return Response(generate_report(analyze_document(text)), media_type="application/pdf",
                    headers={"Content-Disposition": "attachment; filename=analysis.pdf",
                             "Cache-Control": "no-store"})

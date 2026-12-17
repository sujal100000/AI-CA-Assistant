from io import BytesIO
from pypdf import PdfReader
from fastapi import HTTPException


def extract_pdf_text(data: bytes) -> str:
    if not data.startswith(b"%PDF-"):
        raise HTTPException(415, "Choose a PDF file.")
    try:
        reader = PdfReader(BytesIO(data))
        if reader.is_encrypted or len(reader.pages) > 30:
            raise HTTPException(422, "Use an unlocked PDF with at most 30 pages.")
        parts = []
        remaining = 12000
        for page in reader.pages:
            chunk = (page.extract_text() or "").strip()
            if chunk:
                parts.append(chunk[:remaining])
                remaining -= len(chunk) + 1
                if remaining <= 0:
                    break
    except HTTPException:
        raise
    except Exception:
        raise HTTPException(422, "Cannot read this PDF.") from None
    if not parts:
        raise HTTPException(422, "No readable text. Scanned pages require OCR.")
    return "\n".join(parts)

"""PDF text extraction using PyMuPDF and pdfplumber."""

import fitz
import pdfplumber


def extract_text_from_pdf(file_bytes: bytes) -> str:
    """Extract text from PDF bytes using PyMuPDF, with pdfplumber fallback."""
    try:
        text = _extract_with_pymupdf(file_bytes)
        if text.strip():
            return text.strip()
    except Exception:
        pass

    try:
        text = _extract_with_pdfplumber(file_bytes)
        if text.strip():
            return text.strip()
    except Exception:
        pass

    return ""


def _extract_with_pymupdf(file_bytes: bytes) -> str:
    doc = fitz.open(stream=file_bytes, filetype="pdf")
    pages = [page.get_text() for page in doc]
    doc.close()
    return "\n".join(pages)


def _extract_with_pdfplumber(file_bytes: bytes) -> str:
    import io

    pages = []
    with pdfplumber.open(io.BytesIO(file_bytes)) as pdf:
        for page in pdf.pages:
            txt = page.extract_text()
            if txt:
                pages.append(txt)
    return "\n".join(pages)

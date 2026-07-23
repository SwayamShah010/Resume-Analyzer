"""Resume parser — reads PDF / DOCX / TXT and returns clean text."""

from parser.text_cleaner import clean_text


def parse_resume(file_bytes: bytes, file_name: str) -> str:
    """Extract and clean text from a resume file.

    Args:
        file_bytes: Raw file content as bytes.
        file_name: Original file name used to determine type.

    Returns:
        Cleaned plain text.
    """
    ext = file_name.rsplit(".", 1)[-1].lower() if "." in file_name else ""

    if ext == "pdf":
        from parser.pdf_parser import extract_text_from_pdf
        text = extract_text_from_pdf(file_bytes)
    elif ext == "docx":
        from parser.docx_parser import extract_text_from_docx
        text = extract_text_from_docx(file_bytes)
    elif ext == "txt":
        text = file_bytes.decode("utf-8", errors="ignore")
    else:
        raise ValueError(
            f"Unsupported file type '.{ext}'. Please upload a PDF, DOCX, or TXT file."
        )

    if not text.strip():
        raise ValueError(
            "No text could be extracted from the file. "
            "If it's a PDF, the content may be embedded in images."
        )

    return clean_text(text)


def parse_text_resume(text: str) -> str:
    """Clean raw pasted text."""
    return clean_text(text)

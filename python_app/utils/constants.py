"""Constants and configuration for the application."""

import os

# Paths
BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA_DIR = os.path.join(BASE_DIR, "data")
OUTPUT_DIR = os.path.join(BASE_DIR, "outputs")
REPORTS_DIR = os.path.join(OUTPUT_DIR, "reports")
GRAPHS_DIR = os.path.join(OUTPUT_DIR, "graphs")

# Score weights
SCORE_WEIGHTS = {
    "skill_match": 40,
    "experience": 20,
    "education": 15,
    "projects": 15,
    "formatting": 10,
}

# Category colors for charts
CATEGORY_COLORS = {
    "Programming": "#3b82f6",
    "AI/ML": "#10b981",
    "Data": "#f59e0b",
    "Web": "#ec4899",
    "Database": "#8b5cf6",
    "Cloud": "#06b6d4",
    "DevOps": "#ef4444",
    "Tools": "#14b8a6",
    "Soft": "#f97316",
    "Other": "#64748b",
}

CATEGORY_ORDER = [
    "Programming", "AI/ML", "Data", "Web", "Database",
    "Cloud", "DevOps", "Tools", "Soft", "Other",
]

# Regex patterns
EMAIL_RE = r"[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}"
PHONE_RE = r"(\+?\d[\d\s().\-]{8,}\d)"
LINKEDIN_RE = r"(?:linkedin\.com/in/|linkedin\.com/pub/)[a-zA-Z0-9_-]+"
GITHUB_RE = r"(?:github\.com/)[a-zA-Z0-9_-]+"

SECTION_PATTERNS = {
    "contact": [r"\b(contact|phone|email|address)\b"],
    "email": [EMAIL_RE],
    "phone": [PHONE_RE],
    "linkedin": [LINKEDIN_RE],
    "github": [GITHUB_RE],
    "skills": [r"\b(skills|technical skills|core competencies|technologies)\b"],
    "education": [r"\b(education|academic|university|college|degree|bachelor|master|phd|b\.?sc|m\.?sc)\b"],
    "experience": [r"\b(experience|employment|work history|professional experience|internship)\b"],
    "projects": [r"\b(projects|portfolio|case study|case studies)\b"],
    "summary": [r"\b(summary|objective|profile|about me|summary of qualifications)\b"],
    "certifications": [r"\b(certification|certificate|certified|licenses?|accreditation)\b"],
}

for _dir in (OUTPUT_DIR, REPORTS_DIR, GRAPHS_DIR):
    os.makedirs(_dir, exist_ok=True)

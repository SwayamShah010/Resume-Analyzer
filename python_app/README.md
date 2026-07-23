# AI Resume Analyzer (ResumeLens)

An AI-powered resume analysis web app built with **Streamlit + Python**. Upload a resume (PDF/DOCX/TXT), paste a job description, and get an instant resume score, skill gap analysis, ATS compatibility check, charts, and a downloadable PDF report.

## Features

- **Resume Parser** — Extracts text from PDF (PyMuPDF + pdfplumber) and DOCX (python-docx) files
- **NLP Processing** — Tokenization, stopword removal, optional lemmatization (spaCy/NLTK with fallbacks)
- **Skill Extraction** — 180+ skills indexed across 10 categories with alias matching
- **Skill Matching Engine** — Compares resume skills against job description skills
- **Resume Scoring Engine** — Weighted score (0–100) across skill match (40%), experience (20%), education (15%), projects (15%), formatting (10%)
- **ATS Checker** — 10-point compatibility check with formatting penalty detection
- **Suggestion Engine** — Prioritized suggestions (critical / improvement / tip)
- **Visualization** — Gauge charts, donut chart, radar chart, bar charts (Plotly)
- **Report Generator** — Downloadable PDF report with all scores, skills, and suggestions (ReportLab)

## Project Structure

```
python_app/
│
├── app.py                     # Streamlit entry point
├── main_analysis.py           # Analysis pipeline orchestrator
├── requirements.txt
├── README.md
│
├── data/
│   ├── skills.csv             # 180+ skills with categories and aliases
│   ├── job_roles.json         # 5 job role templates with sample JDs
│   ├── stopwords.txt
│   └── sample_resumes/
│       └── sample_resume.txt
│
├── models/
│   ├── resume_scorer.py       # Weighted scoring engine
│   ├── ats_score.py           # ATS compatibility checker
│   ├── skill_matcher.py       # Skill comparison engine
│   └── suggestion_engine.py   # Improvement suggestions
│
├── parser/
│   ├── pdf_parser.py          # PDF text extraction (PyMuPDF + pdfplumber)
│   ├── docx_parser.py         # DOCX text extraction (python-docx)
│   ├── text_cleaner.py        # Text normalization
│   └── resume_parser.py       # Unified parser entry point
│
├── nlp/
│   ├── preprocessing.py       # Tokenization, stopwords, lemmatization
│   ├── skill_extractor.py     # Skill database + phrase matching
│   ├── keyword_extractor.py   # Frequency-based keyword extraction
│   └── similarity.py          # Jaccard & cosine similarity
│
├── utils/
│   ├── charts.py              # Plotly chart generators
│   ├── helper.py              # Contact info & section detection
│   ├── constants.py           # Config, paths, regex patterns
│   └── report_generator.py    # PDF report (ReportLab)
│
├── assets/
│   └── (logo / style assets)
│
├── outputs/
│   ├── reports/               # Generated PDF reports
│   └── graphs/                # Saved chart images
│
└── tests/
    ├── test_parser.py
    ├── test_nlp.py
    └── test_scoring.py
```

## Installation

```bash
cd python_app
pip install -r requirements.txt
```

### Optional: spaCy language model

The app works without spaCy (uses fallback lemmatization), but for better NLP:

```bash
python -m spacy download en_core_web_sm
```

## Running the App

```bash
streamlit run app.py
```

The app opens in your browser at `http://localhost:8501`.

## Usage

1. **Upload** your resume (PDF, DOCX, or TXT) — or click "Try with sample resume"
2. **Select** a job role template or paste your own job description
3. **Click "Analyze Resume"** to get:
   - Resume Score (0–100) with weighted breakdown
   - ATS Compatibility Score with 10-point checklist
   - Matched, missing, and all found skills
   - Skill category coverage radar chart
   - Keyword comparison between JD and resume
   - Prioritized improvement suggestions
4. **Download** a full PDF report

## How Scoring Works

| Factor        | Weight | What's measured |
|---------------|--------|-----------------|
| Skill Match   | 40%    | Ratio of JD skills found in resume |
| Experience    | 20%    | Section presence, years, action verbs |
| Education     | 15%    | Section presence, degree level, GPA |
| Projects      | 15%    | Section presence, project indicators, GitHub |
| Formatting    | 10%    | Summary, skills section, contact info, word count |

## Tech Stack

- **Streamlit** — Web UI
- **PyMuPDF + pdfplumber** — PDF parsing
- **python-docx** — DOCX parsing
- **spaCy / NLTK** — NLP (optional, with fallbacks)
- **Plotly** — Interactive charts
- **ReportLab** — PDF report generation

## Testing

```bash
cd python_app
python -m pytest tests/ -v
```

## License

MIT

# Resume Analyzer & Job Role Matcher

An AI-powered resume analysis tool that scores your resume against job-specific requirements, identifies missing skills, and gives actionable feedback to improve your match score.

## Features

- **16 Job Role Templates** across diverse domains
- **Resume Upload** — supports PDF, DOCX, and TXT files
- **Smart Keyword Matching** — compares your resume against role-specific skills and requirements
- **Match Score** — get a percentage score showing how well your resume fits the selected role
- **Missing Skills Detection** — highlights key skills you should add
- **Profile Suggestions** — recommends adding GitHub and LinkedIn links
- **Clean, Responsive UI** — works on desktop and mobile

## Supported Job Roles

| Domain | Roles |
|--------|-------|
| Software Engineering | Frontend Developer, Backend Developer, Full Stack Developer, Mobile Developer |
| Data & AI | Data Scientist, ML Engineer, Data Engineer |
| DevOps & Cloud | DevOps Engineer, Cloud Architect, Site Reliability Engineer |
| Security | Cybersecurity Analyst |
| Blockchain | Blockchain Developer |
| Product & QA | Product Manager, QA Engineer |
| Architecture | Solutions Architect |
| Documentation | Technical Writer |

## Three Ways to Run

### 1. Standalone HTML (Easiest)

No installation required. Just open the file in any browser.

```bash
open standalone.html
```

All job roles, scoring logic, and UI are bundled into a single HTML file.

### 2. React App (Web)

```bash
npm install
npm run dev
```

Then open `http://localhost:5173` in your browser.

**Tech Stack:** React, TypeScript, Vite, Tailwind CSS

**Build for production:**

```bash
npm run build
```

### 3. Python App (Streamlit)

```bash
cd python_app
pip install -r requirements.txt
streamlit run app.py
```

Then open `http://localhost:8501` in your browser.

**Tech Stack:** Python, Streamlit, PyMuPDF, python-docx

## Project Structure

```
.
├── src/                    # React app source
│   ├── components/         # UI components
│   ├── data/
│   │   └── jobRoles.ts     # Job role templates
│   ├── utils/              # Scoring and matching logic
│   ├── App.tsx
│   └── main.tsx
├── python_app/             # Python Streamlit app
│   ├── data/
│   │   └── job_roles.json  # Job role templates
│   ├── parser/             # Resume parsing (PDF/DOCX/TXT)
│   ├── scoring/            # Keyword matching engine
│   ├── utils/
│   ├── tests/              # Unit tests (pytest)
│   └── app.py              # Streamlit entry point
├── standalone.html         # Single-file version (no install needed)
├── package.json
└── README.md
```

## How It Works

1. **Select a job role** from the dropdown
2. **Upload your resume** (PDF, DOCX, or TXT)
3. **Get instant analysis** — the tool extracts text, matches keywords against the role's required skills, and calculates a match score
4. **Review feedback** — see which skills are missing and get suggestions to improve your resume

## Running Tests

```bash
cd python_app
pytest tests/ -v
```

## Tech Stack

| Component | Technology |
|-----------|-----------|
| Frontend | React, TypeScript, Vite, Tailwind CSS |
| Backend | Python, Streamlit |
| Resume Parsing | PyMuPDF (PDF), python-docx (DOCX) |
| Standalone | Vanilla HTML/CSS/JS (Babel standalone) |

## License

MIT

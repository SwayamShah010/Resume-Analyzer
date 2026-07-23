# Resume Analyzer & Job Role Matcher

An AI-powered resume analysis tool that scores your resume against job-specific requirements, identifies missing skills, and gives actionable feedback to improve your match score.

🌐 **Live Demo:** [https://resumeanalyzerit.netlify.app/](https://resumeanalyzerit.netlify.app/)

---

## 🌟 Key Features

- **16 Job Role Templates:** Comprehensive coverage across diverse technical domains.
- **Resume Upload:** Supports PDF, DOCX, and TXT document formats.
- **Smart Keyword Matching:** Compares your resume content against role-specific skills and industry requirements.
- **Match Score:** Calculates a precise percentage score showing how well your resume fits the selected role.
- **Missing Skills Detection:** Highlights crucial missing skills you should add to improve your chances.
- **Profile Suggestions:** Recommends adding essential links like GitHub and LinkedIn.
- **Clean, Responsive UI:** Works seamlessly on desktop, tablet, and mobile browsers.

---

## 🎯 Supported Job Roles

| Domain | Roles |
| :--- | :--- |
| **Software Engineering** | Frontend Developer, Backend Developer, Full Stack Developer, Mobile Developer |
| **Data & AI** | Data Scientist, ML Engineer, Data Engineer |
| **DevOps & Cloud** | DevOps Engineer, Cloud Architect, Site Reliability Engineer |
| **Security** | Cybersecurity Analyst |
| **Blockchain** | Blockchain Developer |
| **Product & QA** | Product Manager, QA Engineer |
| **Architecture** | Solutions Architect |
| **Documentation** | Technical Writer |

---

## 🚀 Ways to Run & Access

### 🌐 Live Web Application (Instant Access)

Try the hosted live version directly in your browser without any setup:
➡️ **[resumeanalyzerit.netlify.app](https://resumeanalyzerit.netlify.app/)**

---

### 1. Standalone HTML (Easiest Local Method)

No installation or dependencies required. Simply open the file in any browser:

```bash
open standalone.html

2. React App (Web)
Install Dependencies:

Bash
npm install
Start Development Server:

Bash
npm run dev
Open http://localhost:5173 in your browser.

Build for Production:

Bash
npm run build


3. Python App (Streamlit)
Install Requirements:

Bash
cd python_app
pip install -r requirements.txt
Launch Streamlit App:

Bash
streamlit run app.py
Open http://localhost:8501 in your browser.


📂 Project Structure

.
├── src/                    # React app source
│   ├── components/         # UI components
│   ├── data/
│   │   └── jobRoles.ts     # Job role templates
│   ├── utils/              # Scoring and matching logic
│   ├── App.tsx             # Main App entry
│   └── main.tsx            # React DOM rendering
├── python_app/             # Python Streamlit app
│   ├── data/
│   │   └── job_roles.json  # Job role templates
│   ├── parser/             # Resume parsing (PDF/DOCX/TXT)
│   ├── scoring/            # Keyword matching engine
│   ├── utils/              # Utility functions
│   ├── tests/              # Unit tests (pytest)
│   └── app.py              # Streamlit entry point
├── standalone.html         # Single-file browser version
├── package.json
└── README.md


⚙️ How It Works
1]Select a Job Role: Choose your target position from the role dropdown menu.

2]Upload Your Resume: Attach your file in PDF, DOCX, or TXT format.

3]Instant Analysis: The tool extracts text from your document, matches keywords against required skills, and computes a match score.

4]Review Feedback: Inspect highlighted skill gaps and actionable recommendations to optimize your application.

🧪 Running Tests
Run the Python suite with pytest:

Bash
cd python_app
pytest tests/ -v


## Tech Stack

| Component | Technology |
|-----------|-----------|
| Frontend | React, TypeScript, Vite, Tailwind CSS |
| Backend | Python, Streamlit |
| Resume Parsing | PyMuPDF (PDF), python-docx (DOCX) |
| Standalone | Vanilla HTML/CSS/JS (Babel standalone) |


## License

MIT

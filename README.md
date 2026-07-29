<div align="center">

<img src="frontend/public/favicon.svg" width="72" height="72" alt="ResumeIQ AI logo" />

# ResumeIQ AI

**AI-Powered ATS Resume Analyzer & Cover Letter Generator**

[![License: MIT](https://img.shields.io/badge/License-MIT-2563EB.svg)](LICENSE)
[![React](https://img.shields.io/badge/Frontend-React_19-2563EB?logo=react&logoColor=white)](frontend)
[![Node.js](https://img.shields.io/badge/Backend-Node.js%20%2F%20Express-7C3AED)](backend)
[![Gemini](https://img.shields.io/badge/AI-Google%20Gemini-06B6D4)](https://ai.google.dev/)

</div>

---

## Overview

**ResumeIQ AI** is an intelligent, AI-powered career assistant that helps job seekers optimize
their resumes using **Google Gemini**. Upload a resume, paste a job description, and instantly get
an ATS compatibility score, missing-keyword detection, actionable resume feedback, and a tailored
cover letter — ready to export as a PDF.

## Features

| Feature | Description |
| --- | --- |
| 🎯 ATS Match Score | Instant compatibility score between resume and job description |
| 🔍 AI Resume Review | In-depth Gemini-powered review of resume content |
| 🧩 Skill Gap Detection | Surfaces skills the job requires that are missing from the resume |
| 🔑 Keyword Optimization | Aligns resume language with recruiter/ATS keywords |
| ✍️ Cover Letter Generator | Generates a tailored, professional cover letter in one click |
| 📊 Resume Strength Analysis | Clear, actionable feedback on overall resume strength |
| 🧑‍💼 Recruiter Insights | Frames feedback the way a recruiter would evaluate the resume |
| 📄 PDF Export | Download the analysis report or cover letter as a polished PDF |

## Architecture

```mermaid
flowchart LR
    A[React Frontend<br/>Vite + React Router] -- multipart/form-data --> B[Express API]
    B -- extracted resume text + JD --> C[Google Gemini API]
    C -- AI-generated analysis / cover letter --> B
    B -- JSON response --> A
    A -- jsPDF --> D[Exported PDF Report]
```

## Tech Stack

**Frontend:** React 19, Vite, React Router, Axios, jsPDF, lucide-react
**Backend:** Node.js, Express
**AI Integration:** Google Generative AI (Gemini API)
**File Handling:** Multer, pdf-extraction

## Screenshots

> Add screenshots of the Home, Analyze, and About pages here once deployed, e.g.
> `docs/screenshots/home.png`, `docs/screenshots/analyze.png`.

## Folder Structure

```
ResumeIQ/
├── backend/
│   ├── index.js            # Express server & Gemini integration
│   ├── package.json
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── api/            # Axios client for the backend API
│   │   ├── components/     # Navbar, Footer, Hero, cards, result panels, states
│   │   ├── context/        # Theme (dark/light) context
│   │   ├── pages/          # Home, Analyze, About
│   │   ├── styles/         # Brand color tokens & global styles
│   │   └── utils/          # Text formatting & PDF export helpers
│   ├── public/favicon.svg  # Logo mark
│   └── package.json
├── LICENSE
└── README.md
```

## Installation

### Prerequisites
- Node.js 18+
- A [Google Gemini API key](https://ai.google.dev/)

### 1. Clone the repository
```bash
git clone https://github.com/Sanjay7127/ResumeIQ.git
cd ResumeIQ
```

### 2. Backend setup
```bash
cd backend
npm install
cp .env.example .env   # then add your GEMINI_API_KEY
npm start
```
The API runs at `http://localhost:5000`.

### 3. Frontend setup
```bash
cd frontend
npm install
cp .env.example .env   # defaults to http://localhost:5000
npm run dev
```
The app runs at `http://localhost:5173`.

## Environment Variables

**`backend/.env`**

| Variable | Description | Default |
| --- | --- | --- |
| `PORT` | Port the Express server listens on | `5000` |
| `GEMINI_API_KEY` | Your Google Gemini API key | — |

**`frontend/.env`**

| Variable | Description | Default |
| --- | --- | --- |
| `VITE_API_BASE_URL` | Base URL of the backend API | `http://localhost:5000` |

## How It Works

1. The user uploads a resume (PDF) and pastes a job description in the **Analyze** page.
2. The frontend sends both as `multipart/form-data` to the Express backend.
3. The backend extracts text from the PDF with `pdf-extraction`.
4. The extracted resume text and job description are sent to **Google Gemini** with a purpose-built
   prompt (ATS analysis or cover-letter generation).
5. Gemini's response is returned to the frontend and rendered as a match score, skills breakdown,
   or cover letter — exportable as a PDF via `jsPDF`.

## API Endpoints

| Method | Endpoint | Body | Description |
| --- | --- | --- | --- |
| `GET` | `/` | — | Health check |
| `POST` | `/analyze` | `resume` (file), `jobDesc` (text) | Returns ATS analysis, matching & missing skills |
| `POST` | `/generate-cover-letter` | `resume` (file), `jobDesc` (text) | Returns a tailored cover letter |

## Future Enhancements

- Persist analysis history per user (auth + database)
- Multi-resume comparison against a single job description
- Downloadable, ATS-optimized resume rewrite suggestions
- Support for `.docx` resumes

## Deployment

- **Frontend:** deploy `frontend/` to Vercel/Netlify (`npm run build` → `frontend/dist`)
- **Backend:** deploy `backend/` to Render/Railway/Fly.io, set `GEMINI_API_KEY` and `PORT` as
  environment variables
- Update `VITE_API_BASE_URL` in the frontend's production environment to point to the deployed
  backend URL

## Contributing

Contributions are welcome! Fork the repo, create a feature branch, and open a pull request.

## License

Licensed under the [MIT License](LICENSE).

## Author

**Prakash Sanjay Palani** — AI & Data Science Engineer

[![GitHub](https://img.shields.io/badge/GitHub-Sanjay7127-181717?logo=github&logoColor=white)](https://github.com/Sanjay7127)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Prakash%20Sanjay%20Palani-0A66C2?logo=linkedin&logoColor=white)](https://www.linkedin.com/in/prakash-sanjay-palani-b23111290/)
[![Email](https://img.shields.io/badge/Email-sanjaydamass12%40gmail.com-2563EB?logo=gmail&logoColor=white)](mailto:sanjaydamass12@gmail.com)

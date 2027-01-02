# ResumeMaker

**Live demo:** https://resumemaker-live.vercel.app

**Create a professional resume with confidence.**

ResumeMaker is a guided resume builder designed for people who are unsure what a professional resume should include for their field or experience level.

## Current MVP

- Career-specific writing guidance for several fields
- Guided sections for personal details, summary, work experience, education, and skills
- Live resume preview
- Modern and classic layouts
- Export to editable Microsoft Word (.docx)
- Export to PDF through the browser print dialog
- Responsive layout for desktop and mobile
- Resume drafts are saved in browser local storage on the same device; no account or backend required
- Drafts are not synced between devices and may be lost if browser site data is cleared

## Tech stack

- Next.js App Router
- React + TypeScript
- Custom CSS
- docx + file-saver for Word export
- Browser print styles for PDF export

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Product principles

- Never fabricate qualifications, employment history, or achievements.
- Keep generated or suggested content editable.
- Make guidance useful for students, career changers, and experienced professionals.
- Prioritize readable, ATS-conscious resume structure.
- Keep the basic builder free and avoid paid dependencies where possible.

## Roadmap

- [ ] Add more professions and localized examples
- [ ] Add projects, certifications, languages, and volunteer work
- [ ] Add more resume templates and customization
- [ ] Add robust PDF/DOCX layout parity testing
- [ ] Add optional AI assistance with transparent user controls
- [ ] Add secure accounts and cloud save only when needed

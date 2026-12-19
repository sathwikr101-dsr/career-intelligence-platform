# CareerPath AI — Frontend

Premium React + Tailwind + shadcn/ui frontend for the AI Career Development & Job Recommendation System.

## Pages
- `/` — Landing page
- `/login` — Login
- `/register` — Registration
- `/onboarding` — User onboarding
- `/app/dashboard` — Personalized dashboard
- `/app/assessment` — AI career assessment
- `/app/roadmap` — Career roadmap
- `/app/jobs` — AI job recommendations
- `/app/resume` — Resume analyzer
- `/app/tracker` — Job application tracker
- `/app/chatbot` — AI career chatbot
- `/app/profile` — Profile & settings

## Tech
- React 18 + TypeScript
- Vite
- Tailwind CSS
- shadcn/ui-style components (Radix primitives + CVA + Tailwind)
- Recharts (dashboard visualizations)
- React Router

## Run locally
```bash
cd frontend
npm install
npm run dev
```

Then open the local URL shown by Vite (usually `http://localhost:5173`).

## Build
```bash
npm run build
npm run preview
```

## Notes
- Auth and app data are demo-state persisted in `localStorage` for a realistic interactive experience.
- The existing static prototype files in the project root were left untouched.

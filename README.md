# Career Compass – Your Future, Your Direction

An AI-powered student career guidance platform. A personal AI career mentor that helps students understand their interests, identify strengths, explore career opportunities, and receive personalized guidance to build a successful future.

**Built with:** React 18 + Vite, Tailwind CSS, React Router, Framer Motion, Lucide icons.
**No backend required.** Works 100% offline; **no AI API key needed.** All data is stored in `localStorage`. A real AI provider can be connected later through a secure backend — **no secret keys in frontend code.**

---

## 1. Requirement analysis & implementation plan

The request was analyzed into 10 workstreams (all implemented — nothing stops at the homepage):

| # | Requirement | Implementation |
|---|-------------|----------------|
| 1 | Home page: logo, headline **"Your Dreams Deserve the Right Direction."**, subtitle, **Get Started** + **Explore Careers**, hero illustration, sections explaining the platform | `src/pages/Home.jsx`, hand-crafted `src/components/HeroIllustration.jsx`, `src/components/Logo.jsx` |
| 2 | Student profile: name, age, education qualification, current degree/course, graduation year, technical skills, areas of interest, favourite subjects, career goals, preferred job location | `src/pages/Profile.jsx`, `src/utils/validation.js`, `src/components/ui/TagInput.jsx` |
| 3 | AI Career Advisor (chat) + sample questions + personalized practical answers; **no guarantees of jobs/salaries/success** | `src/pages/Advisor.jsx`, `src/services/aiService.js`, `src/components/MarkdownLite.jsx` |
| 4 | Career recommendations for the 10 required careers; per career: description, required skills, learning roadmap, beginner-friendly projects, job opportunities, interview prep topics; matching on interests/skills/education; sample data w/o API key | `src/data/careers.js`, `src/services/recommendationService.js`, `src/pages/Careers.jsx`, `src/pages/CareerDetail.jsx` |
| 5 | Personalized 6-month learning roadmap (Month 1 → 6) + progress tracking | `src/services/roadmapService.js`, `src/pages/Roadmap.jsx` |
| 6 | Daily motivation: quotes, productivity advice, study tips, confidence building, time management | `src/data/motivation.js`, `src/pages/Motivation.jsx` |
| 7 | Job & internship prep: resume guidance, interview questions, coding practice, internship prep, application tips, LinkedIn tips + checklist | `src/data/jobPrep.js`, `src/pages/JobPrep.jsx` |
| 8 | Design: React + HTML/CSS + JS + Tailwind, responsive, cards, smooth animations, professional typography, beautiful icons, **light & dark modes**, blue/purple/white | Tailwind `darkMode: 'class'`, `src/hooks/useTheme.js`, `src/components/ThemeToggle.jsx`, Inter/Poppins, lucide icons, Framer Motion |
| 9 | Proper folder structure, reusable components, all links/buttons functional, form validation, localStorage, responsive, sample data, modular AI, no secret keys | `src/components/*`, `src/pages/*`, `src/services/*`, `src/data/*`, `src/hooks/*`, `src/utils/*` |

### The 10 career paths
Software Developer · Full Stack Developer · AI/ML Engineer · Data Analyst · Data Scientist · Cybersecurity Analyst · UI/UX Designer · Cloud Engineer · Digital Marketing Specialist · Business Analyst

### Routes (all functional)
| Path | Page |
|------|------|
| `/` | Home |
| `/profile` | Student Profile (form + validation, localStorage) |
| `/advisor` | AI Career Advisor (chat) |
| `/careers` | Career Recommendations (search, filter, sort, match scores) |
| `/careers/:id` | Career Detail |
| `/roadmap` | Personalized Learning Roadmap (`?career=<id>`, progress tracking) |
| `/motivation` | Daily Motivation |
| `/job-prep` | Job & Internship Preparation |
| `*` | 404 Not Found |
Aliases: `/daily-motivation`, `/job-internship-prep`, `/ai-advisor`.

---

## 2. Project structure

```
career-compass/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── .env.example            # copy to .env; NEVER commit real secrets
├── public/                 # favicon
└── src/
    ├── main.jsx            # entry
    ├── App.jsx             # routes (code-split)
    ├── index.css           # Tailwind + base + components
    ├── components/
    │   ├── layout/         # Navbar, Footer, Layout
    │   ├── ui/             # Button, Card, Badge, ProgressBar, SectionHeader, TagInput
    │   ├── Logo.jsx
    │   ├── ThemeToggle.jsx
    │   ├── HeroIllustration.jsx
    │   ├── CareerIcon.jsx
    │   └── MarkdownLite.jsx
    ├── pages/              # Home, Profile, Advisor, Careers, CareerDetail, Roadmap, Motivation, JobPrep, NotFound
    ├── data/               # careers.js, motivation.js, jobPrep.js
    ├── hooks/              # useTheme, useLocalStorage
    ├── services/           # storage, aiService, recommendationService, roadmapService
    └── utils/              # validation
```

---

## 3. How to run

### Prerequisites
- **Node.js 18+** (tested on Node 22) and npm. No other services needed.

### Install
```bash
cd career-compass
npm install
```

### Develop
```bash
npm run dev
```
Opens the dev server at **http://localhost:5173**. The app works immediately — no API key.

### Build & preview production
```bash
npm run build      # outputs to dist/
npm run preview    # serve the production build locally
```

---

## 4. AI integration (modular, no secret keys in frontend)

All AI goes through one async function in `src/services/aiService.js`:

```js
const { text } = await askCareerAdvisor(question, profile, { history });
```

**Provider modes** (env, see `.env.example`):

- `VITE_AI_PROVIDER=mock` (default) — built-in rule-based mentor. **No API key.** Personalized answers generated locally from a knowledge base + your profile; intent detection for the 7 required question types and more.
- `VITE_AI_PROVIDER=remote` + `VITE_AI_API_URL=https://your-backend/api/ai/chat` — POSTs `{ question, profile, history, model, systemPrompt }` to **your own backend proxy**. If the proxy fails, the app falls back to the built-in mentor so the UI never breaks.

### 🔒 Security rules
- **Never** put a provider secret (OpenAI / Anthropic / Gemini key, etc.) in this repo, in `.env`, or in any `VITE_*` variable. Anything `VITE_*` is shipped to the browser.
- `VITE_AI_API_URL` must point to **your backend**, which holds the real key server-side. The frontend sends no credentials.
- Keep real `.env` files git-ignored (already in `.gitignore`).

### Wiring a real AI provider (later)
1. Build a tiny server endpoint (e.g. Express/Serverless) that receives the JSON above, calls your provider with a server-side key, and returns `{ text }`.
2. `cp .env.example .env`, set `VITE_AI_PROVIDER=remote` and `VITE_AI_API_URL`.
3. No UI changes needed — `askCareerAdvisor` already routes to it.

---

## 5. Local storage

All persistence uses `localStorage`, namespaced under `career-compass:` (`src/services/storage.js`, failures never crash):

| Key | Contents |
|-----|----------|
| `career-compass:profile` | Student profile |
| `career-compass:progress` | Roadmap task progress per career |
| `career-compass:selected-career` | Chosen career id |
| `career-compass:chat` | Advisor conversation |
| `career-compass:theme` | `light` / `dark` |
| `career-compass:job-prep-checklist` | Job-prep checklist |

---

## 6. Honesty & safety

Guidance is informational. **Career Compass never guarantees jobs, salaries, or career success.** Recommendations are explainable (match reasons shown), computed locally, and the AI mentor encourages verifying decisions. No secrets, no tracking, no data leaving the device.

# CyberShield AI

> **AI-Powered Cyber Crime Protection Platform**

CyberShield AI is a web platform that helps citizens report and understand cybercrime
in India. It combines a guided complaint workflow, a real-time risk engine, scam
pattern lookup, and a live fraud heatmap — with a multilingual, chatbot-style
assistant (CyberShield AI) available on every page.

The project is organised as a **monorepo** with separate `frontend` and `backend`
folders.

---

## Repository Structure

```
cyber/
├── frontend/          # React + Vite client application
│   ├── public/        # Static assets (favicon, icons)
│   ├── src/
│   │   ├── assets/        # Images (hero, logos)
│   │   ├── components/    # Reusable UI components
│   │   ├── pages/         # Route-level pages
│   │   ├── utils/         # Risk engine, alerts, detection logic
│   │   ├── App.jsx        # Router + app shell
│   │   ├── main.jsx       # React entry point
│   │   ├── translations.js
│   │   ├── index.css      # Global styles / design tokens
│   │   └── App.css
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── backend/           # Reserved for backend / API services (currently empty)
├── README.md
└── .gitignore
```

> **Note:** At present the app is a **frontend-only prototype**. All "AI" behaviour
> (risk scoring, emotion detection, scam scanning, chatbot replies) is simulated
> client-side in `frontend/src/utils/`. The `backend/` folder is reserved for a
> future API service.

---

## Features

| Feature | Description |
| --- | --- |
| **Guided 4-step complaint form** | Identity → crime details → evidence → AI summary, with a live risk sidebar. |
| **Real-time risk engine** | Scores each case 0–100 from crime severity, financial impact, evidence, and emotional distress, then labels it `LOW` / `MEDIUM` / `HIGH` / `CRITICAL`. |
| **Emotion / distress detection** | Keyword-based detection (panic, shame, anger) across English + Hindi/Telugu phrases to prioritise vulnerable users. |
| **Scam analyzer** | Look up a phone number, UPI ID, or URL to see simulated dataset matches and recommended precautions. |
| **Live fraud heatmap** | Visualises UPI / phishing / romance-scam hotspots across Indian cities with risk levels. |
| **Floating AI assistant** | Persistent chatbot with voice input (Web Speech API), file upload, and a live risk HUD. |
| **Emergency integration** | One-tap dial to the national cybercrime helpline **1930**. |
| **Multilingual UI** | Language switcher (English, Hindi, Telugu, Tamil, Bengali, Marathi). |

---

## Tech Stack

- **React 19** + **React DOM 19**
- **Vite 8** (build tool / dev server)
- **React Router 7** (client-side routing)
- **lucide-react** (icon set)
- **ESLint 9** (flat config) for linting
- Plain CSS with a custom design-token system (no CSS framework)

---

## Routes

| Path | Page | Purpose |
| --- | --- | --- |
| `/` | `LandingPage` | Marketing hero, stats, feature overview |
| `/auth` | `AuthPage` | Login / registration with OTP step |
| `/dashboard` | `Dashboard` | User home: actions, recent cases, AI insights |
| `/file-complaint` | `ComplaintForm` | 4-step complaint wizard |
| `/analysis` | `AIAnalysis` | Heatmap + scam analyzer |

---

## Getting Started

### Prerequisites

- **Node.js** 18+ and **npm**

### Run the frontend (development)

```bash
cd frontend
npm install
npm run dev
```

Vite starts a dev server (default: http://localhost:5173).

### Build for production

```bash
cd frontend
npm run build      # output -> frontend/dist
npm run preview    # serve the production build locally
```

### Lint

```bash
cd frontend
npm run lint
```

### Backend

The `backend/` folder is currently **empty** — no API server exists yet. Backend
code (e.g. an Express/FastAPI service) should be added there and exposed to the
frontend via HTTP.

---

## Key Source Files

| File | Responsibility |
| --- | --- |
| `frontend/src/App.jsx` | Router setup and app shell (Navbar + routes + FloatingBot). |
| `frontend/src/utils/cyberAI.js` | Crime catalogue, `calculateRisk`, `detectEmotion`, `generateCaseId`. |
| `frontend/src/utils/detector.js` | Alternative risk scoring + priority mapping helpers. |
| `frontend/src/utils/AlertGenerator.js` | WhatsApp / bank alert templates and case dataset. |
| `frontend/src/components/FloatingBot.jsx` | Chatbot UI, voice input, live risk HUD. |
| `frontend/src/components/Heatmap.jsx` | City hotspot visualisation. |
| `frontend/src/components/Navbar.jsx` | Top navigation + language switcher. |

---

## Roadmap

- Implement a real backend API in `backend/` (cases, auth, dataset queries).
- Replace simulated AI with a real LLM / ML risk-scoring service.
- Persist complaints and user accounts (database + authentication).
- Real geolocation and authoritative crime-statistics data sources.

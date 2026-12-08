# Vytal — Smart Health Journal

Vytal (`vytal-care-companion`) is a modern, responsive health tracking web application built with React, TypeScript, Vite, Tailwind CSS, and shadcn/ui. It is designed to help patients log daily vitals, review AI-style health summaries and trend charts, and view simplified medication instructions from prescriptions.

> **Note:** This repository currently implements the frontend UI with sample/mock data and simulated client-side flows (authentication, diary submission, prescription processing, and report export are not yet connected to a live backend or AI service).

---

## Features

- **Health Dashboard (`/`)**: Overview of recent vital signs (Blood Pressure, Heart Rate, Temperature, Blood Sugar) with status badges, today's mood rating, a weekly health summary card, and recent diary entries.
- **Health Diary (`/diary`)**:
  - **New Entry**: Log date, time, vital signs (systolic/diastolic BP, heart rate, temperature, blood sugar), mood rating (1–5), symptoms, and additional notes.
  - **Entry History**: Browse past diary entries with vitals, mood ratings, symptom tags, and notes.
- **Health Summaries (`/summaries`)**:
  - **Weekly Analysis**: Summary narrative, key insights, recommendations, and interactive `recharts` visualizations for Blood Pressure trends (`LineChart`), Heart Rate trends (`BarChart`), and Mood Distribution (`PieChart`).
  - **Monthly Analysis**: Monthly summary narrative, insights, recommendations, and a placeholder section for aggregated monthly charts.
- **Prescription Simplifier (`/prescriptions`)**:
  - **Upload Prescription**: Upload image (`image/*`), `.pdf`, or `.txt` files with a simulated processing workflow and step-by-step overview.
  - **Simplified Prescriptions**: Clear medication cards detailing dosage, duration, how to take, purpose, possible side effects, follow-up guidance, and collapsible original prescription text.
- **Authentication Pages (`/login`, `/signup`)**: Clean Sign In and Sign Up forms with password visibility toggles, password confirmation & terms validation, and simulated authentication redirects.
- **Responsive Layout & Medical Design System**: Mobile-friendly navigation drawer, custom medical color palette (`--medical-blue`, `--medical-green`, `--medical-mint`), and reusable card/metric styles in `src/index.css`.

---

## Tech Stack

- **Core**: React 18, TypeScript, Vite (`@vitejs/plugin-react-swc`)
- **Routing & Data Layer**: React Router DOM v6, TanStack React Query
- **UI & Styling**: Tailwind CSS, `tailwindcss-animate`, shadcn/ui (Radix UI primitives), Lucide React icons
- **Data Visualization**: Recharts
- **Forms & Validation**: React Hook Form, Zod, Hookform Resolvers
- **Notifications**: Radix Toast & Sonner
- **Linting**: ESLint 9 with `typescript-eslint`

---

## Project Structure

```text
├── public/                     # Static assets (favicon, placeholder, robots.txt)
├── src/
│   ├── assets/                 # Image assets (vytal-hero.jpg)
│   ├── components/
│   │   ├── Layout.tsx          # Top navigation bar, mobile menu, and page outlet
│   │   └── ui/                 # Reusable shadcn/ui components
│   ├── hooks/                  # Custom hooks (use-mobile, use-toast)
│   ├── lib/                    # Utility helpers (cn)
│   ├── pages/
│   │   ├── Dashboard.tsx       # Main health dashboard (/)
│   │   ├── HealthDiary.tsx     # Daily vitals & symptom logger (/diary)
│   │   ├── Summaries.tsx       # Weekly/monthly summaries & charts (/summaries)
│   │   ├── Prescriptions.tsx   # Prescription upload & simplified view (/prescriptions)
│   │   ├── Login.tsx           # Sign-in page (/login)
│   │   ├── Signup.tsx          # Sign-up page (/signup)
│   │   └── NotFound.tsx        # 404 fallback page (*)
│   ├── App.tsx                 # App providers & route definitions
│   ├── index.css               # Tailwind layers & custom medical theme tokens
│   └── main.tsx                # Application entry point
├── components.json             # shadcn/ui configuration
├── index.html                  # HTML template & metadata
├── package.json                # Dependencies and npm scripts
├── tailwind.config.ts          # Tailwind theme & custom color configuration
└── vite.config.ts              # Vite config (dev server on port 8080, @ alias)
```

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (LTS recommended) and `npm` (or `bun`)

### Installation & Local Development

```sh
# 1. Clone the repository
git clone https://github.com/Muhammad-Abdullah-Bilal/vytal-care-companion.git

# 2. Navigate into the project directory
cd vytal-care-companion

# 3. Install dependencies
npm install

# 4. Start the development server (runs on http://localhost:8080)
npm run dev
```

### Available Scripts

| Script | Description |
| :--- | :--- |
| `npm run dev` | Start the Vite development server on port `8080` |
| `npm run build` | Build the production bundle into `dist/` |
| `npm run build:dev` | Build using Vite's `development` mode |
| `npm run lint` | Run ESLint across the repository |
| `npm run preview` | Preview the production build locally |

---

## Routes Overview

| Path | Page | Purpose |
| :--- | :--- | :--- |
| `/` | `Dashboard` | Vitals overview, mood card, AI summary preview, recent entries |
| `/diary` | `HealthDiary` | Log new health entries and view entry history |
| `/summaries` | `Summaries` | Weekly/monthly AI summaries and Recharts visualizations |
| `/prescriptions` | `Prescriptions` | Upload prescriptions and view simplified medication guides |
| `/login` | `Login` | User sign-in UI |
| `/signup` | `Signup` | User registration UI |
| `*` | `NotFound` | 404 page with link back to the dashboard |

# BioConnect AI

> AI-powered healthcare platform — monitor vitals, predict disease risks, analyze symptoms, plan nutrition, track fitness, and book doctor appointments.

![BioConnect AI](https://img.shields.io/badge/BioConnect-AI%20Healthcare-00D4AA?style=for-the-badge)
![Node.js](https://img.shields.io/badge/Node.js-24-339933?style=for-the-badge&logo=node.js)
![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?style=for-the-badge&logo=typescript)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Drizzle%20ORM-336791?style=for-the-badge&logo=postgresql)

---

## Features

| Feature | Description |
|---|---|
| **Landing Page** | Marketing page with hero, features, testimonials, CTA |
| **Auth** | JWT login, register, forgot password (7-day tokens) |
| **Dashboard** | Health score ring, vitals, weekly analytics chart, activity feed |
| **Health Profile** | Personal info, blood type, medical history, lifestyle |
| **AI Symptom Checker** | Symptom input → AI analysis → possible conditions + risk level |
| **Disease Risk Prediction** | Diabetes, heart disease, obesity, hypertension risk scores |
| **Nutrition Planner** | AI meal plans by goal, daily calorie tracker, meal logging |
| **Fitness Tracker** | Workout logging, progress rings, goal setting, history charts |
| **Doctor Directory** | Search/filter by specialty, ratings, availability |
| **Appointments** | Book/cancel with in-person, video, or phone types |
| **Health Reports** | Generate downloadable health reports + emergency QR card |
| **Achievements** | Gamification with 12 badge types and progress tracking |
| **Notifications** | Health alerts, reminders, achievement unlocks |
| **Admin Dashboard** | User growth charts, appointment analytics, user management |

---

## Tech Stack

- **Frontend:** React 18, Vite, Wouter, Framer Motion, Recharts, Tailwind CSS v4 (glassmorphism dark)
- **Backend:** Express 5, Node.js 24, JWT auth (jsonwebtoken + bcryptjs)
- **Database:** PostgreSQL + Drizzle ORM
- **Validation:** Zod v4, drizzle-zod
- **API:** Contract-first OpenAPI spec → Orval codegen (React Query hooks + Zod schemas)
- **Monorepo:** pnpm workspaces, TypeScript 5.9

---

## Demo Credentials

| Role | Email | Password |
|---|---|---|
| Admin | admin@bioconnect.ai | password123 |
| User | alex@example.com | password123 |

---

## Getting Started

### Prerequisites

- Node.js 20+
- pnpm
- PostgreSQL database

### Setup

```bash
# Install dependencies
pnpm install

# Set environment variables
DATABASE_URL=postgresql://user:password@localhost:5432/bioconnect
SESSION_SECRET=your-secret-key

# Push database schema
pnpm --filter @workspace/db run push

# Seed with demo data
pnpm --filter @workspace/scripts run seed

# Start development servers
pnpm --filter @workspace/api-server run dev   # API on :8080
pnpm --filter @workspace/bioconnect run dev   # Frontend on :5173
```

---

## Project Structure

```
├── artifacts/
│   ├── api-server/          # Express 5 backend
│   │   └── src/routes/      # All API route handlers
│   └── bioconnect/          # React + Vite frontend
│       └── src/pages/       # All page components
├── lib/
│   ├── api-spec/            # OpenAPI spec (source of truth)
│   ├── api-zod/             # Generated Zod schemas
│   ├── api-client-react/    # Generated React Query hooks
│   └── db/                  # Drizzle ORM schema + client
└── scripts/
    └── src/seed.ts          # Database seed script
```

---

## API Endpoints

| Method | Path | Description |
|---|---|---|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | Login, returns JWT |
| GET | `/api/auth/me` | Get current user |
| GET | `/api/dashboard/summary` | Health summary stats |
| GET | `/api/health-metrics/latest` | Latest vitals |
| POST | `/api/symptoms/analyze` | AI symptom analysis |
| POST | `/api/risk/predict` | Disease risk prediction |
| GET | `/api/nutrition/plan` | Current meal plan |
| GET | `/api/fitness/summary` | Fitness summary |
| GET | `/api/doctors` | Doctor directory |
| POST | `/api/appointments` | Book appointment |
| GET | `/api/achievements` | User achievements |
| GET | `/api/notifications` | User notifications |
| GET | `/api/admin/stats` | Admin statistics |

---

## Architecture Notes

- **Contract-first API** — OpenAPI spec defined first, never write types by hand
- **JWT in localStorage** — token key `bioconnect_token`, 7-day expiry
- **JSON fields in DB** — arrays/objects stored as TEXT (JSON.stringify/parse)
- **Express 5** — wildcard routes use `/{*splat}` syntax
- **No console.log on server** — all logging via pino (`req.log`)

---

## Scripts

```bash
pnpm run typecheck                          # Full typecheck
pnpm --filter @workspace/api-spec run codegen   # Regenerate API types
pnpm --filter @workspace/db run push        # Push DB schema changes
pnpm --filter @workspace/scripts run seed   # Seed database
```

---

## License

MIT

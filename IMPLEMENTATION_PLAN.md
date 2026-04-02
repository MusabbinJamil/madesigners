# Full-Stack Developer Assessment — Implementation Plan

## Context
Build a complete full-stack advertising agency application from scratch as a skills assessment. The project covers frontend (React + Tailwind), backend (Node.js/Express + PostgreSQL), AI integrations, real-time notifications, and speed coding tasks. The working directory `e:/Work/The Madesigners` is currently empty.

---

## Project Structure (Monorepo)

```
ad-agency-platform/
├── frontend/                  # React 18 + Vite + Tailwind
│   ├── src/
│   │   ├── components/
│   │   │   ├── dashboard/     # Task 1.1 — KPI cards, charts, table
│   │   │   ├── brief-builder/ # Task 1.2 — Multi-step form
│   │   │   ├── notifications/ # Task 2.3 — Bell icon, dropdown
│   │   │   └── layout/        # Sidebar, header, dark mode toggle
│   │   ├── hooks/             # Custom hooks (useDebounce, useDarkMode, etc.)
│   │   ├── data/              # Mock JSON data
│   │   ├── pages/             # Dashboard, BriefBuilder pages
│   │   ├── context/           # ThemeContext, AuthContext
│   │   ├── utils/             # Formatters, helpers
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── package.json
│   ├── tailwind.config.js
│   ├── vite.config.ts
│   └── tsconfig.json
│
├── backend/                   # Task 2.1 — Express + PostgreSQL
│   ├── src/
│   │   ├── routes/            # campaigns.ts, auth.ts
│   │   ├── middleware/        # auth.ts (JWT), rateLimiter.ts, validation.ts
│   │   ├── models/            # campaign.ts, user.ts, alert.ts
│   │   ├── db/                # pool.ts, schema.sql, seed.sql
│   │   ├── websocket/         # Task 2.3 — socket.io server + alert engine
│   │   └── server.ts
│   ├── openapi.yaml           # OpenAPI spec
│   ├── package.json
│   └── tsconfig.json
│
├── ai-service/                # Task 2.2 — AI Microservice
│   ├── src/
│   │   ├── routes/            # generate.ts (copy, social, hashtags)
│   │   ├── middleware/        # logger.ts (request ID logging)
│   │   └── server.ts
│   ├── Dockerfile
│   ├── docker-compose.yml
│   ├── .env.example
│   └── package.json
│
├── speed-tasks/               # Section 3 — Speed challenges
│   ├── q1-debug-express/      # Buggy API + fixed version
│   ├── q2-use-debounce/       # Custom hook
│   ├── q3-sql-query/          # SQL file
│   ├── q4-optimize-react/     # Before + after components
│   └── q5-ai-scaffold-crud/   # AI-scaffolded Express route
│
└── README.md
```

---

## Tech Stack Decisions

| Layer | Choice | Reason |
|-------|--------|--------|
| Frontend | React 18 + Vite + TypeScript | Modern, fast DX, assessment requires React 18+ |
| Styling | Tailwind CSS | Specified in assessment |
| Charts | Recharts | Better React integration than Chart.js |
| Backend | Express + TypeScript | Assessment says "Node.js (Express)" |
| Database | PostgreSQL | Required by assessment |
| Auth | JWT (jsonwebtoken) | Required by assessment |
| WebSocket | socket.io | Easier than native WS, good React support |
| AI SDK | Anthropic SDK (@anthropic-ai/sdk) | Available, modern |
| PDF Export | html2canvas + jsPDF | Assessment suggests these |
| Date Picker | react-day-picker | Lightweight, customizable |

---

## Implementation Order

### Phase 1: Project Scaffolding
1. Initialize monorepo root with README
2. Scaffold frontend with Vite + React + TypeScript + Tailwind
3. Scaffold backend with Express + TypeScript
4. Scaffold ai-service with Express + TypeScript + Docker

### Phase 2: Task 1.1 — Campaign Dashboard UI (20 pts)
Files to create:
- `frontend/src/data/campaigns.json` — Mock data (6-8 campaigns across 3 clients)
- `frontend/src/data/performance.json` — 30-day time series data
- `frontend/src/components/layout/Sidebar.tsx` — Navigation: clients, campaigns, settings
- `frontend/src/components/layout/Header.tsx` — Dark mode toggle, user info
- `frontend/src/components/layout/Layout.tsx` — Shell with sidebar + main content
- `frontend/src/context/ThemeContext.tsx` — Dark mode state, localStorage persistence
- `frontend/src/components/dashboard/KPICard.tsx` — Single metric card (icon, value, label, trend)
- `frontend/src/components/dashboard/KPIGrid.tsx` — Grid of 6 KPI cards
- `frontend/src/components/dashboard/PerformanceChart.tsx` — Recharts line chart (30-day trend)
- `frontend/src/components/dashboard/CampaignTable.tsx` — Sortable, filterable table with status badges
- `frontend/src/components/dashboard/DateRangePicker.tsx` — Preset ranges + custom date picker
- `frontend/src/components/dashboard/StatusBadge.tsx` — Active/paused/completed badges
- `frontend/src/pages/DashboardPage.tsx` — Composes all dashboard components
- `frontend/src/utils/formatters.ts` — Number/currency/percentage formatting

### Phase 3: Task 1.2 — AI Brief Builder (15 pts)
Files to create:
- `frontend/src/components/brief-builder/StepIndicator.tsx` — Progress bar / step dots
- `frontend/src/components/brief-builder/Step1ClientDetails.tsx` — Client name, industry, website, competitors
- `frontend/src/components/brief-builder/Step2CampaignObjective.tsx` — Objective, audience, budget
- `frontend/src/components/brief-builder/Step3CreativePrefs.tsx` — Tone, imagery, color, do's/don'ts
- `frontend/src/components/brief-builder/Step4Review.tsx` — Summary view + submit button
- `frontend/src/components/brief-builder/AIOutput.tsx` — Formatted creative direction display
- `frontend/src/components/brief-builder/PDFExport.tsx` — Export button using html2canvas + jsPDF
- `frontend/src/pages/BriefBuilderPage.tsx` — Multi-step form orchestrator
- `frontend/src/hooks/useBriefForm.ts` — Form state management across steps

### Phase 4: Task 2.1 — Campaign Management REST API (15 pts)
Files to create:
- `backend/src/db/schema.sql` — PostgreSQL schema (users, campaigns, alerts tables)
- `backend/src/db/seed.sql` — Seed data matching frontend mock data
- `backend/src/db/pool.ts` — PostgreSQL connection pool (pg)
- `backend/src/middleware/auth.ts` — JWT verification middleware
- `backend/src/middleware/rateLimiter.ts` — express-rate-limit (100 req/min/IP)
- `backend/src/middleware/validate.ts` — Input validation (zod)
- `backend/src/routes/auth.ts` — POST /auth/login (JWT issuance)
- `backend/src/routes/campaigns.ts` — Full CRUD with filter/sort/pagination
- `backend/src/server.ts` — Express app setup, CORS, error handling
- `backend/openapi.yaml` — Full OpenAPI 3.0 spec

Database Schema:
```sql
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  name VARCHAR(255) NOT NULL,
  role VARCHAR(50) DEFAULT 'account_manager',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE campaigns (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  client VARCHAR(255) NOT NULL,
  status VARCHAR(50) NOT NULL CHECK (status IN ('active','paused','completed','draft')),
  budget DECIMAL(12,2) NOT NULL,
  spend DECIMAL(12,2) DEFAULT 0,
  impressions BIGINT DEFAULT 0,
  clicks BIGINT DEFAULT 0,
  conversions INT DEFAULT 0,
  start_date DATE,
  end_date DATE,
  created_by UUID REFERENCES users(id),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  deleted_at TIMESTAMPTZ DEFAULT NULL
);

CREATE TABLE alerts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  campaign_id UUID REFERENCES campaigns(id),
  type VARCHAR(100) NOT NULL,
  message TEXT NOT NULL,
  threshold_value DECIMAL(10,4),
  actual_value DECIMAL(10,4),
  is_read BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE alert_rules (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  campaign_id UUID REFERENCES campaigns(id),
  metric VARCHAR(50) NOT NULL,
  operator VARCHAR(10) NOT NULL CHECK (operator IN ('<','>','<=','>=')),
  threshold DECIMAL(10,4) NOT NULL,
  enabled BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```

### Phase 5: Task 2.2 — AI Content Generation Microservice (10 pts)
Files to create:
- `ai-service/src/routes/generate.ts` — /generate/copy (SSE streaming), /generate/social, /generate/hashtags
- `ai-service/src/routes/health.ts` — GET /health
- `ai-service/src/middleware/logger.ts` — Request ID logging (uuid per request)
- `ai-service/src/server.ts` — Express app with CORS, env config
- `ai-service/Dockerfile` — Node 20 Alpine
- `ai-service/docker-compose.yml` — Service definition with env vars
- `ai-service/.env.example` — Template with ANTHROPIC_API_KEY placeholder

### Phase 6: Task 2.3 — Real-Time Notification System (10 pts)
Files to create:
- `backend/src/websocket/socketServer.ts` — socket.io setup attached to Express server
- `backend/src/websocket/alertEngine.ts` — Threshold checker: evaluates alert_rules against campaign metrics
- `frontend/src/components/notifications/NotificationBell.tsx` — Bell icon with unread count badge
- `frontend/src/components/notifications/NotificationDropdown.tsx` — Dropdown list of alerts
- `frontend/src/hooks/useNotifications.ts` — socket.io client hook

### Phase 7: Section 3 — Speed Tasks (30 pts)

**Q1 — Debug Express API** (`speed-tasks/q1-debug-express/`)
- `buggy-api.js` — Express app with 4 intentional bugs + SQL injection
- `fixed-api.js` — Corrected version with parameterized queries
- `BUGS.md` — Explanation of each bug and fix

**Q2 — useDebounce Hook** (`speed-tasks/q2-use-debounce/`)
- `useDebounce.ts` — Custom hook implementation
- `SearchInput.tsx` — Example usage component

**Q3 — SQL Query** (`speed-tasks/q3-sql-query/`)
- `top-campaigns-by-roas.sql` — Window function query using RANK() OVER (PARTITION BY client)

**Q4 — Optimize React Component** (`speed-tasks/q4-optimize-react/`)
- `SlowComponent.tsx` — Before: unnecessary re-renders
- `OptimizedComponent.tsx` — After: React.memo, useMemo, useCallback applied
- `EXPLANATION.md` — What was wrong and why the fixes work

**Q5 — AI-Scaffolded CRUD** (`speed-tasks/q5-ai-scaffold-crud/`)
- `crud-route.ts` — Full CRUD Express route
- `PROMPT.md` — The AI prompt used to generate it

---

## Verification Plan

1. **Frontend**: `cd frontend && npm run dev` — verify dashboard renders at all 3 breakpoints, dark mode toggle works, chart and table render with mock data, brief builder form flows through all steps
2. **Backend**: `cd backend && npm run dev` — test all endpoints via OpenAPI spec or curl commands
3. **AI Service**: `docker-compose up` — test /health endpoint, test /generate/copy with SSE
4. **WebSocket**: Verify notification bell updates when alert rule triggers
5. **Speed Tasks**: Each task is self-contained and independently runnable/reviewable

---

## Key Decisions

- **AI Integration**: Use mock/simulated AI responses (no real API key needed). The AI endpoints will return realistic hardcoded creative output. The code will be structured so swapping in a real API is trivial (just uncomment the SDK call).
- **Database**: PostgreSQL available locally. No SQLite fallback needed.
- **Scope**: Build all 3 sections — Frontend, Backend, and Speed Tasks.

---

## Key Dependencies

### Frontend (package.json)
- react, react-dom, react-router-dom
- recharts
- tailwindcss, @tailwindcss/forms
- html2canvas, jspdf
- socket.io-client
- react-day-picker, date-fns
- lucide-react (icons)

### Backend (package.json)
- express, cors, helmet
- pg (PostgreSQL client)
- jsonwebtoken, bcryptjs
- express-rate-limit
- zod (validation)
- socket.io
- uuid

### AI Service (package.json)
- express, cors
- uuid (request IDs)
- (Anthropic SDK commented out — uses mock responses)

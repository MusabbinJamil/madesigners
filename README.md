# Ad Agency Platform

Full-stack advertising agency management application built as a developer skills assessment.

## Architecture

```
├── frontend/       React 19 + Vite + Tailwind CSS + TypeScript
├── backend/        Express 5 + PostgreSQL + JWT Auth + Socket.IO
├── ai-service/     AI Content Generation Microservice (Express + Docker)
└── speed-tasks/    5 standalone coding challenges
```

## Quick Start

### Frontend
```bash
cd frontend
npm install
npm run dev          # http://localhost:5173
```

### Backend
```bash
cd backend
npm install
cp .env.example .env
# Set up PostgreSQL database:
psql -c "CREATE DATABASE ad_agency"
psql -d ad_agency -f src/db/schema.sql
psql -d ad_agency -f src/db/seed.sql
npm run dev          # http://localhost:3001
```

### AI Service
```bash
cd ai-service
npm install
npm run dev          # http://localhost:4000
# Or with Docker:
docker-compose up
```

## Features

### Section 1: Frontend
- **Campaign Dashboard** — KPI cards, Recharts line chart, sortable/filterable table, date range picker, dark mode
- **AI Brief Builder** — Multi-step form (4 steps), AI-generated creative direction, PDF export

### Section 2: Backend
- **REST API** — Full CRUD for campaigns with JWT auth, rate limiting, Zod validation, OpenAPI spec
- **AI Microservice** — SSE streaming copy generation, social media posts, hashtags
- **Real-Time Notifications** — Socket.IO alert engine with threshold-based campaign monitoring

### Section 3: Speed Tasks
1. Debug Express API (identify & fix 4 bugs including SQL injection)
2. Custom `useDebounce` hook
3. SQL window function query (RANK + PARTITION BY)
4. React performance optimization (memo, useMemo, useCallback)
5. AI-scaffolded CRUD route with prompt documentation

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 19, Vite, TypeScript, Tailwind CSS, Recharts, Lucide Icons |
| Backend | Express 5, PostgreSQL, JWT, Socket.IO, Zod |
| AI Service | Express, SSE Streaming, Docker |
| Tools | html2canvas + jsPDF (PDF export), react-day-picker |

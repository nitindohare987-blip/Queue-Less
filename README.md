# QueueLess

A virtual queue and digital token management system designed for clinics, banks, offices, salons, and other service counters.

QueueLess is being built **incrementally over 15 days**, with one focused, tested milestone per day.

## Current Milestone: Day 1 — Project Foundation

Implemented so far:
- Monorepo workspace structure (`client/` and `server/`) using npm workspaces
- TypeScript configuration for both frontend and backend
- Express API starter with typed environment config, error handling, and `GET /api/health`
- React + Vite frontend shell that checks and displays backend health status
- Automated tests for the backend health check and 404 handling
- Git repository setup, `.gitignore`, `.editorconfig`, and `.env.example`

## Project Structure

```text
QueueLess/
├── client/                  # React + Vite + TypeScript frontend
│   ├── src/
│   │   ├── lib/api.ts       # Typed API client helpers
│   │   ├── App.tsx          # Minimal Day 1 app shell & health check UI
│   │   ├── index.css        # Base styles and design tokens
│   │   ├── main.tsx         # Application entry point
│   │   └── vite-env.d.ts    # Vite TypeScript declarations
│   ├── index.html
│   ├── package.json
│   ├── tsconfig.json
│   └── vite.config.ts
├── server/                  # Node.js + Express + TypeScript backend
│   ├── src/
│   │   ├── config/env.ts    # Typed environment configuration
│   │   ├── routes/
│   │   │   └── health.route.ts
│   │   ├── app.ts           # Express app factory (middleware & routes)
│   │   └── index.ts         # HTTP server startup & graceful shutdown
│   ├── tests/
│   │   └── health.test.ts   # Automated API tests
│   ├── .env.example
│   ├── package.json
│   └── tsconfig.json
├── .editorconfig
├── .gitignore
├── package.json             # Root npm workspaces configuration
└── README.md
```

## Prerequisites

- Node.js `>= 20.x`
- npm `>= 10.x`
- Git

## Getting Started

1. Install dependencies from the repository root:
   ```bash
   npm install
   ```

2. (Optional) Create a local server environment file:
   ```bash
   cp server/.env.example server/.env
   ```

3. Start the backend API server (default `http://localhost:4000`):
   ```bash
   npm run dev:server
   ```

4. In a second terminal, start the frontend dev server (default `http://localhost:5173`):
   ```bash
   npm run dev:client
   ```

> **Windows PowerShell note:** If script execution is disabled on your machine, use `npm.cmd` instead of `npm` (for example, `npm.cmd install`).

## Available Scripts

Run from the repository root:

| Command | Description |
| --- | --- |
| `npm run dev:server` | Starts the Express backend in watch mode |
| `npm run dev:client` | Starts the Vite dev server with `/api` proxy |
| `npm run typecheck` | Runs TypeScript checks for both workspaces |
| `npm run test` | Runs automated backend tests |
| `npm run build` | Builds both `server/` and `client/` for production |

## API Endpoints (Day 1)

| Method | Path | Description |
| --- | --- | --- |
| `GET` | `/api/health` | Returns service status, name, environment, uptime, and ISO timestamp |

Example response:

```json
{
  "status": "ok",
  "service": "queueless-api",
  "environment": "development",
  "uptimeSeconds": 12,
  "timestamp": "2026-12-29T07:35:00.000Z"
}
```

## 15-Day Incremental Roadmap

| Day | Focus | Status |
| --- | --- | --- |
| 1 | Project foundation, Git setup, monorepo structure, `/api/health`, starter UI | Done |
| 2 | Database foundation (SQLite, migrations, core schema & models) | Planned |
| 3 | Queue management API (create, list, read, update, status toggle) | Planned |
| 4 | Digital token API (issue token, position check, cancel token) | Planned |
| 5 | Queue progression API (call next, serving, completed, no-show transitions) | Planned |
| 6 | Frontend foundation (routing, layout shell, API client, reusable UI primitives) | Planned |
| 7 | Admin/staff queue setup UI | Planned |
| 8 | Customer join-queue flow | Planned |
| 9 | Customer live token view | Planned |
| 10 | Staff counter console | Planned |
| 11 | Real-time updates (SSE / WebSockets) | Planned |
| 12 | Estimated wait time calculation & display | Planned |
| 13 | Authentication & staff roles | Planned |
| 14 | Public lobby display board & UX polish | Planned |
| 15 | End-to-end testing, hardening & release documentation | Planned |

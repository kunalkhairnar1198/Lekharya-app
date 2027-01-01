# GeoWeather Frontend — Project Instructions

> Overrides the global `~/.claude/CLAUDE.md` where they conflict.

## What this is
The React SPA for **GeoWeather**: users save locations (points on a map),
see current weather and forecasts for them, set weather alerts, and read
notifications. All data comes from the Django REST backend in the sibling
folder `../geoweather`. This repo is frontend only. Don't edit the backend
from here unless asked.

## Stack
- React 19 + TypeScript 7 + Vite 8 (`@vitejs/plugin-react`), package manager **yarn** (`yarn.lock`)
- Lint: **oxlint** (`oxlint.config.ts`), not ESLint. It enforces `rules/typescript.md`
- **Not Next.js**: no SSR, no `app/` router, no server components or server actions
- Styling: **Tailwind CSS v4** via `@tailwindcss/vite` (no `tailwind.config.js`; theme lives in CSS) + **shadcn/ui** (Base UI, Nova preset)
- Routing: React Router 7 (`react-router-dom`) · Server state: TanStack Query 5 · Client state: Zustand 5
- Forms: react-hook-form + zod (`@hookform/resolvers`) · Charts: recharts · Icons: lucide-react
- Path alias: `@/` → `src/` (set in `tsconfig.json`, `tsconfig.app.json` and `vite.config.ts`, which must stay in sync)

## Commands
- `yarn dev`: dev server at http://localhost:5173 (the backend's CORS allows only 5173, on localhost or 127.0.0.1)
- `yarn build`: `tsc -b && vite build`. Run it to typecheck; there's no separate `typecheck` script
- `yarn lint`: oxlint
- No test runner is set up. Say so instead of making one up.

## Current state
`src/` is still the stock Vite template (`App.tsx` counter page). Nothing is
wired to the backend yet. Replace the template when building real features.

## Architecture (target)
Use a feature-based (vertical-slice) layout. Each feature owns its components, hooks, api calls and types:
```
src/
  api/            # shared HTTP client (base URL, JWT header, refresh-on-401)
  features/
    auth/  locations/  weather/  alerts/  notifications/  dashboard/  analytics/
  shared/         # cross-feature UI, hooks, utils
```
The `react-structure-refactor` agent migrates code into this shape.

## Backend contract (`../geoweather`, Django 5 + DRF)
- Base URL: `http://localhost:8000/api/v1/`. Read it from `import.meta.env.VITE_API_BASE_URL`; never hard-code it
- Swagger: `/api/v1/docs/` · ReDoc: `/api/v1/redoc/` · OpenAPI schema: `/api/v1/schema/`.
  The schema is the source of truth for request/response shapes. Check it before guessing a field.
- **Auth: SimpleJWT.** Every endpoint requires `Authorization: Bearer <access>`.
  - `POST auth/token/` `{ email, password }` → `{ access, refresh }` (users log in by **email**, not username)
  - `POST auth/token/refresh/` `{ refresh }` → `{ access }`
- IDs are **UUID strings**.
- Location `point` is GeoJSON-style with **X = longitude, Y = latitude**. Don't swap them.
- Location `category`: `"home" | "office" | "travel" | "other"`
- No global pagination is configured. List endpoints return plain arrays unless a view sets its own pagination.
  Lists support `?search=` and `?ordering=` (and django-filter params where a view defines them).

| Area | Endpoints (relative to `/api/v1/`) |
|---|---|
| Dashboard | `GET dashboard/summary/` |
| Locations | CRUD `locations/`, `locations/{id}/` · Notes CRUD `notes/`, `notes/{id}/` |
| Weather | `GET weather/locations/{id}/current/` · `POST weather/locations/{id}/refresh/` · `GET weather/locations/{id}/forecast/` |
| Analytics | `GET analytics/weather/daily/` |
| Alerts | CRUD `alerts/`, `alerts/{id}/` · `GET alerts/events/` · `POST alerts/events/{event_id}/read/` |
| Notifications | `GET notifications/` · `GET notifications/unread-count/` · `POST notifications/{id}/read/` · `POST notifications/mark-all-read/` |

Check HTTP methods for the mark-read and refresh endpoints in Swagger before you use them.
The table above comes from the URL config, not the view code.

## Running the full stack locally
1. Backend (`../geoweather`): activate `.venv`, then `python manage.py runserver` (port 8000).
   It needs Postgres + PostGIS, and Redis + Celery for the scheduled weather fetch.
2. Frontend: `yarn dev` (port 5173).

## Conventions
- `rules/typescript.md`: enforced TS rules (named exports only, explicit return types, no bare `any`, ...)
- `rules/model-policy.md`: when to ask before switching models, and context hygiene
- Commands: `/new-component`, `/review`, `/fix-issue`
- Never read or print `.env` files, in either repo. Secrets live there.

## Workflow
- Plan first for anything touching more than one feature or the shared API client. Implement small changes directly.
- After changes, run `yarn build` and `yarn lint` and report the real results.

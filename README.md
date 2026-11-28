# Quanta Scientific Club — Website & API

Monorepo containing the Quanta Scientific Club website (`frontend/`, React 18 + Vite 5 + React Router 6 + Framer Motion, EN / FR / AR-RTL) and Express REST API (`backend/`).

## Run

```bash
npm run install:all                    # root + backend + frontend deps
cp backend/.env.example backend/.env   # configure backend credentials
npm run dev                            # API :5000, site :5173 (Vite proxies /api)
```

## Frontend (`frontend/`)

- Self-contained React + Vite app in EN / FR / AR (`RTL`).
- Routes: `/`, `/activities`, `/activities/:id`, `/lab`, `/lab/:slug`, `/qscience`, `/team`, `/team/:id`, `/join`.
- See [frontend/README.md](frontend/README.md) for content structure, heavy game binaries setup, and Vercel rewrite rules (`frontend/vercel.json`).
- Deploy `frontend/dist` (`npm run build --prefix frontend`) on Vercel or any static host (set Root Directory to `frontend`).

## Backend (`backend/`)

Express API handling Google Sheets registrations and club events (`backend/src/services/events.js`). Never commit real keys to `backend/.env` or `backend/.env.example`.

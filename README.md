# Keeta Co-Branding Dashboard

Standalone dashboard for the Keeta Co-Branding campaign. Shows Plan vs Real performance across 20 partner brands.

## Stack

- React 18 + TypeScript + Vite
- Tailwind CSS + shadcn/ui
- Supabase (data source)
- Recharts (charts)
- React Query (data fetching)

## Setup

```bash
npm install
npm run dev
```

The app runs on port 8080 by default.

## Environment

Create a `.env` file with:

```
VITE_SUPABASE_URL="..."
VITE_SUPABASE_PUBLISHABLE_KEY="..."
VITE_SUPABASE_PROJECT_ID="..."
```

## Data sources

- `fct_co_branding_media_plan2026` — planned data
- `fct_co_branding_ads` — actual data from Meta

## Build

```bash
npm run build
```

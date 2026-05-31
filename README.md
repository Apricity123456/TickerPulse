# TickerPulse

TickerPulse is an MVP workspace for collecting US-listed company financial data,
basic market metrics, and earnings trends by ticker.

## Stack

- Next.js App Router
- React + TypeScript
- TailwindCSS
- Recharts
- Server-side provider layer under `lib/providers`

## Getting Started

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Environment

Copy `.env.example` to `.env.local` when API keys are added.

```bash
cp .env.example .env.local
```

The current MVP uses Yahoo Finance JSON endpoints with ticker-aware fallback
data, so no API key is required for the first run.

## Current MVP

- Home page ticker search
- Local browser watchlist
- Stock detail page
- `/api/stocks/[ticker]` API endpoint
- Basic metrics and revenue/net income chart
- Provider abstraction for future Alpha Vantage, FMP, Polygon, or SEC EDGAR work

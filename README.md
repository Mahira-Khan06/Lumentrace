# Lumentrace

A real-time analytics dashboard that streams live event data via WebSockets,
visualizes it through interactive charts, and lets users monitor, filter,
and investigate system metrics.

---

## Features

- **Live event stream** — WebSocket connection streams pageviews, signups, errors,
  and transactions as they happen
- **Real-time charts** — events over time and error rate charts update continuously
- **Historical data** — React Query fetches from TimescaleDB REST API on load
  and on time range change (5m / 1hr / 24hr)
- **Anomaly detection** — rolling mean + 2σ standard deviation flags spikes
  on the chart and surfaces a toast notification
- **LTTB downsampling** — largest triangle three buckets algorithm keeps chart
  rendering fast regardless of data range
- **Virtualized feed** — react-window renders only visible rows, not all 100
- **Resilient connection** — exponential backoff reconnection with event buffering
  on disconnect
- **Skeleton loaders** — shimmer placeholders during initial data fetch,
  zero layout shift

---

## Tech stack

| Layer | Technology | Why |
|---|---|---|
| Frontend | React 18 + TypeScript | Component model, type safety |
| State | Zustand | Lightweight, no boilerplate |
| Data fetching | React Query | Caching, refetch intervals, loading states |
| Charts | Chart.js | Canvas-based, performant for live data |
| Realtime | ws (raw WebSocket) | No abstraction overhead vs Socket.io |
| Backend | Node.js + Express | Familiar, minimal, fast to iterate |
| Database | TimescaleDB (PostgreSQL) | Native time-series, hypertables, SQL |
| Infra | Docker Compose | One-command local setup |
| Build | Vite | Fast HMR, ESM-native |

---

## Architecture

Event Simulator → WebSocket Server → TimescaleDB
↓
React Client
├── useWebSocket (live stream)
├── useHistoricalEvents (REST + React Query)
├── useChartData + LTTB downsampling
├── useMetrics (derived state)
└── detectAnomalies (2σ spike detection)

---


## Getting started

### Prerequisites
- Node.js 18+
- Docker Desktop

### Setup

```bash
# 1. Clone
git clone https://github.com/Walker71619/Lumentrace.git
cd Lumentrace

# 2. Start the database
docker compose up -d

# 3. Install server dependencies and start
cd server
npm install
npm run dev

# 4. In a new terminal, install client dependencies and start
cd client
npm install
npm run dev
```

Open http://localhost:5173

---

## Performance

| Metric | Score |
|---|---|
| Lighthouse Performance | 90+ |
| LCP | < 2.5s |
| CLS | 0 |
| INP | < 200ms |

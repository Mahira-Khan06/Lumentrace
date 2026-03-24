A real-time analytics dashboard that streams live event data via WebSockets, visualizes it through interactive charts, and lets users monitor, filter, and investigate system metrics — all updating without a single page refresh.

What it does?
Streams live events via WebSocket
Page views, signups, API errors, and transactions flow in continuously from a Node.js event simulator
Visualizes metrics in real time
Line charts, donut charts, and a heatmap update live — events/sec, error rate, active users, revenue/min
Historical data with time range filters
Switch between last 5 min, 1 hr, 24 hr, 7 days — fetched from TimescaleDB via REST, downsampled with LTTB
Anomaly detection + alerts
Rolling average + standard deviation — spikes beyond 2σ are flagged on charts and surfaced as toast notifications
Resilient connection handling
Exponential backoff reconnection, event buffering on disconnect, BroadcastChannel for multi-tab dedup

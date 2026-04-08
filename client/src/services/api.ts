const BASE = "http://localhost:4000/api"

export interface HistoricalEvent {
  id: string
  type: string
  timestamp: number
  payload: Record<string, unknown>
}

export interface MetricsSummary {
  total: string
  errors: string
  transactions: string
  signups: string
  pageviews: string
  error_rate: string
}

export async function fetchRecentEvents(
  limitMs = 60_000,
  type?: string
): Promise<HistoricalEvent[]> {
  const from = Date.now() - limitMs
  const params = new URLSearchParams({
    from: String(from),
    limit: "200",
    ...(type ? { type } : {}),
  })
  const res = await fetch(`${BASE}/events?${params}`)
  if (!res.ok) throw new Error("Failed to fetch events")
  const json = await res.json() as { data: HistoricalEvent[] }
  return json.data
}

export async function fetchMetrics(): Promise<MetricsSummary> {
  const res = await fetch(`${BASE}/events/metrics`)
  if (!res.ok) throw new Error("Failed to fetch metrics")
  const json = await res.json() as { data: MetricsSummary }
  return json.data
}
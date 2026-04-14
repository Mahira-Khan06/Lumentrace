import { memo } from "react"
import { MetricCard } from "./MetricCard.js"
import { useMetrics } from "../../hooks/useMetrics.js"
import type { LumenEvent } from "../../types/index.js"

interface MetricsRowProps {
  events: LumenEvent[]
}

export const MetricsRow = memo(function MetricsRow({ events }: MetricsRowProps) {
  const metrics = useMetrics(events)

  return (
    <div style={{
      display: "grid",
      gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
      gap: "12px",
      marginBottom: "24px",
    }}>
      <MetricCard
        label="Total events"
        value={metrics.totalEvents}
        sub="last 100 buffered"
      />
      <MetricCard
        label="Events / sec"
        value={metrics.eventsPerSec}
        sub="rolling 1s window"
        accent="var(--accent-blue)"
      />
      <MetricCard
        label="Error rate"
        value={`${metrics.errorRate}%`}
        sub="of total events"
        accent={metrics.errorRate > 15 ? "var(--accent-red)" : "var(--accent-green)"}
      />
      <MetricCard
        label="Transactions"
        value={metrics.totalTransactions}
        sub="in buffer"
        accent="var(--accent-amber)"
      />
    </div>
  )
})
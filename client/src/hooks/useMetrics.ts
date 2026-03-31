import { useMemo } from "react"
import type { LumenEvent } from "../types/index.js"

interface Metrics {
  totalEvents: number
  eventsPerSec: number
  errorRate: number
  totalTransactions: number
}

export function useMetrics(events: LumenEvent[]): Metrics {
  return useMemo(() => {
    const errors = events.filter((e) => e.type === "error")
    const transactions = events.filter((e) => e.type === "transaction")

    const oneSecondAgo = events[0]?.timestamp
      ? events[0].timestamp - 1000
      : 0

    const recentEvents = events.filter((e) => e.timestamp >= oneSecondAgo)

    const errorRate =
      events.length > 0
        ? parseFloat(((errors.length / events.length) * 100).toFixed(1))
        : 0

    return {
      totalEvents: events.length,
      eventsPerSec: recentEvents.length,
      errorRate,
      totalTransactions: transactions.length,
    }
  }, [events])
}
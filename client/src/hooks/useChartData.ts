import { useMemo } from "react"
import type { LumenEvent } from "../types/index.js"

interface ChartPoint {
  time: string
  count: number
}

export function useChartData(events: LumenEvent[]): ChartPoint[] {
  return useMemo(() => {
    if (events.length === 0) return []

    const buckets = new Map<string, number>()

    const newest = events[0]?.timestamp ?? 0
    const oldest = newest - 60_000

    for (let t = oldest; t <= newest; t += 1000) {
      const label = new Date(t).toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      })
      buckets.set(label, 0)
    }

    events.forEach((e) => {
      if (e.timestamp < oldest) return
      const label = new Date(e.timestamp).toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      })
      buckets.set(label, (buckets.get(label) ?? 0) + 1)
    })

    return Array.from(buckets.entries()).map(([time, count]) => ({
      time,
      count,
    }))
  }, [events])
}
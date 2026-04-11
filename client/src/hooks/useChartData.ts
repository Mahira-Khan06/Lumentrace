import { useMemo } from "react"
import type { LumenEvent } from "../types/index.js"
import { lttb } from "../utils/lttb.js"

const MAX_POINTS = 200

interface ChartPoint {
  time: string
  count: number
}

export function useChartData(events: LumenEvent[]): ChartPoint[] {
  return useMemo(() => {
    if (events.length === 0) return []

    const newest = events[0]?.timestamp ?? 0
    const oldest = events[events.length - 1]?.timestamp ?? 0

    const rangeMs = newest - oldest
    const bucketMs = Math.max(Math.ceil(rangeMs / 60), 1000)

    const buckets = new Map<number, number>()

    for (let t = oldest; t <= newest; t += bucketMs) {
      buckets.set(t, 0)
    }

    events.forEach((e) => {
      const bucket = Math.floor(e.timestamp / bucketMs) * bucketMs
      buckets.set(bucket, (buckets.get(bucket) ?? 0) + 1)
    })

    const points = Array.from(buckets.entries())
      .sort((a, b) => a[0] - b[0])
      .map(([ts, count]) => ({ x: ts, y: count }))

    const downsampled = points.length > MAX_POINTS
      ? lttb(points, MAX_POINTS)
      : points

    return downsampled.map(({ x, y }) => ({
      time: new Date(x).toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      }),
      count: Math.round(y),
    }))
  }, [events])
}
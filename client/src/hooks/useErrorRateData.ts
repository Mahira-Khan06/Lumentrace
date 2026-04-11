import { useMemo } from "react"
import { lttb } from "../utils/lttb.js"
import type { LumenEvent } from "../types/index.js"

interface ErrorRatePoint {
  time: string
  rate: number
}

export function useErrorRateData(events: LumenEvent[]): ErrorRatePoint[] {
  return useMemo(() => {
    if (events.length === 0) return []

    const newest = events[0]?.timestamp ?? 0
    const oldest = newest - 60_000

    const totalBuckets = new Map<string, number>()
    const errorBuckets = new Map<string, number>()

    for (let t = oldest; t <= newest; t += 1000) {
      const label = new Date(t).toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      })
      totalBuckets.set(label, 0)
      errorBuckets.set(label, 0)
    }

    events.forEach((e) => {
      if (e.timestamp < oldest) return
      const label = new Date(e.timestamp).toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      })
      totalBuckets.set(label, (totalBuckets.get(label) ?? 0) + 1)
      if (e.type === "error") {
        errorBuckets.set(label, (errorBuckets.get(label) ?? 0) + 1)
      }
    })

    const points = Array.from(totalBuckets.entries())
      .sort((a, b) => {
        const aTime = new Date(a[0]).getTime()
        const bTime = new Date(b[0]).getTime()
        return aTime - bTime
      })
      .map(([time, total]) => ({
        x: new Date(time).getTime(),
        y:
          total > 0
            ? parseFloat(
                (((errorBuckets.get(time) ?? 0) / total) * 100).toFixed(1)
              )
            : 0,
        time,
      }))

    const downsampled =
      points.length > 200 ? lttb(points, 200) : points

    return downsampled.map((point) => {
      const originalPoint = points.find(p => p.x === point.x && p.y === point.y)
      return {
        time: originalPoint?.time ?? "",
        rate: point.y,
      }
    })
  }, [events])
}
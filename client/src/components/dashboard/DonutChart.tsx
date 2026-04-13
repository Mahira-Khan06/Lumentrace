import { useEffect, useRef, useMemo } from "react"
import {
  Chart, DoughnutController, ArcElement, Tooltip, Legend
} from "chart.js"
import type { LumenEvent } from "../../types/index.js"

Chart.register(DoughnutController, ArcElement, Tooltip, Legend)

interface DonutChartProps {
  events: LumenEvent[]
}

const TYPE_COLORS: Record<string, string> = {
  pageview:    "#378ADD",
  signup:      "#1D9E75",
  error:       "#E24B4A",
  transaction: "#BA7517",
}

export function DonutChart({ events }: DonutChartProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const chartRef  = useRef<Chart | null>(null)

  const counts = useMemo(() => {
    const map: Record<string, number> = {
      pageview: 0, signup: 0, error: 0, transaction: 0,
    }
    events.forEach((e) => {
      if (e.type in map) map[e.type]!++
    })
    return map
  }, [events])

  useEffect(() => {
    if (!canvasRef.current) return
    if (chartRef.current) chartRef.current.destroy()

    const ctx = canvasRef.current.getContext("2d")
    if (!ctx) return

    const labels = Object.keys(counts)
    const values = Object.values(counts)
    const colors = labels.map((l) => TYPE_COLORS[l] ?? "#888")

    chartRef.current = new Chart(ctx, {
      type: "doughnut",
      data: {
        labels,
        datasets: [{
          data: values,
          backgroundColor: colors.map((c) => c + "cc"),
          borderColor: colors,
          borderWidth: 1,
          hoverOffset: 4,
        }],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        animation: false,
        cutout: "72%",
        plugins: {
          legend: {
            position: "right",
            labels: {
              color: "#888",
              font: { family: "JetBrains Mono, monospace", size: 11 },
              boxWidth: 10,
              padding: 12,
            },
          },
          tooltip: {
            backgroundColor: "#1a1a1a",
            borderColor: "#222",
            borderWidth: 0.5,
            titleColor: "#888",
            bodyColor: "#e0e0e0",
            titleFont: { family: "JetBrains Mono, monospace", size: 11 },
            bodyFont: { family: "JetBrains Mono, monospace", size: 12 },
            padding: 10,
            callbacks: {
              label: (ctx) => {
                const total = (ctx.dataset.data as number[])
                  .reduce((a, b) => a + b, 0)
                const pct = total > 0
                  ? ((ctx.parsed / total) * 100).toFixed(1)
                  : "0"
                return ` ${ctx.parsed} events (${pct}%)`
              },
            },
          },
        },
      },
    })

    return () => {
      chartRef.current?.destroy()
      chartRef.current = null
    }
  }, [counts])

  return (
    <div style={{
      background: "var(--bg-surface)",
      border: "0.5px solid var(--border)",
      borderRadius: "var(--radius-md)",
      padding: "20px",
      marginBottom: "24px",
    }}>
      <div style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        marginBottom: "16px",
      }}>
        <span style={{
          fontSize: "11px",
          fontFamily: "var(--font-sans)",
          color: "var(--text-tertiary)",
          textTransform: "uppercase",
          letterSpacing: "0.06em",
        }}>
          Event breakdown
        </span>
        <span style={{
          fontSize: "11px",
          fontFamily: "var(--font-mono)",
          color: "var(--text-tertiary)",
        }}>
          {events.length} total
        </span>
      </div>
      <div style={{ height: "160px", position: "relative" }}>
        <canvas ref={canvasRef} />
      </div>
    </div>
  )
}
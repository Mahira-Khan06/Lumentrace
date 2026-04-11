import { useEffect, useRef } from "react"
import {
  Chart, LineController, LineElement, PointElement,
  LinearScale, CategoryScale, Filler, Tooltip
} from "chart.js"
import type { LumenEvent } from "../../types/index.js"
import { useChartData } from "../../hooks/useChartData.js"
import { detectAnomalies } from "../../utils/anomaly.js"

Chart.register(LineController, LineElement, PointElement,
  LinearScale, CategoryScale, Filler, Tooltip)

interface EventsChartProps {
  events: LumenEvent[]
}

export function EventsChart({ events }: EventsChartProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const chartRef  = useRef<Chart | null>(null)
  const data      = useChartData(events)

  useEffect(() => {
    if (!canvasRef.current) return
    if (chartRef.current) chartRef.current.destroy()

    const ctx = canvasRef.current.getContext("2d")
    if (!ctx) return

    const counts = data.map((d) => d.count)
    const { anomalies } = detectAnomalies(counts)

    const pointColors = counts.map((_, i) =>
      anomalies.includes(i) ? "#E24B4A" : "transparent"
    )
    const pointRadii = counts.map((_, i) =>
      anomalies.includes(i) ? 4 : 0
    )
    const pointHoverRadii = counts.map((_, i) =>
      anomalies.includes(i) ? 6 : 4
    )

    chartRef.current = new Chart(ctx, {
      type: "line",
      data: {
        labels: data.map((d) => d.time),
        datasets: [
          {
            label: "Events",
            data: counts,
            borderColor: "#378ADD",
            backgroundColor: "rgba(55,138,221,0.08)",
            borderWidth: 1.5,
            pointRadius: pointRadii,
            pointHoverRadius: pointHoverRadii,
            pointBackgroundColor: pointColors,
            fill: true,
            tension: 0.4,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        animation: false,
        interaction: { mode: "index", intersect: false },
        plugins: {
          legend: { display: false },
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
                const isAnomaly = anomalies.includes(ctx.dataIndex)
                return isAnomaly
                  ? ` ${ctx.parsed.y} events — anomaly detected`
                  : ` ${ctx.parsed.y} events`
              },
            },
          },
        },
        scales: {
          x: {
            grid: { color: "#1a1a1a" },
            ticks: {
              color: "#555",
              font: { family: "JetBrains Mono, monospace", size: 10 },
              maxTicksLimit: 8,
              maxRotation: 0,
            },
            border: { color: "#222" },
          },
          y: {
            grid: { color: "#1a1a1a" },
            ticks: {
              color: "#555",
              font: { family: "JetBrains Mono, monospace", size: 10 },
              stepSize: 1,
            },
            border: { color: "#222" },
            beginAtZero: true,
          },
        },
      },
    })

    return () => {
      chartRef.current?.destroy()
      chartRef.current = null
    }
  }, [data])

  return (
    <div style={{
      background: "var(--bg-surface)",
      border: "0.5px solid var(--border)",
      borderRadius: "var(--radius-md)",
      padding: "20px",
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
          Events over time
        </span>
        <span style={{
          fontSize: "11px",
          fontFamily: "var(--font-mono)",
          color: "var(--text-tertiary)",
        }}>
          last 60s
        </span>
      </div>
      <div style={{ height: "200px", position: "relative" }}>
        <canvas ref={canvasRef} />
      </div>
    </div>
  )
}
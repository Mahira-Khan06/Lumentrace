import { useEffect, useRef } from "react"
import {
  Chart, LineController, LineElement, PointElement,
  LinearScale, CategoryScale, Filler, Tooltip
} from "chart.js"
import type { LumenEvent } from "../../types/index.js"
import { useErrorRateData } from "../../hooks/useErrorRateData.js"

Chart.register(LineController, LineElement, PointElement,
  LinearScale, CategoryScale, Filler, Tooltip)

interface ErrorRateChartProps {
  events: LumenEvent[]
}

export function ErrorRateChart({ events }: ErrorRateChartProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const chartRef = useRef<Chart | null>(null)
  const data = useErrorRateData(events)

  useEffect(() => {
    if (!canvasRef.current) return

    if (chartRef.current) {
      chartRef.current.destroy()
    }

    const ctx = canvasRef.current.getContext("2d")
    if (!ctx) return

    chartRef.current = new Chart(ctx, {
      type: "line",
      data: {
        labels: data.map((d) => d.time),
        datasets: [
          {
            label: "Error rate %",
            data: data.map((d) => d.rate),
            borderColor: "#E24B4A",
            backgroundColor: "rgba(226,75,74,0.08)",
            borderWidth: 1.5,
            pointRadius: 0,
            pointHoverRadius: 4,
            fill: true,
            tension: 0.4,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        animation: false,
        interaction: {
          mode: "index",
          intersect: false,
        },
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
              label: (ctx) => ` ${ctx.parsed.y !== null ? ctx.parsed.y.toFixed(1) : '0'}% error rate`,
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
              callback: (val) => `${val}%`,
            },
            border: { color: "#222" },
            beginAtZero: true,
            max: 100,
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
          Error rate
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
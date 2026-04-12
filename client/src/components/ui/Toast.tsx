import { useEffect, useState } from "react"
import { useEventStore } from "../../stores/useEventStore.js"
import { detectAnomalies } from "../../utils/anomaly.js"

export function AnomalyToast() {
  const { events } = useEventStore()
  const [toast, setToast] = useState({ visible: false, message: "", timeoutId: null as ReturnType<typeof setTimeout> | null })

  useEffect(() => {
    if (events.length < 10) return

    const recentCounts = events
      .slice(0, 20)
      .reduce<Record<number, number>>((acc, e) => {
        const bucket = Math.floor(e.timestamp / 1000) * 1000
        acc[bucket] = (acc[bucket] ?? 0) + 1
        return acc
      }, {})

    const values = Object.values(recentCounts)
    const { anomalies, mean, stdDev } = detectAnomalies(values)

    if (anomalies.length > 0 && stdDev > 0) {
      if (toast.timeoutId) clearTimeout(toast.timeoutId)
      const hideId = setTimeout(() => setToast(t => ({ ...t, visible: false })), 4000)
      setTimeout(() => {
        setToast({
          visible: true,
          message: `Anomaly detected — spike of ${Math.round(mean + 2 * stdDev)}+ events/s`,
          timeoutId: hideId,
        })
      }, 0)
    }
  }, [events])

  if (!toast.visible) return null

  return (
    <div style={{
      position: "fixed",
      bottom: "24px",
      right: "24px",
      background: "#1a1a1a",
      border: "0.5px solid #E24B4A",
      borderRadius: "var(--radius-md)",
      padding: "12px 16px",
      display: "flex",
      alignItems: "center",
      gap: "10px",
      zIndex: 100,
      maxWidth: "320px",
    }}>
      <div style={{
        width: "6px",
        height: "6px",
        borderRadius: "50%",
        background: "#E24B4A",
        flexShrink: 0,
      }} />
      <span style={{
        fontSize: "12px",
        fontFamily: "var(--font-mono)",
        color: "var(--text-primary)",
      }}>
        {toast.message}
      </span>
      <button
        onClick={() => setToast(t => ({ ...t, visible: false }))}
        style={{
          marginLeft: "auto",
          background: "transparent",
          border: "none",
          color: "var(--text-tertiary)",
          cursor: "pointer",
          fontSize: "14px",
          padding: "0",
          lineHeight: 1,
        }}
      >
        x
      </button>
    </div>
  )
}
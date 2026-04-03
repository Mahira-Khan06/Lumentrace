import { useRef, useEffect, useState } from "react"
import type { LumenEvent } from "../../types/index.js"

interface EventFeedProps {
  events: LumenEvent[]
}

const BADGE_STYLES: Record<string, { bg: string; color: string }> = {
  pageview:    { bg: "rgba(55,138,221,0.12)",  color: "#378ADD" },
  signup:      { bg: "rgba(29,158,117,0.12)",  color: "#1D9E75" },
  error:       { bg: "rgba(226,75,74,0.12)",   color: "#E24B4A" },
  transaction: { bg: "rgba(186,117,23,0.12)",  color: "#BA7517" },
}

function PayloadSummary({ event }: { event: LumenEvent }) {
  const p = event.payload

  if (event.type === "pageview") {
    return (
      <span>
        <span style={{ color: "var(--text-secondary)" }}>{String(p["page"])}</span>
        <span style={{ color: "var(--text-tertiary)" }}> · {String(p["country"])}</span>
      </span>
    )
  }
  if (event.type === "signup") {
    return (
      <span style={{ color: "var(--text-secondary)" }}>
        plan: {String(p["plan"])} · {String(p["country"])}
      </span>
    )
  }
  if (event.type === "error") {
    return (
      <span>
        <span style={{ color: "#E24B4A" }}>{String(p["code"])}</span>
        <span style={{ color: "var(--text-tertiary)" }}> · {String(p["endpoint"])}</span>
      </span>
    )
  }
  if (event.type === "transaction") {
    return (
      <span style={{ color: "#BA7517" }}>
        ${Number(p["amount"]).toFixed(2)} · {String(p["plan"])}
      </span>
    )
  }
  return <span style={{ color: "var(--text-tertiary)" }}>—</span>
}

export function EventFeed({ events }: EventFeedProps) {
  const listRef = useRef<HTMLDivElement>(null)
  const [paused, setPaused] = useState(false)
  const visible = events.slice(0, 50)

  useEffect(() => {
    if (paused) return
    if (listRef.current) {
      listRef.current.scrollTop = 0
    }
  }, [events, paused])

  return (
    <div style={{
      background: "var(--bg-surface)",
      border: "0.5px solid var(--border)",
      borderRadius: "var(--radius-md)",
      overflow: "hidden",
    }}>

      <div style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "14px 20px",
        borderBottom: "0.5px solid var(--border)",
      }}>
        <span style={{
          fontSize: "11px",
          fontFamily: "var(--font-sans)",
          color: "var(--text-tertiary)",
          textTransform: "uppercase",
          letterSpacing: "0.06em",
        }}>
          Live event feed
        </span>
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          {paused && (
            <span style={{
              fontSize: "10px",
              fontFamily: "var(--font-mono)",
              color: "var(--accent-amber)",
            }}>
              paused
            </span>
          )}
          <span style={{
            fontSize: "11px",
            fontFamily: "var(--font-mono)",
            color: "var(--text-tertiary)",
          }}>
            last 50
          </span>
        </div>
      </div>

      <div
        ref={listRef}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        style={{
          height: "320px",
          overflowY: "auto",
          scrollbarWidth: "thin",
          scrollbarColor: "#222 transparent",
        }}
      >
        {visible.map((event, i) => {
          const badge = BADGE_STYLES[event.type] ?? BADGE_STYLES["pageview"]
          return (
            <div
              key={event.id}
              style={{
                display: "grid",
                gridTemplateColumns: "110px 90px 1fr",
                alignItems: "center",
                gap: "12px",
                padding: "8px 20px",
                borderBottom: "0.5px solid var(--border-subtle)",
                background: i === 0 ? "rgba(55,138,221,0.03)" : "transparent",
                transition: "background 0.2s",
              }}
            >
              <span style={{
                display: "inline-block",
                padding: "2px 8px",
                borderRadius: "4px",
                fontSize: "11px",
                fontFamily: "var(--font-mono)",
                fontWeight: 500,
                background: badge.bg,
                color: badge.color,
                textAlign: "center",
              }}>
                {event.type}
              </span>

              <span style={{
                fontSize: "11px",
                fontFamily: "var(--font-mono)",
                color: "var(--text-tertiary)",
              }}>
                {new Date(event.timestamp).toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                  second: "2-digit",
                })}
              </span>

              <span style={{
                fontSize: "12px",
                fontFamily: "var(--font-mono)",
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
              }}>
                <PayloadSummary event={event} />
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
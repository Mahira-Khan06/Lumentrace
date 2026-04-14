import { useRef, useState, useCallback, memo } from "react"
import { FixedSizeList } from "react-window"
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

interface RowData {
  events: LumenEvent[]
}

const Row = memo(({ index, style, data }: { index: number; style: React.CSSProperties; data: RowData }) => {
  const event = data.events[index]
  if (!event) return null

  const badge = BADGE_STYLES[event.type] ?? BADGE_STYLES["pageview"]!

  return (
    <div style={{
      ...style,
      display: "grid",
      gridTemplateColumns: "110px 90px 1fr",
      alignItems: "center",
      gap: "12px",
      padding: "0 20px",
      borderBottom: "0.5px solid var(--border-subtle)",
      background: index === 0 ? "rgba(55,138,221,0.03)" : "transparent",
    }}>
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
})

Row.displayName = "EventRow"

export const EventFeed = memo(({ events }: EventFeedProps) => {
  const listRef   = useRef<FixedSizeList>(null)
  const [paused, setPaused] = useState(false)
  const visible   = events.slice(0, 100)

  const handleMouseEnter = useCallback(() => setPaused(true),  [])
  const handleMouseLeave = useCallback(() => {
    setPaused(false)
    listRef.current?.scrollTo(0)
  }, [])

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
            {visible.length} events
          </span>
        </div>
      </div>

      <div
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        <FixedSizeList
          ref={listRef}
          height={320}
          itemCount={visible.length}
          itemSize={40}
          width="100%"
          itemData={{ events: visible }}
        >
          {Row}
        </FixedSizeList>
      </div>
    </div>
  )
})

EventFeed.displayName = "EventFeed"
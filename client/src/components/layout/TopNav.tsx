interface TopNavProps {
  eventCount: number
}

export function TopNav({ eventCount }: TopNavProps) {
  return (
    <header style={{
      height: "var(--topnav-height)",
      background: "var(--bg-surface)",
      borderBottom: "0.5px solid var(--border)",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "0 24px",
      position: "fixed",
      top: 0,
      left: "var(--sidebar-width)",
      right: 0,
      zIndex: 10,
    }}>
      <div>
        <span style={{
          fontSize: "14px",
          fontFamily: "var(--font-sans)",
          fontWeight: 500,
          color: "var(--text-primary)",
        }}>
          Overview
        </span>
      </div>

      <div style={{
        display: "flex",
        alignItems: "center",
        gap: "6px",
        background: "var(--bg-elevated)",
        border: "0.5px solid var(--border)",
        borderRadius: "var(--radius-sm)",
        padding: "4px 10px",
      }}>
        <div style={{
          width: "6px", height: "6px",
          borderRadius: "50%",
          background: "var(--accent-green)",
          animation: "pulse 2s infinite",
        }} />
        <span style={{
          fontSize: "12px",
          fontFamily: "var(--font-mono)",
          color: "var(--text-secondary)",
        }}>
          {eventCount.toLocaleString()} events
        </span>
      </div>
    </header>
  )
}
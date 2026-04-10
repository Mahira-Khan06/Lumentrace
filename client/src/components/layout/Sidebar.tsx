import type { ConnectionStatus } from "../../types/index.js"

interface SidebarProps {
  status: ConnectionStatus
}

const NAV_ITEMS = [
  { label: "Overview", active: true },
  { label: "Events", active: false },
  { label: "Errors", active: false },
  { label: "Transactions", active: false },
]

export function Sidebar({ status }: SidebarProps) {
  const statusColor = {
    connected: "var(--accent-green)",
    connecting: "var(--accent-amber)",
    disconnected: "var(--accent-red)",
  }[status]

  return (
    <aside style={{
      width: "var(--sidebar-width)",
      background: "var(--bg-surface)",
      borderRight: "0.5px solid var(--border)",
      height: "100vh",
      display: "flex",
      flexDirection: "column",
      padding: "0",
      position: "fixed",
      left: 0,
      top: 0,
    }}>

      <div style={{
        padding: "0 20px",
        height: "var(--topnav-height)",
        display: "flex",
        alignItems: "center",
        borderBottom: "0.5px solid var(--border)",
        gap: "10px",
      }}>
        <div style={{
          width: "8px", height: "8px",
          borderRadius: "50%",
          background: statusColor,
          flexShrink: 0,
        }} />
        <span style={{
          fontFamily: "var(--font-sans)",
          fontWeight: 500,
          fontSize: "15px",
          color: "var(--text-primary)",
          letterSpacing: "-0.01em",
        }}>
          Lumentrace
        </span>
      </div>

      <nav style={{ padding: "12px 10px", flex: 1 }}>
        {NAV_ITEMS.map((item) => (
          <div key={item.label} style={{
            padding: "8px 12px",
            borderRadius: "var(--radius-sm)",
            fontSize: "13px",
            fontFamily: "var(--font-sans)",
            color: item.active ? "var(--text-primary)" : "var(--text-secondary)",
            background: item.active ? "var(--bg-elevated)" : "transparent",
            cursor: "pointer",
            marginBottom: "2px",
            transition: "background 0.15s",
          }}>
            {item.label}
          </div>
        ))}
      </nav>

      {newFunction()}
    </aside>
  )

  function newFunction() {
    return <div style={{
      padding: "16px 20px",
      borderTop: "0.5px solid var(--border)",
      fontSize: "11px",
      fontFamily: "var(--font-mono)",
      color: "var(--text-tertiary)",
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
        <div style={{
          width: "6px", height: "6px",
          borderRadius: "50%",
          background: statusColor,
        }} />
        {status}
        {status === "disconnected" && (
          <span style={{ color: "var(--accent-amber)", marginLeft: "4px" }}>
            retrying...
          </span>
        )}
      </div>
    </div>
  }
}
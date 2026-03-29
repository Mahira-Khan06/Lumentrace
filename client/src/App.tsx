import { useWebSocket } from "./hooks/useWebSocket.js"
import type { ConnectionStatus } from "./types/index.js"

const STATUS_COLOR: Record<ConnectionStatus, string> = {
  connecting: "#BA7517",
  connected: "#1D9E75",
  disconnected: "#E24B4A",
}

export default function App() {
  const { events, status } = useWebSocket()

  return (
    <div style={{ fontFamily: "monospace", padding: "2rem", maxWidth: "900px", margin: "0 auto" }}>

      <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "2rem" }}>
        <h1 style={{ margin: 0, fontSize: "1.4rem", fontWeight: 500 }}>Lumentrace</h1>
        <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
          <div style={{
            width: "8px", height: "8px", borderRadius: "50%",
            background: STATUS_COLOR[status]
          }} />
          <span style={{ fontSize: "12px", color: "#888" }}>{status}</span>
        </div>
      </div>

      <p style={{ fontSize: "13px", color: "#888", marginBottom: "1rem" }}>
        {events.length} events received
      </p>

      <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
        {events.map((event) => (
          <div key={event.id} style={{
            padding: "8px 12px",
            borderRadius: "6px",
            background: "#111",
            border: "0.5px solid #222",
            display: "flex",
            gap: "12px",
            fontSize: "12px",
          }}>
            <span style={{ color: EVENT_COLOR[event.type], minWidth: "90px" }}>
              {event.type}
            </span>
            <span style={{ color: "#666" }}>
              {new Date(event.timestamp).toLocaleTimeString()}
            </span>
            <span style={{ color: "#555", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
              {JSON.stringify(event.payload)}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

const EVENT_COLOR: Record<string, string> = {
  pageview: "#378ADD",
  signup: "#1D9E75",
  error: "#E24B4A",
  transaction: "#BA7517",
}
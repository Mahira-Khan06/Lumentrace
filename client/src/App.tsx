import { useWebSocket } from "./hooks/useWebSocket.js"
import { Sidebar } from "./components/layout/Sidebar.js"
import { TopNav } from "./components/layout/TopNav.js"
import { MainContent } from "./components/layout/MainContent.js"
import "./styles/tokens.css"

export default function App() {
  const { events, status } = useWebSocket()

  return (
    <div style={{ display: "flex", background: "var(--bg-base)", minHeight: "100vh" }}>
      <Sidebar status={status} />
      <div style={{ flex: 1 }}>
        <TopNav eventCount={events.length} />
        <MainContent>
          <p style={{
            fontFamily: "var(--font-mono)",
            fontSize: "12px",
            color: "var(--text-tertiary)",
          }}>
            {events.length} events in buffer — charts coming in stage 6
          </p>
        </MainContent>
      </div>
    </div>
  )
}
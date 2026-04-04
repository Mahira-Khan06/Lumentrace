import { useWebSocket } from "./hooks/useWebSocket.js"
import { useEventStore } from "./stores/useEventStore.js"
import { Sidebar } from "./components/layout/Sidebar.js"
import { TopNav } from "./components/layout/TopNav.js"
import { MainContent } from "./components/layout/MainContent.js"
import { MetricsRow } from "./components/dashboard/MetricsRow.js"
import { EventsChart } from "./components/dashboard/EventsChart.js"
import { ErrorRateChart } from "./components/dashboard/ErrorRateChart.js"
import { EventFeed } from "./components/dashboard/EventFeed.js"
import "./styles/tokens.css"

export default function App() {
  useWebSocket()
  const { events, status } = useEventStore()

  return (
    <div style={{ display: "flex", background: "var(--bg-base)", minHeight: "100vh" }}>
      <Sidebar status={status} />
      <div style={{ flex: 1 }}>
        <TopNav eventCount={events.length} />
        <MainContent>
          <MetricsRow events={events} />
          <div style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "12px",
            marginBottom: "24px",
          }}>
            <EventsChart events={events} />
            <ErrorRateChart events={events} />
          </div>
          <EventFeed events={events} />
        </MainContent>
      </div>
    </div>
  )
}
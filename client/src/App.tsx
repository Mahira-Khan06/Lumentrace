import { useWebSocket } from "./hooks/useWebSocket.js"
import { Sidebar } from "./components/layout/Sidebar.js"
import { TopNav } from "./components/layout/TopNav.js"
import { MainContent } from "./components/layout/MainContent.js"
import { MetricsRow } from "./components/dashboard/MetricsRow.js"
import { EventsChart } from "./components/dashboard/EventsChart.js"
import { EventFeed } from "./components/dashboard/EventFeed.js"
import "./styles/tokens.css"

export default function App() {
  const { events, status } = useWebSocket()

  return (
    <div style={{ display: "flex", background: "var(--bg-base)", minHeight: "100vh" }}>
      <Sidebar status={status} />
      <div style={{ flex: 1 }}>
        <TopNav eventCount={events.length} />
        <MainContent>
          <MetricsRow events={events} />
          <EventsChart events={events} />
          <EventFeed events={events} />
        </MainContent>
      </div>
    </div>
  )
}
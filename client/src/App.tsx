import { useState } from "react"
import { useWebSocket } from "./hooks/useWebSocket.js"
import { useEventStore } from "./stores/useEventStore.js"
import { useHistoricalEvents } from "./hooks/useHistoricalEvents.js"
import { Sidebar } from "./components/layout/Sidebar.js"
import { TopNav } from "./components/layout/TopNav.js"
import { MainContent } from "./components/layout/MainContent.js"
import { MetricsRow } from "./components/dashboard/MetricsRow.js"
import { EventsChart } from "./components/dashboard/EventsChart.js"
import { ErrorRateChart } from "./components/dashboard/ErrorRateChart.js"
import { EventFeed } from "./components/dashboard/EventFeed.js"
import { TimeRangeSelector } from "./components/dashboard/TimeRangeSelector.js"
import { DonutChart } from "./components/dashboard/DonutChart.js"
import { AnomalyToast } from "./components/ui/Toast.js"
import "./styles/tokens.css"

export default function App() {
  useWebSocket()
  const { events, status } = useEventStore()
  const [timeRange, setTimeRange] = useState(60_000)
  const { data: historicalEvents = [], isLoading } = useHistoricalEvents(timeRange)

  const allEvents = [
    ...events,
    ...historicalEvents.filter(
      (h) => !events.find((e) => e.id === h.id)
    ),
  ]

  return (
    <div style={{ display: "flex", background: "var(--bg-base)", minHeight: "100vh" }}>
      <Sidebar status={status} />
      <div style={{ flex: 1 }}>
        <TopNav eventCount={allEvents.length} />
        <MainContent>
          <MetricsRow events={allEvents} />
          <DonutChart events={allEvents} />
          <div style={{
            display: "flex",
            justifyContent: "flex-end",
            marginBottom: "12px",
          }}>
            <TimeRangeSelector selected={timeRange} onChange={setTimeRange} />
          </div>
          {isLoading ? (
            <div style={{
              height: "200px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "var(--text-tertiary)",
              fontSize: "12px",
              fontFamily: "var(--font-mono)",
            }}>
              loading historical data...
            </div>
          ) : (
            <div style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "12px",
              marginBottom: "24px",
            }}>
              <EventsChart events={allEvents} />
              <ErrorRateChart events={allEvents} />
            </div>
          )}
          <EventFeed events={allEvents} />
        </MainContent>
      </div>
      <AnomalyToast />
    </div>
  )
}
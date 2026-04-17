import { useState, useMemo } from "react"
import { useWebSocket } from "./hooks/useWebSocket.js"
import { useEventStore } from "./stores/useEventStore.js"
import { useHistoricalEvents } from "./hooks/useHistoricalEvents.js"
import type { EventType } from "./types/index.js"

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
import { ChartSkeleton } from "./components/ui/ChartSkeleton.js"
import { MetricCardSkeleton } from "./components/ui/MetricCardSkeleton.js"

import "./styles/tokens.css"

export default function App() {
  useWebSocket()

  const { events, status } = useEventStore()
  const [timeRange, setTimeRange] = useState(60_000)

  const { data: historicalEvents = [], isLoading } = useHistoricalEvents(timeRange)

  const allEvents = useMemo(() => {
    const eventIds = new Set(events.map((e) => e.id))

    const uniqueHistorical = historicalEvents
      .filter((h) => !eventIds.has(h.id))
      .map((h) => ({
        ...h,
        type: h.type as EventType,
      }))

    return [...events, ...uniqueHistorical]
  }, [events, historicalEvents])

  return (
    <div style={{ display: "flex", background: "var(--bg-base)", minHeight: "100vh" }}>
      
      <Sidebar status={status} />

      <div style={{ flex: 1 }}>
        <TopNav eventCount={allEvents.length} />

        <MainContent>

          {isLoading ? (
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
                gap: "12px",
                marginBottom: "24px",
              }}
            >
              {Array.from({ length: 4 }).map((_, i) => (
                <MetricCardSkeleton key={i} />
              ))}
            </div>
          ) : (
            <MetricsRow events={allEvents} />
          )}

          <DonutChart events={allEvents} />

          <div
            style={{
              display: "flex",
              justifyContent: "flex-end",
              marginBottom: "12px",
            }}
          >
            <TimeRangeSelector selected={timeRange} onChange={setTimeRange} />
          </div>

          {isLoading ? (
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "12px",
                marginBottom: "24px",
              }}
            >
              <ChartSkeleton />
              <ChartSkeleton />
            </div>
          ) : (
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "12px",
                marginBottom: "24px",
              }}
            >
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
import { useEffect, useRef, useState, useCallback } from "react"
import type { LumenEvent, ConnectionStatus, WSMessage } from "../types/index.js"

const WS_URL = "ws://localhost:4000"
const MAX_EVENTS = 100

interface UseWebSocketReturn {
  events: LumenEvent[]
  status: ConnectionStatus
  clearEvents: () => void
}

export function useWebSocket(): UseWebSocketReturn {
  const [events, setEvents] = useState<LumenEvent[]>([])
  const [status, setStatus] = useState<ConnectionStatus>("connecting")
  const wsRef = useRef<WebSocket | null>(null)
  const isMounted = useRef(true)

  const connect = useCallback(() => {
    if (!isMounted.current) return

    const ws = new WebSocket(WS_URL)
    wsRef.current = ws
    setStatus("connecting")

    ws.onopen = () => {
      if (!isMounted.current) return
      console.log("[ws] connected")
      setStatus("connected")
    }

    ws.onmessage = (e: MessageEvent) => {
      if (!isMounted.current) return

      try {
        const message = JSON.parse(e.data as string) as WSMessage

        if (message.type === "event") {
          const event = message.payload as LumenEvent
          setEvents((prev) => {
            const updated = [event, ...prev]
            return updated.slice(0, MAX_EVENTS)
          })
        }
      } catch (err) {
        console.error("[ws] failed to parse message", err)
      }
    }

    ws.onclose = () => {
      if (!isMounted.current) return
      console.log("[ws] disconnected")
      setStatus("disconnected")
    }

    ws.onerror = (err) => {
      console.error("[ws] error", err)
      setStatus("disconnected")
    }
  }, [])

  useEffect(() => {
    isMounted.current = true
    connect()

    return () => {
      isMounted.current = false
      wsRef.current?.close()
    }
  }, [connect])

  const clearEvents = useCallback(() => setEvents([]), [])

  return { events, status, clearEvents }
}
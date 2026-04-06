import { useEffect, useRef, useCallback } from "react"
import { useEventStore } from "../stores/useEventStore.js"
import type { WSMessage, LumenEvent } from "../types/index.js"

const WS_URL = "ws://localhost:4000"

export function useWebSocket() {
  const wsRef = useRef<WebSocket | null>(null)
  const isMounted = useRef(true)
  const { addEvent, setStatus } = useEventStore()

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
          addEvent(message.payload as LumenEvent)
        }
      } catch (err) {
        console.error("[ws] failed to parse message/messages", err)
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
  }, [addEvent, setStatus])

  useEffect(() => {
    isMounted.current = true
    connect()
    return () => {
      isMounted.current = false
      wsRef.current?.close()
    }
  }, [connect])
}
import { useEffect, useRef, useCallback } from "react"
import { useEventStore } from "../stores/useEventStore.js"
import type { WSMessage, LumenEvent } from "../types/index.js"

const WS_URL = "ws://localhost:4000"
const MAX_RETRIES = 8
const BASE_DELAY_MS = 500
const MAX_DELAY_MS = 30_000

export function useWebSocket() {
  const wsRef        = useRef<WebSocket | null>(null)
  const isMounted    = useRef(true)
  const retryCount   = useRef(0)
  const retryTimeout = useRef<ReturnType<typeof setTimeout> | null>(null)
  const buffer       = useRef<LumenEvent[]>([])

  const { addEvent, setStatus } = useEventStore()

  const flushBuffer = useCallback(() => {
    if (buffer.current.length === 0) return
    console.log(`[ws] flushing ${buffer.current.length} buffered events`)
    buffer.current.forEach((e) => addEvent(e))
    buffer.current = []
  }, [addEvent])

  const connect = useCallback(function connectFn() {
    if (!isMounted.current) return

    const ws = new WebSocket(WS_URL)
    wsRef.current = ws
    setStatus("connecting")

    ws.onopen = () => {
      if (!isMounted.current) return
      console.log(`[ws] connected (attempt ${retryCount.current + 1})`)
      retryCount.current = 0
      setStatus("connected")
      flushBuffer()
    }

    ws.onmessage = (e: MessageEvent) => {
      if (!isMounted.current) return
      try {
        const message = JSON.parse(e.data as string) as WSMessage
        if (message.type === "event") {
          const event = message.payload as LumenEvent
          if (ws.readyState !== WebSocket.OPEN) {
            buffer.current.push(event)
          } else {
            addEvent(event)
          }
        }
      } catch (err) {
        console.error("[ws] failed to parse message", err)
      }
    }

    ws.onclose = () => {
      if (!isMounted.current) return
      setStatus("disconnected")

      if (retryCount.current >= MAX_RETRIES) {
        console.warn("[ws] max retries reached, giving up")
        return
      }

      const delay = Math.min(
        BASE_DELAY_MS * Math.pow(2, retryCount.current),
        MAX_DELAY_MS
      )

      console.log(
        `[ws] disconnected — retrying in ${delay}ms ` +
        `(attempt ${retryCount.current + 1}/${MAX_RETRIES})`
      )

      retryCount.current += 1
      retryTimeout.current = setTimeout(connectFn, delay)
    }

    ws.onerror = (err) => {
      console.error("[ws] error", err)
      setStatus("disconnected")
    }
  }, [addEvent, setStatus, flushBuffer])

  useEffect(() => {
    isMounted.current = true
    connect()

    return () => {
      isMounted.current = false
      if (retryTimeout.current) clearTimeout(retryTimeout.current)
      wsRef.current?.close()
    }
  }, [connect])
}
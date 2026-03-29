export type EventType = "pageview" | "signup" | "error" | "transaction"

export interface LumenEvent {
  id: string
  type: EventType
  timestamp: number
  payload: Record<string, unknown>
}

export type ConnectionStatus = "connecting" | "connected" | "disconnected"

export interface WSMessage {
  type: "connection_ack" | "event" | "ping"
  payload: unknown
}
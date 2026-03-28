import { WebSocket } from "ws"

const clients = new Set<WebSocket>()

export { clients }
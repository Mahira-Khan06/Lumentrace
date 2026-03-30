import express from "express"
import { createServer } from "http"
import { WebSocketServer, WebSocket } from "ws"
import { startSimulator } from "./simulator.js"
import { clients } from "./clients.js"

const app = express()
const server = createServer(app)
const wss = new WebSocketServer({ server })

app.get("/health", (_, res) => {
  res.json({ status: "okie", timestamp: Date.now(), connections: clients.size })
})

wss.on("connection", (ws, req) => {
  clients.add(ws)
  console.log(`[ws] client connected — total: ${clients.size}`)

  ws.send(JSON.stringify({
    type: "connection_ack",
    payload: { message: "connected to lumentrace", timestamp: Date.now() }
  }))

  ws.on("close", () => {
    clients.delete(ws)
    console.log(`[ws] client disconnected — total: ${clients.size}`)
  })

  ws.on("error", (err) => {
    console.error(`[ws] error:`, err.message)
    clients.delete(ws)
  })
})

const PORT = process.env.PORT || 4000
server.listen(PORT, () => {
  console.log(`[server] running on http://localhost:${PORT}`)
  console.log(`[ws] websocket ready on ws://localhost:${PORT}`)
  startSimulator()
})

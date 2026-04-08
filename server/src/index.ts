import express from "express"
import cors from "cors"
import { createServer } from "http"
import { WebSocketServer, WebSocket } from "ws"
import { clients } from "./clients.js"
import { startSimulator } from "./simulator.js"
import { LumenEvent } from "./type.js"
import { insertEvent } from "./db.js"
import eventsRouter from "./routes/events.js"

const app = express()

app.use(cors({ origin: "http://localhost:5173" }))
app.use(express.json())

app.get("/health", (_, res) => {
  res.json({ status: "ok", timestamp: Date.now(), connections: clients.size })
})

app.use("/api/events", eventsRouter)

const server = createServer(app)
const wss = new WebSocketServer({ server })

wss.on("connection", (ws, _req) => {
  clients.add(ws)
  console.log(`[ws] client connected — total: ${clients.size}`)

  ws.send(JSON.stringify({
    type: "connection_ack",
    payload: { message: "connected to lumentrace", timestamp: Date.now() }
  }))

  ws.on("message", async (data) => {
    try {
      const event = JSON.parse(data.toString()) as LumenEvent
      await insertEvent(event.id, event.type, event.timestamp, event.payload)
    } catch (err) {
      console.error("[db] insert failed:", err)
    }
  })

  ws.on("close", () => {
    clients.delete(ws)
    console.log(`[ws] client disconnected — total: ${clients.size}`)
  })

  ws.on("error", (err) => {
    console.error(`[ws] error:`, err.message)
    clients.delete(ws)
  })
})

const PORT = process.env["PORT"] ?? 4000

server.listen(PORT, () => {
  console.log(`[server] running on http://localhost:${PORT}`)
  console.log(`[ws] websocket ready on ws://localhost:${PORT}`)
  startSimulator()
})
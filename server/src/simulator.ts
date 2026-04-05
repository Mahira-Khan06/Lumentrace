import { WebSocket } from "ws"
import { v4 as uuidv4 } from "uuid"
import { clients } from "./clients.js"
import { insertEvent } from "./db.js"
import { LumenEvent, EventType } from "./type.js"

const EVENT_WEIGHTS = {
  pageview:    0.55,
  signup:      0.15,
  error:       0.10,
  transaction: 0.20,
}

const PAGES     = ["/home", "/pricing", "/docs", "/signup", "/dashboard", "/blog"]
const COUNTRIES = ["IN", "US", "GB", "DE", "JP", "BR", "CA"]

function weightedRandom(): EventType {
  const rand = Math.random()
  let cumulative = 0
  for (const [type, weight] of Object.entries(EVENT_WEIGHTS)) {
    cumulative += weight
    if (rand <= cumulative) return type as EventType
  }
  return "pageview"
}

function generatePayload(type: EventType): Record<string, unknown> {
  switch (type) {
    case "pageview":
      return {
        page:        PAGES[Math.floor(Math.random() * PAGES.length)],
        country:     COUNTRIES[Math.floor(Math.random() * COUNTRIES.length)],
        duration_ms: Math.floor(Math.random() * 8000) + 200,
      }
    case "signup":
      return {
        plan:    Math.random() > 0.7 ? "pro" : "free",
        country: COUNTRIES[Math.floor(Math.random() * COUNTRIES.length)],
      }
    case "error":
      return {
        code:     [400, 401, 403, 404, 500, 503][Math.floor(Math.random() * 6)],
        endpoint: `/api/${["users", "events", "metrics", "auth"][Math.floor(Math.random() * 4)]}`,
        message:  ["timeout", "unauthorized", "not found", "internal error"][Math.floor(Math.random() * 4)],
      }
    case "transaction":
      return {
        amount:   parseFloat((Math.random() * 500 + 9.99).toFixed(2)),
        currency: "USD",
        plan:     Math.random() > 0.5 ? "pro" : "enterprise",
      }
  }
}

function generateEvent(): LumenEvent {
  const type = weightedRandom()
  return {
    id:        uuidv4(),
    type,
    timestamp: Date.now(),
    payload:   generatePayload(type),
  }
}

async function broadcast(event: LumenEvent) {
  const message = JSON.stringify({ type: "event", payload: event })
  let delivered = 0

  try {
    await insertEvent(event.id, event.type, event.timestamp, event.payload)
  } catch (err) {
    console.error("[db] insert failed:", err)
  }

  clients.forEach((client) => {
    if (client.readyState === WebSocket.OPEN) {
      client.send(message)
      delivered++
    }
  })

  console.log(`[sim] ${event.type} → ${delivered} client(s)`)
}

export function startSimulator(minMs = 200, maxMs = 1200) {
  console.log("[sim] event simulator started")

  function scheduleNext() {
    const delay = Math.floor(Math.random() * (maxMs - minMs)) + minMs
    setTimeout(() => {
      broadcast(generateEvent()).catch((err) => {
        console.error("[sim] broadcast error:", err)
      })
      scheduleNext()
    }, delay)
  }

  scheduleNext()
}
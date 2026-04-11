import { create } from "zustand"
import type { LumenEvent, ConnectionStatus } from "../types/index.js"

const MAX_EVENTS = 100

interface EventStore {
  events: LumenEvent[]
  status: ConnectionStatus
  filterType: string | null

  retryCount: number
  setRetryCount: (count: number) => void

  addEvent: (event: LumenEvent) => void
  setStatus: (status: ConnectionStatus) => void
  setFilterType: (type: string | null) => void
  clearEvents: () => void
}

export const useEventStore = create<EventStore>((set) => ({
  events: [],
  status: "connecting",
  filterType: null,

  retryCount: 0,
  setRetryCount: (count) => set({ retryCount: count }),

  addEvent: (event) =>
    set((state) => ({
      events: [event, ...state.events].slice(0, MAX_EVENTS),
    })),

  setStatus: (status) => set({ status }),

  setFilterType: (type) => set({ filterType: type }),

  clearEvents: () => set({ events: [] }),
}))
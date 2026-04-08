import { useQuery } from "@tanstack/react-query"
import { fetchRecentEvents, fetchMetrics } from "../services/api.js"

export function useHistoricalEvents(limitMs = 60_000) {
  return useQuery({
    queryKey: ["events", limitMs],
    queryFn: () => fetchRecentEvents(limitMs),
    staleTime: 30_000,
    refetchInterval: 30_000,
  })
}

export function useHistoricalMetrics() {
  return useQuery({
    queryKey: ["metrics"],
    queryFn: fetchMetrics,
    staleTime: 10_000,
    refetchInterval: 10_000,
  })
}
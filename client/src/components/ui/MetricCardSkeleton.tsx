import { Skeleton } from "./Skeleton.js"

export function MetricCardSkeleton() {
  return (
    <div style={{
      background: "var(--bg-surface)",
      border: "0.5px solid var(--border)",
      borderRadius: "var(--radius-md)",
      padding: "16px 20px",
      display: "flex",
      flexDirection: "column",
      gap: "10px",
    }}>
      <Skeleton width="60%" height="11px" />
      <Skeleton width="40%" height="28px" />
      <Skeleton width="70%" height="11px" />
    </div>
  )
}
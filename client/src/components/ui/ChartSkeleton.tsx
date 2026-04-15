import { Skeleton } from "./Skeleton.js"

export function ChartSkeleton() {
  return (
    <div style={{
      background: "var(--bg-surface)",
      border: "0.5px solid var(--border)",
      borderRadius: "var(--radius-md)",
      padding: "20px",
    }}>
      <div style={{
        display: "flex",
        justifyContent: "space-between",
        marginBottom: "16px",
      }}>
        <Skeleton width="120px" height="11px" />
        <Skeleton width="50px"  height="11px" />
      </div>
      <Skeleton width="100%" height="200px" borderRadius="var(--radius-sm)" />
    </div>
  )
}
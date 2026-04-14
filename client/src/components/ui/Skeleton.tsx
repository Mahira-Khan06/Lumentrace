import { memo } from "react"

interface SkeletonProps {
  width?: string
  height?: string
  borderRadius?: string
}

export const Skeleton = memo(function Skeleton({
  width = "100%",
  height = "16px",
  borderRadius = "4px",
}: SkeletonProps) {
  return (
    <div style={{
      width,
      height,
      borderRadius,
      background: "var(--bg-elevated)",
      position: "relative",
      overflow: "hidden",
    }}>
      <div style={{
        position: "absolute",
        inset: 0,
        background: `linear-gradient(
          90deg,
          transparent 0%,
          rgba(255,255,255,0.04) 50%,
          transparent 100%
        )`,
        animation: "shimmer 1.5s infinite",
        backgroundSize: "200% 100%",
      }} />
    </div>
  )
})
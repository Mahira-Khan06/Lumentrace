import { memo } from "react"

interface MetricCardProps {
  label: string
  value: string | number
  sub?: string
  accent?: string
}

export const MetricCard = memo(function MetricCard({ label, value, sub, accent }: MetricCardProps) {
  return (
    <div style={{
      background: "var(--bg-surface)",
      border: "0.5px solid var(--border)",
      borderRadius: "var(--radius-md)",
      padding: "16px 20px",
      display: "flex",
      flexDirection: "column",
      gap: "6px",
    }}>
      <span style={{
        fontSize: "11px",
        fontFamily: "var(--font-sans)",
        color: "var(--text-tertiary)",
        textTransform: "uppercase",
        letterSpacing: "0.06em",
      }}>
        {label}
      </span>
      <span style={{
        fontSize: "28px",
        fontWeight: 500,
        fontFamily: "var(--font-sans)",
        color: accent ?? "var(--text-primary)",
        lineHeight: 1,
        letterSpacing: "-0.02em",
      }}>
        {value}
      </span>
      {sub && (
        <span style={{
          fontSize: "11px",
          fontFamily: "var(--font-mono)",
          color: "var(--text-tertiary)",
        }}>
          {sub}
        </span>
      )}
    </div>
  )
})
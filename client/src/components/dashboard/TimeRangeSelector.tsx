interface TimeRange {
  label: string
  ms: number
}

const RANGES: TimeRange[] = [
  { label: "5m",  ms: 5  * 60 * 1000 },
  { label: "1hr", ms: 60 * 60 * 1000 },
  { label: "24hr",ms: 24 * 60 * 60 * 1000 },
]

interface TimeRangeSelectorProps {
  selected: number
  onChange: (ms: number) => void
}

export function TimeRangeSelector({ selected, onChange }: TimeRangeSelectorProps) {
  return (
    <div style={{
      display: "flex",
      gap: "4px",
      alignItems: "center",
    }}>
      {RANGES.map((r) => (
        <button
          key={r.label}
          onClick={() => onChange(r.ms)}
          style={{
            padding: "4px 10px",
            borderRadius: "var(--radius-sm)",
            border: "0.5px solid",
            borderColor: selected === r.ms
              ? "var(--accent-blue)"
              : "var(--border)",
            background: selected === r.ms
              ? "rgba(55,138,221,0.1)"
              : "transparent",
            color: selected === r.ms
              ? "var(--accent-blue)"
              : "var(--text-tertiary)",
            fontSize: "11px",
            fontFamily: "var(--font-mono)",
            cursor: "pointer",
          }}
        >
          {r.label}
        </button>
      ))}
    </div>
  )
}
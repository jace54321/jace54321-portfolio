import { useCountUp } from "../hooks/useCountUp"
import { hexToRgba } from "../utils/helpers"
import type { Theme } from "../theme/tokens"

export function StatCard({
  s,
  index,
  inView,
  t,
}: {
  s: { numericTarget: number | null; value: string; label: string; dot: string }
  index: number
  inView: boolean
  t: Theme
}) {
  const count = useCountUp(s.numericTarget, inView)
  const displayVal =
    s.numericTarget !== null
      ? count === s.numericTarget
        ? s.value
        : `${count}${s.value.replace(/[0-9]/g, "")}`
      : s.value

  return (
    <div
      style={{
        background: t.surface,
        border: `1px solid ${t.border}`,
        borderRadius: 12,
        padding: "16px 20px",
        display: "flex",
        flexDirection: "column",
        gap: 6,
        opacity: 0,
        animation: inView
          ? `cardBounce 0.55s cubic-bezier(0.34,1.56,0.64,1) ${index * 90}ms both`
          : "none",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <div
          style={{
            width: 8,
            height: 8,
            borderRadius: "50%",
            background: s.dot,
            boxShadow: `0 0 8px ${hexToRgba(s.dot, 0.5)}`,
          }}
        />
        <span
          style={{
            fontSize: 17,
            fontWeight: 700,
            color: t.text,
            letterSpacing: "-0.01em",
            fontVariantNumeric: "tabular-nums",
          }}
        >
          {displayVal}
        </span>
      </div>
      <span style={{ fontSize: 13, color: t.muted }}>{s.label}</span>
    </div>
  )
}

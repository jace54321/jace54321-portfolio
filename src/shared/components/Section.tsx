import { useState, type ReactNode } from "react"
import { useInView } from "../hooks/useInView"
import type { Theme } from "../theme/tokens"

export function Section({
  heading,
  sectionId,
  children,
  t,
}: {
  heading: string
  sectionId: string
  children: ReactNode
  t: Theme
}) {
  const [hovered, setHovered] = useState(false)
  const [ref, inView] = useInView(0.08)
  return (
    <div
      ref={ref}
      id={sectionId}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: "grid",
        gridTemplateColumns: "160px 1fr",
        gap: 40,
        alignItems: "start",
        transform: hovered
          ? "translateY(-6px) scale(1.02)"
          : "translateY(0) scale(1)",
        transition:
          "transform 0.4s cubic-bezier(0.34,1.56,0.64,1), background 0.4s ease, box-shadow 0.4s ease",
        background: hovered
          ? t.isDark
            ? "rgba(255,255,255,0.04)"
            : "rgba(0,0,0,0.02)"
          : "transparent",
        padding: "24px",
        margin: "-24px",
        borderRadius: "20px",
        boxShadow: hovered
          ? t.isDark
            ? "0 16px 40px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.05), 0 0 0 1px rgba(255,255,255,0.03)"
            : "0 16px 40px rgba(0,0,0,0.06)"
          : "none",
        opacity: 0,
        animation: inView ? "fadeSlideUp 0.5s ease both" : "none",
      }}
    >
      <h2
        style={{
          fontSize: 20,
          fontWeight: 700,
          margin: 0,
          paddingTop: 2,
          color: hovered ? t.text : t.sectionDim,
          transition: "color 0.22s ease",
          cursor: "default",
          userSelect: "none",
        }}
      >
        {heading}
      </h2>
      <div>{children}</div>
    </div>
  )
}

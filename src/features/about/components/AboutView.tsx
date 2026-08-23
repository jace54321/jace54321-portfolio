import { useState } from "react"
import { useInView } from "../../../shared/hooks/useInView"
import { hexToRgba } from "../../../shared/utils/helpers"
import { Section } from "../../../shared/components/Section"
import { TIMELINE, PROJECTS, STACK, CERTS } from "../data/aboutData"
import type { Theme } from "../../../shared/theme/tokens"

interface AboutViewProps {
  t: Theme
  hoveredProject: string | null
  setHoveredProject: (p: string | null) => void
}

export function AboutView({
  t,
  hoveredProject,
  setHoveredProject,
}: AboutViewProps) {
  const [hoveredTimeline, setHoveredTimeline] = useState<string | null>(null)
  const [hoveredStack, setHoveredStack] = useState<string | null>(null)
  const [hoveredCard, setHoveredCard] = useState<string | null>(null)
  const [tlRef, tlInView] = useInView(0.08)

  return (
    <div
      id="about"
      style={{ display: "flex", flexDirection: "column", gap: 96 }}
    >
      {/* Timeline */}
      <Section heading="Timeline" sectionId="timeline" t={t}>
        <div ref={tlRef} style={{ position: "relative", paddingLeft: 24 }}>
          {/* Animated vertical line */}
          <div
            style={{
              position: "absolute",
              left: 0,
              top: 0,
              bottom: 0,
              width: 1,
              background: t.borderStrong,
              transformOrigin: "top center",
              animation: tlInView ? "drawLine 0.7s 0.1s ease both" : "none",
              opacity: 0,
            }}
          />

          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            {TIMELINE.map((item, i) => {
              const isHov = hoveredTimeline === item.org
              return (
                <div
                  key={item.org}
                  onMouseEnter={() => setHoveredTimeline(item.org)}
                  onMouseLeave={() => setHoveredTimeline(null)}
                  style={{
                    position: "relative",
                    borderRadius: 10,
                    padding: "14px 14px 14px 4px",
                    background: isHov ? t.timelineHover : "transparent",
                    transform: isHov ? "translateX(4px)" : "translateX(0)",
                    transition:
                      "background 0.2s ease, transform 0.3s cubic-bezier(0.34,1.56,0.64,1)",
                    cursor: "default",
                    opacity: 0,
                    animation: tlInView
                      ? `slideInLeft 0.45s cubic-bezier(0.22,1,0.36,1) ${180 + i * 110}ms both`
                      : "none",
                  }}
                >
                  {/* Timeline dot */}
                  <div
                    style={{
                      position: "absolute",
                      left: -29,
                      top: 22,
                      width: 10,
                      height: 10,
                      borderRadius: "50%",
                      background: item.dot,
                      boxShadow: isHov
                        ? `0 0 0 3px ${hexToRgba(item.dot, 0.2)}, 0 0 10px ${hexToRgba(item.dot, 0.6)}`
                        : `0 0 0 0px ${hexToRgba(item.dot, 0)}`,
                      transform: isHov ? "scale(1.25)" : "scale(1)",
                      transition:
                        "box-shadow 0.25s ease, transform 0.3s cubic-bezier(0.34,1.56,0.64,1)",
                      animation: tlInView
                        ? `dotPop 0.5s cubic-bezier(0.34,1.56,0.64,1) ${280 + i * 110}ms both`
                        : "none",
                      opacity: 0,
                    }}
                  />

                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "baseline",
                      marginBottom: 3,
                    }}
                  >
                    <span
                      style={{
                        fontSize: 16,
                        fontWeight: 700,
                        color: isHov ? item.dot : t.text,
                        transition: "color 0.22s ease",
                      }}
                    >
                      {item.org}
                    </span>
                    <span style={{ fontSize: 13, color: t.muted }}>
                      {item.year}
                    </span>
                  </div>
                  <p
                    style={{
                      fontSize: 14,
                      color: t.muted,
                      fontStyle: "italic",
                      margin: "0 0 4px",
                    }}
                  >
                    {item.role}
                  </p>
                  <p style={{ fontSize: 14, color: t.muted, margin: 0 }}>
                    — {item.note}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </Section>

      {/* Projects */}
      <Section heading="Projects" sectionId="projects" t={t}>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {PROJECTS.map((p, i) => {
            const isHov = hoveredProject === p.name
            return (
              <div
                key={p.name}
                onMouseEnter={() => setHoveredProject(p.name)}
                onMouseLeave={() => setHoveredProject(null)}
                style={{
                  position: "relative",
                  background: isHov ? t.surfaceHover : t.surface,
                  border: `1px solid ${
                    isHov ? hexToRgba(p.accent, 0.3) : t.border
                  }`,
                  borderRadius: 12,
                  padding: 20,
                  display: "flex",
                  flexDirection: "column",
                  gap: 10,
                  transform: isHov ? "translateY(-5px)" : "translateY(0)",
                  boxShadow: isHov
                    ? `${t.cardShadow}, 0 0 0 1px ${hexToRgba(p.accent, 0.08)}, 0 0 24px ${hexToRgba(p.accent, 0.06)}`
                    : "none",
                  transition:
                    "background 0.22s, border-color 0.22s, transform 0.35s cubic-bezier(0.34,1.56,0.64,1), box-shadow 0.35s ease",
                  cursor: "default",
                  overflow: "visible",
                  opacity: 0,
                  animation: `fadeSlideUp 0.45s ease ${i * 80}ms both`,
                }}
              >
                <p
                  style={{
                    fontSize: 16,
                    fontWeight: 700,
                    margin: 0,
                    color: t.text,
                  }}
                >
                  {p.name}
                </p>
                <p
                  style={{
                    fontSize: 14,
                    color: t.muted,
                    margin: 0,
                    lineHeight: 1.65,
                  }}
                >
                  {p.desc}
                </p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                  {p.tags.map((tag) => (
                    <span
                      key={tag.label}
                      className="hover:-translate-y-1 hover:scale-105 transition-all duration-300 cursor-default"
                      style={{
                        borderRadius: 9999,
                        background: tag.color,
                        color: "#fff",
                        fontSize: 12,
                        fontWeight: 600,
                        padding: "4px 12px",
                        whiteSpace: "nowrap",
                        boxShadow: `0 4px 12px ${hexToRgba(tag.color, 0.3)}`,
                      }}
                    >
                      {tag.label}
                    </span>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </Section>

      {/* Stack */}
      <Section heading="Stack" sectionId="stack" t={t}>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          {STACK.map((tech) => {
            const isHov = hoveredStack === tech.label
            return (
              <span
                key={tech.label}
                className="hover:-translate-y-1 hover:scale-105 transition-all duration-300 cursor-default"
                style={{
                  borderRadius: 9999,
                  background: tech.color,
                  color: "#fff",
                  fontSize: 12,
                  fontWeight: 600,
                  padding: "4px 12px",
                  display: "inline-block",
                  boxShadow: `0 4px 12px ${hexToRgba(tech.color, 0.3)}`,
                }}
              >
                {tech.label}
              </span>
            )
          })}
        </div>
      </Section>

      {/* Certifications */}
      <Section heading="Certifications" sectionId="certs" t={t}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 16,
          }}
        >
          {CERTS.map((c, i) => {
            const isHov = hoveredCard === c.title
            return (
              <div
                key={c.title}
                onMouseEnter={() => setHoveredCard(c.title)}
                onMouseLeave={() => setHoveredCard(null)}
                style={{
                  background: isHov ? t.surfaceHover : t.surface,
                  border: isHov
                    ? `1px solid ${hexToRgba(c.color, 0.38)}`
                    : `1px solid ${t.border}`,
                  borderRadius: 12,
                  padding: 24,
                  transform: isHov ? "translateY(-5px)" : "translateY(0)",
                  boxShadow: isHov
                    ? `${t.cardShadow}, 0 0 0 1px ${hexToRgba(c.color, 0.06)}`
                    : "none",
                  transition:
                    "background 0.22s, border-color 0.22s, transform 0.35s cubic-bezier(0.34,1.56,0.64,1), box-shadow 0.35s",
                  cursor: "default",
                  opacity: 0,
                  animation: `cardBounce 0.5s ease ${i * 75}ms both`,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  textAlign: "center",
                }}
              >
                <p
                  style={{
                    fontSize: 16,
                    fontWeight: 700,
                    margin: "0 0 8px",
                    color: t.text,
                  }}
                >
                  {c.title}
                </p>
                <p
                  style={{
                    fontSize: 14,
                    fontWeight: 500,
                    color: isHov ? c.color : t.isDark ? "#9E9E9E" : t.muted,
                    margin: 0,
                    transition: "color 0.22s",
                  }}
                >
                  {c.issuer}
                </p>
              </div>
            )
          })}
        </div>
      </Section>
    </div>
  )
}

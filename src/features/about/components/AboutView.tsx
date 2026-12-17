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
  const [stackExpanded, setStackExpanded] = useState(false)
  const [hoveredCard, setHoveredCard] = useState<string | null>(null)
  const [certificationsExpanded, setCertificationsExpanded] = useState(false)
  const [tlRef, tlInView] = useInView(0.08)
  const orderedCertifications = [
    ...CERTS.filter(
      (certification) => "featured" in certification && certification.featured,
    ),
    ...CERTS.filter(
      (certification) =>
        !("featured" in certification && certification.featured),
    ),
  ]
  const visibleCertifications = certificationsExpanded
    ? orderedCertifications
    : orderedCertifications.filter(
        (certification) =>
          "featured" in certification && certification.featured,
      )
  const stackGroups = [...new Set(STACK.map((tech) => tech.category))].map(
    (category) => ({
      category,
      technologies: STACK.filter((tech) => tech.category === category),
    }),
  )
  const renderStackChip = (tech: typeof STACK[number]) => (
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

  return (
    <div
      id="about"
      style={{ display: "flex", flexDirection: "column", gap: 96 }}
    >
      {/* Timeline */}
      <Section heading="Timeline" sectionId="timeline" t={t}>
        <div ref={tlRef} className="relative pl-6 md:pl-8">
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
                      flexWrap: "wrap",
                      justifyContent: "space-between",
                      alignItems: "baseline",
                      gap: "4px 12px",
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
                    <span
                      style={{
                        fontSize: 13,
                        color: t.muted,
                        marginLeft: "auto",
                        textAlign: "right",
                      }}
                    >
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
        <div className="flex flex-col gap-4">
          {PROJECTS.map((p, i) => {
            const isHov = hoveredProject === p.name
            return (
              <div
                key={p.name}
                onClick={p.url ? () => window.open(p.url, "_blank") : undefined}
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
        <div className="flex flex-col gap-4">
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => setStackExpanded((expanded) => !expanded)}
              aria-expanded={stackExpanded}
              aria-controls="stack-content"
              style={{
                borderRadius: 9999,
                border: `1px solid ${t.border}`,
                background: t.surface,
                color: t.text,
                fontSize: 12,
                fontWeight: 700,
                padding: "7px 12px",
                cursor: "pointer",
                transition:
                  "background 0.22s ease, border-color 0.22s ease, transform 0.22s ease",
              }}
            >
              {stackExpanded ? "Show less" : "View all"}
            </button>
          </div>
          {stackExpanded ? (
            <div id="stack-content" className="flex flex-col gap-5">
              {stackGroups.map(({ category, technologies }) => (
                <div key={category}>
                  <h3
                    style={{
                      fontSize: 13,
                      fontWeight: 700,
                      color: t.muted,
                      margin: "0 0 10px",
                    }}
                  >
                    {category}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {technologies.map(renderStackChip)}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div
              id="stack-content"
              style={{ display: "flex", flexWrap: "wrap", gap: 8 }}
            >
              {STACK.map(renderStackChip)}
            </div>
          )}
        </div>
      </Section>

      {/* Certifications */}
      <Section heading="Certifications" sectionId="certs" t={t}>
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between gap-3">
            <p
              style={{
                fontSize: 12,
                color: t.muted,
                margin: 0,
              }}
            >
              Click a badge to verify the credential on Credly
            </p>
            <button
              type="button"
              onClick={() => setCertificationsExpanded((expanded) => !expanded)}
              aria-expanded={certificationsExpanded}
              aria-controls="certification-grid"
              style={{
                flexShrink: 0,
                borderRadius: 9999,
                border: `1px solid ${t.border}`,
                background: t.surface,
                color: t.text,
                fontSize: 12,
                fontWeight: 700,
                padding: "7px 12px",
                cursor: "pointer",
                transition:
                  "background 0.22s ease, border-color 0.22s ease, transform 0.22s ease",
              }}
            >
              {certificationsExpanded ? "Show less" : "View all"}
            </button>
          </div>
          <div
            id="certification-grid"
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4"
          >
            {visibleCertifications.map((c, i) => {
              const isHov = hoveredCard === c.title
              const isFeatured = "featured" in c && c.featured === true
              const badgeImageSize = c.issuer === "IBM SkillsBuild" ? 88 : 112
              return (
                <a
                  key={c.title}
                  href={"url" in c ? c.url : undefined}
                  target={"url" in c ? "_blank" : undefined}
                  rel={"url" in c ? "noopener noreferrer" : undefined}
                  onMouseEnter={() => setHoveredCard(c.title)}
                  onMouseLeave={() => setHoveredCard(null)}
                  style={{
                    background: isHov ? t.surfaceHover : t.surface,
                    border: isHov
                      ? `1px solid ${hexToRgba(c.color, 0.38)}`
                      : `1px solid ${
                          isFeatured ? hexToRgba(c.color, 0.24) : t.border
                        }`,
                    borderRadius: 12,
                    padding: 24,
                    position: "relative",
                    transform: isHov ? "translateY(-5px)" : "translateY(0)",
                    boxShadow: isHov
                      ? `${t.cardShadow}, 0 0 0 1px ${hexToRgba(c.color, 0.06)}`
                      : isFeatured
                        ? `0 0 0 1px ${hexToRgba(c.color, 0.08)}, ${t.cardShadow}`
                        : "none",
                    transition:
                      "background 0.22s, border-color 0.22s, transform 0.35s cubic-bezier(0.34,1.56,0.64,1), box-shadow 0.35s",
                    cursor: "url" in c ? "pointer" : "default",
                    opacity: 0,
                    animation: `cardBounce 0.5s ease ${i * 75}ms both`,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "flex-start",
                    textAlign: "center",
                    textDecoration: "none",
                  }}
                >
                  <div
                    style={{
                      width: 112,
                      height: 112,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                      marginBottom: 16,
                    }}
                  >
                    {"image" in c && (
                      <img
                        src={c.image}
                        alt={`${c.title} badge`}
                        style={{
                          width: badgeImageSize,
                          height: badgeImageSize,
                          objectFit: "contain",
                          filter: isHov
                            ? "drop-shadow(0 8px 16px rgba(255, 153, 0, 0.24))"
                            : "none",
                          transform: isHov ? "scale(1.04)" : "scale(1)",
                          transition:
                            "filter 0.22s ease, transform 0.35s cubic-bezier(0.34,1.56,0.64,1)",
                        }}
                      />
                    )}
                  </div>
                  <p
                    style={{
                      width: "100%",
                      height: 72,
                      fontSize: 16,
                      fontWeight: 700,
                      lineHeight: 1.5,
                      margin: "0 0 8px",
                      color: t.text,
                    }}
                  >
                    {c.title}
                  </p>
                  <p
                    style={{
                      width: "100%",
                      height: 72,
                      fontSize: 14,
                      fontWeight: 500,
                      lineHeight: 1.5,
                      color: isHov ? c.color : t.isDark ? "#9E9E9E" : t.muted,
                      margin: 0,
                      transition: "color 0.22s",
                    }}
                  >
                    {c.issuer}
                  </p>
                </a>
              )
            })}
          </div>
        </div>
      </Section>
    </div>
  )
}

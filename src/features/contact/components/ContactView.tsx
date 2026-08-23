import { useState } from "react"
import type { Theme } from "../../../shared/theme/tokens"

export function ContactView({ t }: { t: Theme }) {
  const [hoveredContact, setHoveredContact] = useState<string | null>(null)

  return (
    <div
      id="contact"
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        minHeight: "calc(100vh - 140px)",
      }}
    >
      <h1
        style={{
          fontSize: "clamp(48px, 8vw, 84px)",
          fontWeight: 800,
          color: t.text,
          lineHeight: 1.05,
          letterSpacing: "-0.03em",
          margin: "0 0 16px 0",
          animation: "fadeSlideUp 0.6s ease both",
        }}
      >
        Let's build something
        <br />
        together
      </h1>
      <p
        style={{
          fontSize: "18px",
          color: t.muted,
          lineHeight: 1.6,
          maxWidth: "600px",
          margin: "0 0 32px 0",
          animation: "fadeSlideUp 0.6s 0.1s ease both",
        }}
      >
        Open to internships, freelance work, and open-source collabs. Whether
        you have a project in mind, need a full-stack developer, or just want to
        finish our debate on tabs vs. spaces — reach out.
      </p>

      <div
        style={{
          animation: "fadeSlideUp 0.6s 0.2s ease both",
          marginBottom: "48px",
          width: "fit-content",
        }}
      >
        <a
          href="mailto:josephcris.arpon33@gmail.com"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "12px",
            background: t.text,
            color: t.bg,
            padding: "16px 32px",
            borderRadius: 8,
            textDecoration: "none",
            fontWeight: 600,
            fontSize: "16px",
            transition: "transform 0.2s, opacity 0.2s",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "scale(1.05)"
            e.currentTarget.style.opacity = "0.9"
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "scale(1)"
            e.currentTarget.style.opacity = "1"
          }}
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
            <polyline points="22,6 12,13 2,6"></polyline>
          </svg>
          josephcris.arpon33@gmail.com
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M7 17L17 7M17 17V7H7" />
          </svg>
        </a>
      </div>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "16px",
          marginBottom: "40px",
          animation: "fadeSlideUp 0.6s 0.3s ease both",
        }}
      >
        {(() => {
          const isHov = hoveredContact === "github"
          return (
            <a
              href="https://github.com/Jace54321"
              target="_blank"
              rel="noreferrer"
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: "12px",
                width: "120px",
                height: "120px",
                borderRadius: "16px",
                background: isHov ? t.surfaceHover : "transparent",
                border: `1px solid ${isHov ? t.borderStrong : "transparent"}`,
                boxShadow: isHov ? t.cardShadow : "none",
                transform: isHov ? "translateY(-4px)" : "translateY(0)",
                transition: "all 0.3s cubic-bezier(0.25, 1, 0.5, 1)",
                textDecoration: "none",
                color: t.text,
              }}
              onMouseEnter={() => setHoveredContact("github")}
              onMouseLeave={() => setHoveredContact(null)}
            >
              <svg width="56" height="56" viewBox="0 0 24 24" fill={t.text}>
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
              </svg>
              <span style={{ fontSize: "13px", fontWeight: 700 }}>GitHub</span>
            </a>
          )
        })()}

        {(() => {
          const isHov = hoveredContact === "linkedin"
          return (
            <a
              href="https://www.linkedin.com/in/joseph-cris-arpon-4b73793a8"
              target="_blank"
              rel="noreferrer"
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: "12px",
                width: "120px",
                height: "120px",
                borderRadius: "16px",
                background: isHov ? t.surfaceHover : "transparent",
                border: `1px solid ${isHov ? t.borderStrong : "transparent"}`,
                boxShadow: isHov ? t.cardShadow : "none",
                transform: isHov ? "translateY(-4px)" : "translateY(0)",
                transition: "all 0.3s cubic-bezier(0.25, 1, 0.5, 1)",
                textDecoration: "none",
                color: t.text,
              }}
              onMouseEnter={() => setHoveredContact("linkedin")}
              onMouseLeave={() => setHoveredContact(null)}
            >
              <svg width="56" height="56" viewBox="0 0 24 24" fill="#1877F2">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
              </svg>
              <span style={{ fontSize: "13px", fontWeight: 700 }}>
                LinkedIn
              </span>
            </a>
          )
        })()}
      </div>

      <div
        style={{
          fontSize: "14px",
          color: t.isDark ? "#A3A3A3" : t.sectionDim,
          fontFamily: "monospace",
          animation: "fadeSlideUp 0.6s 0.4s ease both",
        }}
      >
        Cebu City, Philippines
      </div>
    </div>
  )
}

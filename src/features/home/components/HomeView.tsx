import { useState } from "react"
import portraitSrc from "@/imports/portrait.png"
import { useTypingEffect } from "../../../shared/hooks/useTypingEffect"
import { useInView } from "../../../shared/hooks/useInView"
import { navigate } from "../../../shared/utils/helpers"
import { StatCard } from "../../../shared/components/StatCard"
import { STATS } from "../data/homeData"
import type { Theme } from "../../../shared/theme/tokens"

export function HomeView({ t }: { t: Theme }) {
  const [portraitHovered, setPortraitHovered] = useState(false)
  const greetingText = useTypingEffect("hello, Jos here", 85, 300)
  const [statsRef, statsInView] = useInView(0.2)

  return (
    <div
      id="home"
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        minHeight: "calc(100vh - 140px)",
        gap: 32,
      }}
    >
      <div
        id="about"
        style={{
          display: "grid",
          gridTemplateColumns: "256px 1fr",
          gap: 32,
          alignItems: "center",
          animation: "fadeSlideUp 0.6s ease both",
        }}
      >
        <div style={{ display: "flex", justifyContent: "center" }}>
          <img
            src={portraitSrc}
            alt="Joseph Cris Arpon"
            onMouseEnter={() => setPortraitHovered(true)}
            onMouseLeave={() => setPortraitHovered(false)}
            style={{
              width: 256,
              height: 256,
              objectFit: "cover",
              borderRadius: 12,
              border: `1px solid ${t.borderStrong}`,
              boxShadow: t.portraitShadow,
              transform: portraitHovered
                ? "rotate(0deg) translateY(0px) scale(1.05)"
                : "rotate(-6deg) translateY(6px)",
              transition:
                "transform 0.4s cubic-bezier(0.34,1.56,0.64,1), box-shadow 0.3s ease",
              cursor: "default",
            }}
          />
        </div>
        <div
          style={{ animation: "fadeSlideUp 0.6s 0.1s ease both", opacity: 0 }}
        >
          <h1
            style={{
              fontSize: 42,
              fontWeight: 800,
              letterSpacing: "-0.02em",
              margin: "0 0 24px",
              color: t.text,
              display: "flex",
              alignItems: "center",
              minHeight: 50, // prevent layout shift while typing
            }}
          >
            <span>{greetingText}</span>
            <span
              style={{
                animation: "blink 1s step-end infinite",
                color: t.text,
                fontWeight: 400,
              }}
            >
              |
            </span>
          </h1>
          <p
            style={{ fontSize: 18, color: t.muted, lineHeight: 1.7, margin: 0 }}
          >
            I&apos;m an Information Technology student building full-stack web
            apps, lately with AI baked into them.
          </p>

          <div
            style={{
              marginTop: 28,
              display: "flex",
              flexDirection: "column",
              gap: 16,
            }}
          >
            <p
              style={{
                fontSize: 16,
                color: t.muted,
                fontWeight: 500,
                margin: 0,
              }}
            >
              Let&apos;s build something. I&apos;m always down to talk tech,
              explore new opportunities, or debate whether tabs or spaces are
              the ultimate truth.
            </p>
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <button
                onClick={() => {
                  navigate("/contact")
                }}
                style={{
                  background: t.text,
                  color: t.bg,
                  border: "1px solid transparent",
                  outline: "none",
                  padding: "10px 20px",
                  borderRadius: 8,
                  fontSize: 15,
                  fontWeight: 600,
                  cursor: "pointer",
                  transition: "transform 0.2s",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.transform = "scale(1.05)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.transform = "scale(1)")
                }
              >
                Get in touch
              </button>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 16,
                  marginTop: "2px",
                }}
              >
                <a
                  href="https://github.com/Jace54321"
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    color: t.text,
                    transition: "opacity 0.2s, transform 0.2s",
                    display: "flex",
                    alignItems: "center",
                    opacity: 1,
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.opacity = "0.8"
                    e.currentTarget.style.transform = "translateY(-2px)"
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.opacity = "1"
                    e.currentTarget.style.transform = "translateY(0)"
                  }}
                >
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                  </svg>
                </a>
                <a
                  href="https://www.linkedin.com/in/joseph-cris-arpon-4b73793a8"
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    color: t.text,
                    transition: "opacity 0.2s, transform 0.2s",
                    display: "flex",
                    alignItems: "center",
                    opacity: 1,
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.opacity = "0.8"
                    e.currentTarget.style.transform = "translateY(-2px)"
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.opacity = "1"
                    e.currentTarget.style.transform = "translateY(0)"
                  }}
                >
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stat cards */}
      <div
        ref={statsRef}
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3,1fr)",
          gap: 12,
        }}
      >
        {STATS.map((s, i) => (
          <StatCard key={s.label} s={s} index={i} inView={statsInView} t={t} />
        ))}
      </div>
    </div>
  )
}

import { useState, useEffect } from "react"
import { DARK, LIGHT } from "./shared/theme/tokens"
import { Header } from "./shared/components/Header"
import { FloatingBrowserMockup } from "./shared/components/FloatingBrowserMockup"
import { HomeView } from "./features/home/components/HomeView"
import { AboutView } from "./features/about/components/AboutView"
import { ContactView } from "./features/contact/components/ContactView"
import { PROJECTS } from "./features/about/data/aboutData"
import { usePathRouter } from "./shared/hooks/usePathRouter"

const NAV_LINKS = [
  { label: "Home", id: "home" },
  { label: "About Me", id: "about" },
  { label: "Contact", id: "contact" },
]

export default function App() {
  const [isDark, setIsDark] = useState(true)
  const t = isDark ? DARK : LIGHT

  const [hoveredProject, setHoveredProject] = useState<string | null>(null)

  const path = usePathRouter()
  const currentId = path === "/" || path === "" ? "home" : path.replace("/", "")
  const activeNav =
    NAV_LINKS.find((link) => link.id === currentId)?.label || "Home"

  // Mouse position tracking for floating window
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  useEffect(() => {
    const updateMouse = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener("mousemove", updateMouse)
    return () => window.removeEventListener("mousemove", updateMouse)
  }, [])

  return (
    <div
      className="theme-fade"
      key={isDark ? "dark" : "light"}
      style={{
        background: t.bg,
        minHeight: "100vh",
        color: t.text,
        transition: "background 0.35s ease, color 0.35s ease",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <Header
        t={t}
        isDark={isDark}
        setIsDark={setIsDark}
        activeNav={activeNav}
        navLinks={NAV_LINKS}
      />

      <main
        style={{
          flex: 1,
          maxWidth: 896,
          margin: "0 auto",
          width: "100%",
          padding: currentId === "about" ? "64px 24px 128px" : "24px 24px",
          display: "flex",
          flexDirection: "column",
          gap: 96,
        }}
      >
        {currentId === "home" && <HomeView t={t} />}
        {currentId === "about" && (
          <AboutView
            t={t}
            hoveredProject={hoveredProject}
            setHoveredProject={setHoveredProject}
          />
        )}
        {currentId === "contact" && <ContactView t={t} />}
      </main>

      {/* Floating Browser Mockup for Projects */}
      <FloatingBrowserMockup
        accent={
          hoveredProject
            ? PROJECTS.find((p) => p.name === hoveredProject)?.accent || null
            : null
        }
        visible={
          !!hoveredProject && PROJECTS.some((p) => p.name === hoveredProject)
        }
        mousePos={mousePos}
      />
    </div>
  )
}

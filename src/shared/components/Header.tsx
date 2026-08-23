import { navigate } from "../utils/helpers"
import type { Theme } from "../theme/tokens"

interface NavLink {
  label: string
  id: string
}

interface HeaderProps {
  t: Theme
  isDark: boolean
  setIsDark: (dark: boolean) => void
  activeNav: string
  navLinks: NavLink[]
}

export function Header({
  t,
  isDark,
  setIsDark,
  activeNav,
  navLinks,
}: HeaderProps) {
  const handleNavClick = (label: string, id: string) => {
    navigate(id === "home" ? "/" : `/${id}`)
  }

  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 50,
        width: "100%",
        background: t.headerBg,
        backdropFilter: "blur(14px)",
        WebkitBackdropFilter: "blur(14px)",
      }}
    >
      <div
        style={{
          maxWidth: 896,
          margin: "0 auto",
          padding: "12px 24px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 12,
        }}
      >
        {/* Left: Name / Home Link */}
        <div style={{ flex: 1, display: "flex", justifyContent: "flex-start" }}>
          <button
            onClick={() => handleNavClick("Home", "home")}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: 0,
              fontSize: 16,
              fontWeight: 700,
              color: t.text,
              fontFamily: "inherit",
              letterSpacing: "-0.02em",
              transition: "opacity 0.2s",
              opacity: activeNav === "Home" ? 1 : 0.7,
            }}
            onMouseEnter={(e) => (e.currentTarget.style.opacity = "1")}
            onMouseLeave={(e) =>
              (e.currentTarget.style.opacity =
                activeNav === "Home" ? "1" : "0.7")
            }
          >
            J.C
          </button>
        </div>

        {/* Center: Nav Links */}
        <nav
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 4,
          }}
        >
          {navLinks.map(({ label, id }) => {
            const isActive = activeNav === label
            return (
              <button
                key={label}
                onClick={() => handleNavClick(label, id)}
                style={{
                  fontSize: 14,
                  fontWeight: 500,
                  color: isActive ? t.text : t.muted,
                  background: isActive ? t.navActiveBg : "transparent",
                  border: "none",
                  padding: "6px 14px",
                  borderRadius: 8,
                  cursor: "pointer",
                  transition: "color 0.18s, background 0.18s",
                  fontFamily: "inherit",
                }}
              >
                {label}
              </button>
            )
          })}
        </nav>

        {/* Right: Theme Toggle */}
        <div style={{ flex: 1, display: "flex", justifyContent: "flex-end" }}>
          <button
            onClick={() => setIsDark(!isDark)}
            title={isDark ? "Switch to light mode" : "Switch to dark mode"}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              color: t.text,
              fontSize: 18,
              lineHeight: 1,
              padding: 6,
              borderRadius: "50%",
              transition:
                "color 0.2s, transform 0.4s cubic-bezier(0.34,1.56,0.64,1), background 0.2s",
              transform: isDark ? "rotate(180deg)" : "rotate(0deg)",
              flexShrink: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.background = t.navActiveBg)
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.background = "transparent")
            }
          >
            {isDark ? (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2" />
                <path d="M12 20v2" />
                <path d="m4.93 4.93 1.41 1.41" />
                <path d="m17.66 17.66 1.41 1.41" />
                <path d="M2 12h2" />
                <path d="M20 12h2" />
                <path d="m6.34 17.66-1.41 1.41" />
                <path d="m19.07 4.93-1.41 1.41" />
              </svg>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            )}
          </button>
        </div>
      </div>
    </header>
  )
}

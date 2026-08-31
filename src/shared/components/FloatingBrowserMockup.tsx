import { hexToRgba } from "../utils/helpers"

export function FloatingBrowserMockup({
  accent,
  visible,
  mousePos,
}: {
  accent: string | null
  visible: boolean
  mousePos: { x: number; y: number }
}) {
  if (!accent) accent = "#5B6CF9"
  return (
    <div
      className="hidden md:block"
      style={{
        position: "fixed",
        left: mousePos.x,
        top: mousePos.y,
        width: 280,
        borderRadius: 12,
        overflow: "hidden",
        border: `1px solid ${hexToRgba(accent, 0.45)}`,
        background: "#070707",
        boxShadow: `0 32px 64px rgba(0,0,0,0.85), 0 0 0 1px ${hexToRgba(accent, 0.15)}, 0 0 50px ${hexToRgba(accent, 0.1)}`,
        opacity: visible ? 1 : 0,
        transform: visible
          ? "translate(24px, 24px) scale(1) rotate(-1deg)"
          : "translate(20px, 40px) scale(0.9) rotate(-3deg)",
        transition:
          "opacity 0.28s cubic-bezier(0.4,0,0.2,1), transform 0.28s cubic-bezier(0.34,1.56,0.64,1), left 0.1s ease-out, top 0.1s ease-out",
        pointerEvents: "none",
        zIndex: 9999,
      }}
    >
      <div
        style={{
          background: "#0E0E0E",
          padding: "8px 12px",
          display: "flex",
          alignItems: "center",
          gap: 8,
          borderBottom: `1px solid ${hexToRgba(accent, 0.12)}`,
        }}
      >
        <div style={{ display: "flex", gap: 5 }}>
          {["#EF4444", "#F59E0B", "#22C55E"].map((c) => (
            <div
              key={c}
              style={{
                width: 8,
                height: 8,
                borderRadius: "50%",
                background: c,
                opacity: 0.8,
              }}
            />
          ))}
        </div>
        <div
          style={{
            flex: 1,
            height: 12,
            borderRadius: 4,
            background: "#1C1C1C",
            border: "1px solid #2A2A2A",
          }}
        />
      </div>
      <div
        style={{
          padding: 12,
          display: "flex",
          flexDirection: "column",
          gap: 10,
        }}
      >
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <div
            style={{
              width: 24,
              height: 24,
              borderRadius: 6,
              background: hexToRgba(accent, 0.22),
              border: `1px solid ${hexToRgba(accent, 0.32)}`,
            }}
          />
          <div
            style={{
              flex: 1,
              height: 8,
              borderRadius: 4,
              background: "#1C1C1C",
            }}
          />
          <div
            style={{
              width: 32,
              height: 8,
              borderRadius: 4,
              background: hexToRgba(accent, 0.35),
            }}
          />
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3,1fr)",
            gap: 6,
          }}
        >
          {[accent, "#F2B733", "#1FBF8A"].map((c, i) => (
            <div
              key={i}
              style={{
                background: hexToRgba(c, 0.1),
                border: `1px solid ${hexToRgba(c, 0.2)}`,
                borderRadius: 6,
                padding: "6px 8px",
              }}
            >
              <div
                style={{
                  width: "70%",
                  height: 6,
                  borderRadius: 3,
                  background: hexToRgba(c, 0.55),
                  marginBottom: 4,
                }}
              />
              <div
                style={{
                  width: "50%",
                  height: 5,
                  borderRadius: 3,
                  background: "#252525",
                }}
              />
            </div>
          ))}
        </div>
        <div
          style={{
            background: "#0A0A0A",
            border: "1px solid #181818",
            borderRadius: 6,
            padding: "8px 8px 6px",
            display: "flex",
            alignItems: "flex-end",
            gap: 4,
            height: 60,
          }}
        >
          {[0.38, 0.65, 0.48, 0.9, 0.58, 0.82, 1, 0.72].map((h, i) => (
            <div
              key={i}
              style={{
                flex: 1,
                height: `${h * 100}%`,
                borderRadius: 3,
                background: i === 6 ? accent : hexToRgba(accent, 0.22),
                transition: "height 0.4s ease",
              }}
            />
          ))}
        </div>
        {[1, 2].map((i) => (
          <div
            key={i}
            style={{ display: "flex", gap: 6, alignItems: "center" }}
          >
            <div
              style={{
                width: 8,
                height: 8,
                borderRadius: "50%",
                background: hexToRgba(accent, 0.65),
                flexShrink: 0,
              }}
            />
            <div
              style={{
                flex: 1,
                height: 6,
                borderRadius: 3,
                background: "#1C1C1C",
              }}
            />
            <div
              style={{
                width: 24,
                height: 6,
                borderRadius: 3,
                background: "#252525",
              }}
            />
          </div>
        ))}
      </div>
    </div>
  )
}

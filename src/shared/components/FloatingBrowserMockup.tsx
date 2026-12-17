import { hexToRgba } from "../utils/helpers"

interface ProjectPreview {
  name: string
  url: string
  previewUrl?: string
  desc: string
  accent: string
}

interface FloatingBrowserMockupProps {
  project: ProjectPreview | null
  mousePos: { x: number; y: number }
}

export function FloatingBrowserMockup({
  project,
  mousePos,
}: FloatingBrowserMockupProps) {
  const accent = project?.accent ?? "#5B6CF9"
  const visible = project !== null

  return (
    <div
      className="hidden md:block"
      style={{
        position: "fixed",
        left: mousePos.x,
        top: mousePos.y,
        width: 300,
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
            height: 16,
            borderRadius: 4,
            background: "#1C1C1C",
            border: "1px solid #2A2A2A",
            color: "#9E9E9E",
            fontSize: 9,
            lineHeight: "14px",
            padding: "0 6px",
            overflow: "hidden",
            whiteSpace: "nowrap",
            textOverflow: "ellipsis",
          }}
        >
          {project?.previewUrl ?? project?.url ?? "Select a project"}
        </div>
      </div>
      {project?.previewUrl ? (
        <div
          style={{
            height: 190,
            overflow: "hidden",
            position: "relative",
          }}
        >
          <iframe
            key={project.previewUrl}
            src={project.previewUrl}
            title={`${project.name} live website preview`}
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            sandbox="allow-scripts allow-same-origin allow-forms"
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: 1024,
              height: 650,
              border: 0,
              background: "#fff",
              transform: "scale(0.293)",
              transformOrigin: "top left",
            }}
          />
        </div>
      ) : project ? (
        <div
          style={{
            minHeight: 190,
            padding: 18,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            gap: 12,
            background: "#0A0A0A",
          }}
        >
          <div>
            <div
              style={{
                color: accent,
                fontSize: 10,
                fontWeight: 700,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                marginBottom: 10,
              }}
            >
              GitHub repository
            </div>
            <div style={{ color: "#FAFAFA", fontSize: 16, fontWeight: 700 }}>
              {project.name}
            </div>
            <p
              style={{
                color: "#9E9E9E",
                fontSize: 11,
                lineHeight: 1.6,
                margin: "8px 0 0",
              }}
            >
              {project.desc}
            </p>
          </div>
          <div
            style={{
              color: "#B8B8B8",
              fontSize: 10,
              borderTop: "1px solid #222",
              paddingTop: 10,
            }}
          >
            Live site unavailable · Open the project card for source
          </div>
        </div>
      ) : (
        <div style={{ height: 190, background: "#0A0A0A" }} />
      )}
    </div>
  )
}

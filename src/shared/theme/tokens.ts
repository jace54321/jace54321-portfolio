export const DARK = {
  bg: "#050505",
  surface: "#0C0C0C",
  surfaceHover: "#111111",
  text: "#FAFAFA",
  muted: "#9E9E9E",
  border: "rgba(40,40,40,0.6)",
  borderStrong: "#282828",
  navActiveBg: "#1A1A1A",
  chip: "#161616",
  headerBg: "rgba(5,5,5,0.82)",
  sectionDim: "#555555",
  timelineHover: "rgba(255,255,255,0.03)",
  portraitShadow: "0 32px 64px rgba(0,0,0,0.65)",
  cardShadow: "0 16px 40px rgba(0,0,0,0.55)",
  isDark: true,
}

export const LIGHT = {
  bg: "#F4F4F5",
  surface: "#FFFFFF",
  surfaceHover: "#F9F9FA",
  text: "#0F0F0F",
  muted: "#52525B",
  border: "rgba(0,0,0,0.08)",
  borderStrong: "rgba(0,0,0,0.12)",
  navActiveBg: "#E0E0E0",
  chip: "#ECECEE",
  headerBg: "rgba(244,244,245,0.88)",
  sectionDim: "#C0C0C4",
  timelineHover: "rgba(0,0,0,0.025)",
  portraitShadow: "0 32px 64px rgba(0,0,0,0.06)",
  cardShadow: "0 16px 48px rgba(0,0,0,0.05)",
  isDark: false,
}

export type Theme = typeof DARK

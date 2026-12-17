export const theme = {
  colors: {
    bg: "#ffffff",
    bgAlt: "#f2f6fc",
    bgElevated: "#ffffff",
    primary: "#164eff",
    primaryHover: "#0736c7",
    primaryGlow: "rgba(22, 78, 255, 0.14)",
    text: "#0a1730",
    textMuted: "#47556a",
    border: "#d5deea",
  },
  fonts: {
    sans: '"Schibsted Grotesk", Arial, Helvetica, sans-serif',
  },
  radius: {
    sm: "6px",
    md: "8px",
    lg: "8px",
    full: "6px",
  },
  shadows: {
    glow: "none",
    card: "none",
  },
  breakpoints: {
    md: "800px",
    lg: "940px",
  },
  maxWidth: "1250px",
} as const;

export type Theme = typeof theme;

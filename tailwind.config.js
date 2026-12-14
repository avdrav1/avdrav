/** Tailwind theme mapped to the redesign tokens (src/tokens.css). One theme, no dark mode. */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    colors: {
      transparent: "transparent",
      current: "currentColor",
      white: "#FFFFFF",
      paper: "var(--paper)",
      ink: "var(--ink)",
      "ink-soft": "var(--ink-soft)",
      blue: "var(--blue)",
      red: "var(--red)",
      "rule-soft": "var(--rule-soft)",
    },
    fontFamily: {
      display: ["Instrument Serif", "Georgia", "serif"],
      mono: ["IBM Plex Mono", "ui-monospace", "Menlo", "monospace"],
    },
    borderRadius: { none: "0", full: "50%" },
    boxShadow: { none: "none" },
    extend: {
      maxWidth: { page: "1240px" },
    },
  },
  plugins: [],
};

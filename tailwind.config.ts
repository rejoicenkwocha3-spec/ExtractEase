import type { Config } from "tailwindcss";
export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: { DEFAULT: "#546FFF", dark: "#3a4db2", light: "#f0f2ff", soft: "#aab6ff" },
        ink: { DEFAULT: "#131315", muted: "#6b6b6b" },
        navy: { DEFAULT: "#0b2233", deep: "#0a1f33" },
        trail: "#e5322d",
        paper: "#f0f0f0",
        line: "#e0e0e0",
      },
      fontFamily: {
        sans: ["Switzer", "DM Sans", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
      },
      maxWidth: { page: "1360px" },
    },
  },
  plugins: [],
} satisfies Config;

import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Direction A — Engineering Brief
        ink: {
          950: "#0A0E14",
          900: "#11161D",
          800: "#161C24",
          700: "#1E2630",
          600: "#2A3340",
        },
        bone: {
          50: "#F7F8FA",
          100: "#EEF0F4",
          200: "#E6EAF0",
          400: "#B6BFCC",
          500: "#8A95A5",
          700: "#5A6473",
        },
        hazard: {
          DEFAULT: "#FF6A2C",
          400: "#FF8754",
          600: "#E5551A",
          700: "#B8420F",
        },
        proc: {
          DEFAULT: "#0F4D7A",
          400: "#2A78AE",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "Georgia", "serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      letterSpacing: {
        tightish: "-0.015em",
        widish: "0.08em",
      },
      transitionTimingFunction: {
        crisp: "cubic-bezier(0.2, 0.8, 0.2, 1)",
      },
      keyframes: {
        "fade-up": {
          from: { opacity: "0", transform: "translateY(8px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s cubic-bezier(0.2, 0.8, 0.2, 1) both",
      },
    },
  },
  plugins: [],
};

export default config;

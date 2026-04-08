/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["'DM Serif Display'", "serif"],
        sans: ["'DM Sans'", "sans-serif"],
        mono: ["'DM Mono'", "monospace"],
      },
      colors: {
        cream: {
          50: "#fdfcf8",
          100: "#f9f6ef",
          200: "#f2ece0",
        },
        slate: {
          950: "#0a0f1a",
        },
        teal: {
          450: "#2bb5a0",
        },
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        pulseRing: {
          "0%, 100%": { transform: "scale(1)", opacity: "0.8" },
          "50%": { transform: "scale(1.08)", opacity: "0.4" },
        },
        scanline: {
          "0%": { top: "0%" },
          "100%": { top: "100%" },
        },
        progressBar: {
          "0%": { width: "0%" },
          "100%": { width: "var(--progress-width)" },
        },
      },
      animation: {
        fadeUp: "fadeUp 0.5s ease forwards",
        shimmer: "shimmer 2s linear infinite",
        pulseRing: "pulseRing 2s ease-in-out infinite",
        scanline: "scanline 2s linear infinite",
        progressBar: "progressBar 1.2s cubic-bezier(0.4,0,0.2,1) forwards",
      },
    },
  },
  plugins: [],
};

import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#0F2A4A",
          50: "#EAF0F7",
          100: "#CBDBEA",
          200: "#9CB9D6",
          300: "#6D97C1",
          400: "#4A7AA8",
          500: "#2F5D89",
          600: "#1E4570",
          700: "#15355A",
          800: "#0F2A4A",
          900: "#091B31",
          950: "#060F1D",
        },
        gold: {
          DEFAULT: "#C89B3C",
          50: "#FBF6E9",
          100: "#F5E9C7",
          200: "#EAD48F",
          300: "#DEBE5D",
          400: "#C89B3C",
          500: "#B0812C",
          600: "#8F6722",
          700: "#6E4E1A",
          800: "#4D3712",
          900: "#2E200A",
        },
        cream: "#F8F7F3",
        ink: "#1A1D23",
      },
      fontFamily: {
        display: ["Playfair Display", "Georgia", "serif"],
        body: ["Inter", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "gold-line":
          "linear-gradient(90deg, transparent, #C89B3C, transparent)",
      },
      boxShadow: {
        card: "0 4px 24px -6px rgba(15, 42, 74, 0.12)",
        "card-hover": "0 12px 32px -8px rgba(15, 42, 74, 0.22)",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
      },
      animation: {
        fadeUp: "fadeUp 0.7s ease-out forwards",
        fadeIn: "fadeIn 0.8s ease-out forwards",
      },
    },
  },
  plugins: [],
};
export default config;

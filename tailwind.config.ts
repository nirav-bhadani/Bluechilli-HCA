import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
    "./src/app/**/*.{ts,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "1.5rem",
      screens: { "2xl": "1200px" },
    },
    extend: {
      screens: {
        xs: "400px",
      },
      colors: {
        // HCA brand
        brand: {
          DEFAULT: "#00558c", // HCA blue
          50: "#eef6fc",
          100: "#d6e9f6",
          200: "#aed3ec",
          300: "#7bb6de",
          400: "#4a95cc",
          500: "#2679b4",
          600: "#00558c",
          700: "#084b77",
          800: "#0c3a63",
          900: "#0c2141", // HCA navy
        },
        navy: {
          DEFAULT: "#0c2141",
          light: "#16305a",
        },
        ink: "#0f2038", // headings
        slate: {
          DEFAULT: "#475569", // body text
        },
        mute: "#64748b", // muted text
        line: "#e6ebf1", // hairline borders
        surface: "#f5f8fb", // soft grey section
        surface2: "#eef3f8",
        // shadcn tokens (light)
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: { DEFAULT: "#00558c", foreground: "#ffffff" },
        secondary: { DEFAULT: "#f1f5f9", foreground: "#0f2038" },
        accent: { DEFAULT: "#eef6fc", foreground: "#00558c" },
      },
      fontFamily: {
        sans: ["var(--font-mark)", "-apple-system", "Segoe UI", "sans-serif"],
        display: ["var(--font-mark)", "-apple-system", "Segoe UI", "sans-serif"],
      },
      borderRadius: {
        "4xl": "2rem",
        "5xl": "2.5rem",
      },
      boxShadow: {
        xs: "0 1px 2px rgba(15, 32, 56, 0.05)",
        soft: "0 2px 8px rgba(15, 32, 56, 0.06)",
        card: "0 8px 30px -12px rgba(15, 32, 56, 0.12)",
        elevated: "0 20px 50px -20px rgba(15, 32, 56, 0.20)",
        premium: "0 30px 70px -30px rgba(0, 85, 140, 0.28)",
        ring: "0 0 0 1px rgba(15,32,56,0.06)",
        brand: "0 12px 30px -10px rgba(0, 85, 140, 0.45)",
      },
      backgroundImage: {
        "brand-fade":
          "radial-gradient(60% 60% at 50% 0%, rgba(0,85,140,0.08) 0%, rgba(255,255,255,0) 70%)",
        "grid-light":
          "linear-gradient(#e6ebf1 1px, transparent 1px), linear-gradient(90deg, #e6ebf1 1px, transparent 1px)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        shimmer: { "100%": { transform: "translateX(100%)" } },
      },
      animation: {
        "fade-up": "fade-up 0.6s ease-out both",
        float: "float 6s ease-in-out infinite",
        marquee: "marquee 32s linear infinite",
        shimmer: "shimmer 1.6s infinite",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;

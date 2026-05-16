import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        // Victoria's Brand Colors
        magenta: {
          DEFAULT: "#D4007A",
          light: "#FF2D9B",
          dark: "#A0005C",
          glow: "#FF2D9B33",
        },
        base: {
          DEFAULT: "#0052FF",
          light: "#3D7FFF",
          dark: "#0037CC",
          glow: "#0052FF33",
        },
        ink: {
          DEFAULT: "#0D0D0D",
          soft: "#161616",
          muted: "#1E1E1E",
        },
        surface: {
          DEFAULT: "#111111",
          raised: "#1A1A1A",
          border: "#2A2A2A",
        },
        text: {
          primary: "#FFFFFF",
          secondary: "#B0B0B0",
          muted: "#707070",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      backgroundImage: {
        "magenta-glow": "radial-gradient(ellipse at center, #FF2D9B22 0%, transparent 70%)",
        "base-glow": "radial-gradient(ellipse at center, #0052FF22 0%, transparent 70%)",
        "hero-gradient": "radial-gradient(ellipse at 20% 50%, #D4007A15 0%, transparent 50%), radial-gradient(ellipse at 80% 20%, #0052FF10 0%, transparent 50%)",
        "card-gradient": "linear-gradient(135deg, #1A1A1A 0%, #111111 100%)",
        "pink-to-dark": "linear-gradient(135deg, #D4007A 0%, #2D0020 100%)",
        "noise": "url('/images/noise.png')",
      },
      animation: {
        "fade-up": "fadeUp 0.7s ease forwards",
        "fade-in": "fadeIn 0.5s ease forwards",
        "glow-pulse": "glowPulse 3s ease-in-out infinite",
        "float": "float 6s ease-in-out infinite",
        "marquee": "marquee 25s linear infinite",
        "spin-slow": "spin 20s linear infinite",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        glowPulse: {
          "0%, 100%": { opacity: "0.4" },
          "50%": { opacity: "1" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      boxShadow: {
        "magenta": "0 0 40px rgba(212, 0, 122, 0.3)",
        "magenta-sm": "0 0 20px rgba(212, 0, 122, 0.2)",
        "base": "0 0 40px rgba(0, 82, 255, 0.3)",
        "card": "0 4px 40px rgba(0, 0, 0, 0.4)",
        "inner-glow": "inset 0 1px 0 rgba(255,255,255,0.05)",
      },
      screens: {
        xs: "375px",
      },
    },
  },
  plugins: [],
};

export default config;

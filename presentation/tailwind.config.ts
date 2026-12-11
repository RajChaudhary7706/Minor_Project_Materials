import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        lab: {
          bg: "#F8FAFC",
          bg2: "#F1F5F9",
          surface: "#FFFFFF",
          cyan: "#0284C7",
          violet: "#6D28D9",
          blue: "#2563EB",
          white: "#0F172A",
          muted: "#475569",
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', "system-ui", "sans-serif"],
        sans: ['"Inter"', "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "monospace"],
      },
      boxShadow: {
        glowCyan: "0 10px 30px rgba(2, 132, 199, 0.14)",
        glowViolet: "0 10px 30px rgba(109, 40, 217, 0.14)",
      },
    },
  },
  plugins: [],
};

export default config;

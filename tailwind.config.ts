import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          DEFAULT: "#B8935A",
          50: "#F7F1E8",
          100: "#EDE0CB",
          200: "#DCC298",
          300: "#CBA466",
          400: "#B8935A",
          500: "#A07F4A",
          600: "#826739",
          700: "#644F2B",
          800: "#46371D",
          900: "#2A2112",
        },
        ink: {
          DEFAULT: "#111111",
          900: "#0B0B0B",
          800: "#141414",
          700: "#1C1C1C",
        },
        stone: {
          50: "#F2F0EC",
          100: "#E8E5DF",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-oswald)", "var(--font-inter)", "sans-serif"],
      },
      letterSpacing: {
        widest: "0.2em",
      },
      maxWidth: {
        container: "1200px",
      },
    },
  },
  plugins: [],
};

export default config;

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-dm-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-outfit)", "system-ui", "sans-serif"],
        script: ["var(--font-caveat)", "cursive"],
        brush: ["var(--font-kaushan)", "var(--font-caveat)", "cursive"],
      },
      colors: {
        cream: "#FBF7F4",
        icebg: "#F0F7FE",
        navy: "#0C173B",
        royal: {
          50: "#F0F6FF",
          100: "#DCE9FE",
          400: "#7AA9FC",
          500: "#558FFA",
          600: "#3B7BF8",
          700: "#2563EB",
          800: "#1D4ED8",
          900: "#0C173B",
        },
        honey: {
          50: "#FFF9EE",
          100: "#FDF0DC",
          400: "#FCA926",
          500: "#F79806",
          600: "#D97F00",
        },
        ink: {
          DEFAULT: "#0C173B",
          secondary: "#3A4664",
          muted: "#7D89A3",
        },
        line: "#EAE2D8",
      },
      boxShadow: {
        soft: "0 4px 20px -2px rgba(3, 25, 91, 0.05), 0 1px 4px rgba(3, 25, 91, 0.03)",
        card: "0 12px 36px -8px rgba(3, 25, 91, 0.09), 0 2px 8px rgba(3, 25, 91, 0.04)",
      },
    },
  },
  plugins: [],
};

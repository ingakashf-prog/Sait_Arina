import type { Config } from "tailwindcss";

export default {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          50: "#f7f7f8",
          100: "#ececef",
          200: "#d5d6dd",
          300: "#b2b4c1",
          400: "#8b8ea1",
          500: "#6b6f86",
          600: "#53576c",
          700: "#424558",
          800: "#2b2d3b",
          900: "#171824",
          950: "#0c0d14"
        }
      },
      boxShadow: {
        soft: "0 10px 30px rgba(16, 24, 40, 0.08)"
      }
    }
  },
  plugins: []
} satisfies Config;


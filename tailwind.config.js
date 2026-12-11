/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        "rm-bg": "#0f0f11",
        "rm-card": "#18181b",
        "rm-panel": "#27272a",
        "rm-border": "#3f3f46",
        "rm-gold": "#D4AF37",
        "rm-gold-light": "#F5D76E",
        "rm-white": "#FAFAFA",
        "rm-gray": "#A1A1AA",
        "rm-danger": "#EF4444",
        "rm-success": "#10B981",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        serif: ["Playfair Display", "serif"],
      },
    },
  },
  plugins: [],
};

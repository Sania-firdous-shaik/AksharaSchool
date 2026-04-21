/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Brand Colors
        primary: {
          DEFAULT: "#004d40",
          foreground: "#ffffff",
          light: "#00695c",
        },
        gold: {
          DEFAULT: "#c9a24e",
          foreground: "#004d40",
        },
        background: "#fafaf7",
        foreground: "#1c2b2a",
        muted: {
          DEFAULT: "#6b7280",
          foreground: "#6b7280",
        },
        card: "#ffffff",
        border: "#e7e7e7",
        cream: "#f5ede3",
      },
      fontFamily: {
        display: ["Fraunces", "serif"],
        sans: ["Inter", "sans-serif"],
      },
      boxShadow: {
        gold: "0 6px 18px rgba(201, 162, 78, 0.15)",
        soft: "0 6px 18px rgba(0,0,0,0.06)",
        elegant: "0 12px 40px rgba(0,0,0,0.10)",
        lg: "0 25px 70px rgba(0,0,0,0.15)",
      },
      backgroundImage: {
        "gradient-gold": "linear-gradient(135deg, #c9a24e, #d4b366)",
        "gradient-hero": "linear-gradient(135deg, #004d40, #00695c)",
        "gradient-overlay": "linear-gradient(to top, rgba(0,0,0,0.4), transparent)"
      },
      borderRadius: {
        DEFAULT: "14px",
      },
    },
  },
  plugins: [],
};

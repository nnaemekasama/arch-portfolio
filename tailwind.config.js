/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#0a0a0a",
          foreground: "#fafafa",
        },
        secondary: {
          DEFAULT: "#1a1a1a",
          foreground: "#fafafa",
        },
        accent: {
          DEFAULT: "#8B7355",
          light: "#a08b6d",
          dark: "#6d5a43",
          foreground: "#fafafa",
        },
        gold: {
          DEFAULT: "#c9a962",
          light: "#d4ba7a",
          dark: "#b89a4f",
        },
        cream: {
          DEFAULT: "#f5f5f0",
          dark: "#e8e8e3",
        },
        muted: {
          DEFAULT: "#1e1e1e",
          foreground: "#6b6b6b",
        },
        background: {
          DEFAULT: "#0a0a0a",
          light: "#f5f5f0",
        },
        foreground: {
          DEFAULT: "#fafafa",
          dark: "#1a1a1a",
        },
        card: {
          DEFAULT: "#141414",
          foreground: "#fafafa",
        },
        border: {
          DEFAULT: "#2a2a2a",
          light: "#e0e0e0",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        serif: ["Playfair Display", "Georgia", "serif"],
      },
      letterSpacing: {
        "widest-xl": "0.2em",
        "widest-2xl": "0.3em",
      },
      animation: {
        "fade-up": "fadeUp 0.6s ease-out forwards",
        "fade-in": "fadeIn 0.4s ease-out forwards",
        "slide-in": "slideIn 0.4s ease-out forwards",
        "float": "float 6s ease-in-out infinite",
        "pulse-subtle": "pulseSubtle 3s ease-in-out infinite",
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
        slideIn: {
          "0%": { opacity: "0", transform: "translateX(-20px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        pulseSubtle: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.8" },
        },
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-warm": "linear-gradient(135deg, #8B7355 0%, #c9a962 100%)",
      },
      boxShadow: {
        "oval": "0 25px 80px -20px rgba(0, 0, 0, 0.6)",
        "oval-hover": "0 35px 100px -20px rgba(0, 0, 0, 0.7)",
        "soft": "0 10px 40px -15px rgba(0, 0, 0, 0.3)",
      },
    },
  },
  plugins: [],
}

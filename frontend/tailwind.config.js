/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ["var(--font-display)", "Instrument Serif", "serif"],
        display: ["var(--font-display)", "Instrument Serif", "serif"],
        sans: ["var(--font-body)", "Inter", "sans-serif"],
        body: ["var(--font-body)", "Inter", "sans-serif"],
      },
      colors: {
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        card: {
          DEFAULT: "hsl(var(--background))",
          foreground: "hsl(var(--foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--background))",
          foreground: "hsl(var(--foreground))",
        },
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--foreground))",
        },
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(0 0% 100% / 0.2)",
      },
      keyframes: {
        "fade-rise": {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "slow-fade": {
          "0%": { opacity: "0" },
          "100%": { opacity: "0.7" },
        },
        "gentle-bounce": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(6px)" },
        },
      },
      animation: {
        "fade-rise": "fade-rise 1.2s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        "fade-rise-delay": "fade-rise 1.2s cubic-bezier(0.16, 1, 0.3, 1) 0.25s forwards",
        "fade-rise-delay-2": "fade-rise 1.2s cubic-bezier(0.16, 1, 0.3, 1) 0.5s forwards",
        "slow-fade": "slow-fade 2s cubic-bezier(0.16, 1, 0.3, 1) 0.8s forwards",
        "gentle-bounce": "gentle-bounce 2.5s ease-in-out infinite",
      },
    },
  },
  plugins: [],
}

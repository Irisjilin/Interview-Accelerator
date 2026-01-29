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
        lavender: {
          50: "#FAF7FF",
          100: "#F4DDFF",
          200: "#E4BFFF",
          300: "#D4A1FF",
          400: "#9D6DFF",
          500: "#7C5CFF",
          600: "#6B4CFF",
          700: "#5A3CFF",
          800: "#4A2CFF",
          900: "#3A1CFF",
        },
        "dark-purple": {
          50: "#3A2A4A",
          100: "#2D2240",
          200: "#251A38",
          300: "#1B0F2B",
          400: "#150928",
          500: "#0F0320",
        },
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-purple": "linear-gradient(135deg, #1B0F2B 0%, #2D2240 50%, #3A2A4A 100%)",
        "gradient-card": "linear-gradient(135deg, rgba(124, 92, 255, 0.1) 0%, rgba(244, 221, 255, 0.05) 100%)",
      },
      backdropBlur: {
        xs: "2px",
      },
      borderRadius: {
        card: "18px",
        "card-lg": "20px",
      },
      boxShadow: {
        glass: "0 8px 32px 0 rgba(31, 38, 135, 0.37)",
        "card-hover": "0 12px 48px 0 rgba(124, 92, 255, 0.2)",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        slideInRight: {
          "0%": { opacity: "0", transform: "translateX(20px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
      },
      animation: {
        fadeIn: "fadeIn 0.3s ease-out",
        slideInRight: "slideInRight 0.3s ease-out",
      },
    },
  },
  plugins: [],
};

export default config;

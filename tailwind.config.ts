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
        navy: {
          DEFAULT: "#0A1F3C",
          light: "#122D52",
          dark: "#061428",
        },
        teal: {
          DEFAULT: "#00B4C6",
          light: "#33C3D1",
          dark: "#009AA9",
          50: "#E6F9FB",
        },
        neutral: {
          50: "#F8F9FA",
          100: "#F1F3F5",
          200: "#E9ECEF",
          300: "#DEE2E6",
          400: "#CED4DA",
          500: "#ADB5BD",
          600: "#6C757D",
          700: "#495057",
          800: "#343A40",
          900: "#1A1A2E",
        },
      },
      fontFamily: {
        heading: ["DM Sans", "sans-serif"],
        body: ["Inter", "sans-serif"],
      },
      letterSpacing: {
        widest: "0.12em",
        label: "0.15em",
      },
      animation: {
        "float-slow": "floatSlow 6s ease-in-out infinite",
        "float-medium": "floatMedium 4s ease-in-out infinite",
        "fade-in": "fadeIn 0.8s ease-out forwards",
        "fade-in-up": "fadeInUp 0.8s ease-out forwards",
        "slide-down": "slideDown 0.3s ease-out forwards",
        "frost-drift": "frostDrift 15s linear infinite",
      },
      keyframes: {
        floatSlow: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
        floatMedium: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        fadeInUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        slideDown: {
          "0%": { opacity: "0", maxHeight: "0" },
          "100%": { opacity: "1", maxHeight: "600px" },
        },
        frostDrift: {
          "0%": { transform: "translateY(0) translateX(0)" },
          "25%": { transform: "translateY(-30vh) translateX(10px)" },
          "50%": { transform: "translateY(-60vh) translateX(-5px)" },
          "75%": { transform: "translateY(-90vh) translateX(15px)" },
          "100%": { transform: "translateY(-120vh) translateX(0)" },
        },
      },
      backgroundImage: {
        "frost-gradient":
          "linear-gradient(135deg, rgba(0,180,198,0.08) 0%, rgba(10,31,60,0.04) 100%)",
      },
      backdropBlur: {
        xs: "2px",
      },
    },
  },
  plugins: [],
};
export default config;

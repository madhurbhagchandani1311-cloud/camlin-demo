/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      spacing: {
        "4.5": "1.125rem",
      },
      colors: {
        cream: {
          50: "#FDFBF4",
          100: "#FAF5E8",
          200: "#F4ECDA",
          300: "#EAE0C6",
          400: "#D9CCAA",
        },
        forest: {
          50: "#F0F5EF",
          100: "#DCE8DA",
          300: "#9DBD9B",
          500: "#4E7C4A",
          600: "#3B6339",
          700: "#30572F",
          800: "#24421F",
          900: "#1B3218",
        },
        olive: {
          100: "#EFF0E2",
          300: "#C3C79B",
          500: "#8A8F4E",
          600: "#74783E",
          700: "#5C5F31",
        },
        mango: {
          100: "#FFF6DB",
          300: "#FCD97E",
          400: "#F9C645",
          500: "#F6B40E",
          600: "#DB9A05",
        },
        tang: {
          100: "#FDEBDD",
          300: "#F6B47F",
          500: "#E8722C",
          600: "#D05D1B",
        },
        cocoa: {
          400: "#7A6350",
          500: "#5C4536",
          600: "#433226",
          700: "#332619",
          800: "#271D13",
          900: "#1D150C",
        },
      },
      fontFamily: {
        display: ['"Fraunces"', "Georgia", "serif"],
        sans: ['"DM Sans"', "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 6px 24px -8px rgba(51, 38, 25, 0.14)",
        card: "0 14px 40px -14px rgba(51, 38, 25, 0.22)",
        lift: "0 24px 60px -18px rgba(51, 38, 25, 0.3)",
      },
      borderRadius: {
        "4xl": "2rem",
        "5xl": "2.75rem",
      },
      keyframes: {
        floaty: {
          "0%, 100%": { transform: "translateY(0px) rotate(0deg)" },
          "50%": { transform: "translateY(-14px) rotate(3deg)" },
        },
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        floaty: "floaty 6s ease-in-out infinite",
        marquee: "marquee 22s linear infinite",
      },
    },
  },
  plugins: [],
};

import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}", // For the new app directory
    "./node_modules/react-tailwindcss-datepicker/dist/index.esm.js",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "hsl(var(--color-primary))",
          light: "hsl(var(--color-primary-light))",
          dark: "hsl(var(--color-primary-dark))",
        },
        gray: {
          DEFAULT: "#ADAFB5",
        },
        blue: {
          DEFAULT: "#10375C",
        },
        "dark-gray": "#5F7992",
        yellow: {
          DEFAULT: "#FFD235",
        },
        orange: {
          DEFAULT: "#F47A36",
        },
        yellowOrange: "#F99C32",
      },
      fontFamily: {
        manrope: ["var(--font-manrope)"],
        poppins: ["var(--font-poppins)"],
      },
      screens: {
        xxl: "1440px",
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
    },
  },
  plugins: [],
};
export default config;

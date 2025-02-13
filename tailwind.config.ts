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
        green: {
          DEFAULT: "#155127",
        },
        "light-green": "#289C4A",
        "mid-green": "#008B4D",
        "input-green": "#DEE0E8",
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
        black: {
          DEFAULT: "#333",
        },
        "text-black": "#050404",
        orange: {
          DEFAULT: "#F47A36",
        },
        yellowOrange: "#F99C32",

        primary: {
          black: "#050404",
        },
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

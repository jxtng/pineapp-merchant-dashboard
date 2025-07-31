// @ts-check

/** @type {import('prettier').Config} */
const prettierConfig = {
  tailwindStylesheet: "src/app/globals.css",
  tailwindFunctions: ["cn", "classNames", "cva"],
  plugins: ["prettier-plugin-tailwindcss"],
};

export default prettierConfig;

import type { Config } from "prettier";

const prettierConfig: Config = {
  plugins: ["prettier-plugin-tailwindcss"],
  tailwindStylesheet: "src/app/globals.css",
  tailwindFunctions: ["cn", "classNames"],
};

export default prettierConfig;

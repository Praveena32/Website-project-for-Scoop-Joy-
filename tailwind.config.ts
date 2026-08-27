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
        berry: "hsl(var(--berry))",
        raspberry: "hsl(var(--raspberry))",
        mint: "hsl(var(--mint))",
        mango: "hsl(var(--mango))",
        lavender: "hsl(var(--lavender))",
        pistachio: "hsl(var(--pistachio))",
        caramel: "hsl(var(--caramel))",
      },
    },
  },
  plugins: [],
};

export default config;

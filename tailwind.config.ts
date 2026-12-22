import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      fontFamily: {
        serif: ["var(--font-playfair)", "serif"],
        editorial: ["var(--font-cormorant)", "serif"],
        script: ["var(--font-great-vibes)", "cursive"],
        sans: ["var(--font-dm-sans)", "sans-serif"],
      },
      colors: {
        blush: "#F8DCE5",
        rose: "#E9A9BC",
        deepRose: "#BD718D",
        burgundy: "#713E52",
        ivory: "#FFF9F5",
        roseGold: "#C99A82",
      },
    },
  },
  plugins: [],
};
export default config;

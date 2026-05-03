import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ivory: "#fffdf8",
        pinkBeige: "#f7ede9",
        dustyPink: "#d8a1b4",
        lavender: "#cfc6e8",
        sage: "#bfcdb5",
        navy: "#28354f",
        softGold: "#d0b06d"
      }
    }
  },
  plugins: []
};

export default config;

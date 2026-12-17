/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        obsidian: "#09090B",
        soiree: "#121216",
        ivory: "#FAF7F2",
        sand: "#EFE9DF",
        taupe: "#7D746A",
        champagne: "#D4AF6A",
        golddeep: "#B58E47",
        dkborder: "#E3DCD0",
        darkborder: "#25252D",
      },
      fontFamily: {
        heading: ["'Cormorant Garamond'", "'Playfair Display'", "Georgia", "serif"],
        body: ["'Inter'", "'Manrope'", "sans-serif"],
      },
    },
  },
  plugins: [],
};
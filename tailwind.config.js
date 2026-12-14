/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Warm film palette taken from the hero footage: airlock white, lunar
        // grey, Mars rust.
        ink: "#0a0908",
        surface: "#141110",
        paper: "#f4ede1",
        ember: "#e0703d",
        emberlight: "#f2a184",
      },
    },
  },
  plugins: [],
}

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        fraktion: ["FraktionSans", "sans-serif"],
        fraktionMono: ["FraktionMono", "sans-serif"],
        neueHaas: ["neueHaas", "sans-serif"],
        pitchSans: ["pitchSans", "sans-serif"],
      },
      colors: {
        brown: {
          500: "#7B3E29",
        },
        yellow: {
          500: "#FDEE7A",
        },
        pink: {
          500: "#F4B5B9",
        },
      },
    },
  },
  plugins: [require("@tailwindcss/forms")],
};

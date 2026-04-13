/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        teal: "#1B7A78",
        "teal-dark": "#134F4E",
        "teal-light": "#E6F4F4",
        gold: "#C9A84C",
        "gold-light": "#FBF4E3",
        cream: "#F5F0EB",
        dark: "#1A1A2E",
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'serif'],
        sans: ['"Jost"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

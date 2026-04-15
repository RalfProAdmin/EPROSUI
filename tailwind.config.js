/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,ts}"],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#006363',
          hover: '#004d4d',
          light: '#007a7a'
        }
      }
    },
  },
  plugins: [],
}
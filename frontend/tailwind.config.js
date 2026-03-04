/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#B86A3C', // Folktie orange/brown color
      }
    },
  },
  plugins: [],
}

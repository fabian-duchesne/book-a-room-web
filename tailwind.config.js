/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    extend: {
      colors: {
        'ink': '#141414',
        'bg': '#E4E3E0',
        'line': '#141414',
      },
      fontFamily: {
        'mono': ['Courier New', 'Courier', 'monospace'],
        'sans': ['Helvetica Neue', 'Helvetica', 'Arial', 'sans-serif'],
      }
    },
  },
  plugins: [],
}

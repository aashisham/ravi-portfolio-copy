/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#0e4d57', // Deep Teal
          light: '#1a6b78',
          dark: '#08363d',
        },
        secondary: {
          DEFAULT: '#94d2bd', // Sage Green/Mint
          light: '#bce4d6',
          dark: '#6fb09a',
        },
        surface: '#f9fafb', // Light off-white
      },
      fontFamily: {
        sans: ['Poppins', 'Inter', 'sans-serif'],
        serif: ['Merriweather', 'Lora', 'serif'],
      },
    },
  },
  plugins: [],
}

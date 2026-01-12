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
          DEFAULT: '#887BB0', // Lavender
          light: '#A89CC8',
          dark: '#6A5F8A',
        },
        secondary: {
          DEFAULT: '#F4D35E', // Warm Gold
          light: '#F7DE82',
          dark: '#CFB148',
        },
        'deep-purple': '#4A4063', // Text/Headings
        surface: '#F9F8FC', // Lavender-tinted off-white
      },
      fontFamily: {
        sans: ['Poppins', 'Inter', 'sans-serif'],
        serif: ['Merriweather', 'Lora', 'serif'],
      },
    },
  },
  plugins: [],
}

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
          DEFAULT: '#A8C8E4',    // Soft Blue (Header)
          light: '#d0e5f5',      // Lighter variant for gradients
          dark: '#4B7A78',       // Mapping primary-dark to CTA (Deep Teal) for contrast
        },
        secondary: {
          DEFAULT: '#B8CBB3',    // Sage Green
          light: '#dbece0',
          dark: '#8da388',
        },
        'neutral-bg': '#F7F5EF', // Warm Cream
        'accent-rose': '#E6B7B7',
        'accent-lavender': '#D8CCE4',
        cta: {
          DEFAULT: '#4B7A78',    // Deep Teal
          hover: '#3f6765',      // Darker Teal
        },
        'text-main': '#333333',  // Dark Charcoal
        'text-muted': '#555555',
        surface: '#ffffff',
        white: '#ffffff',
      },
      fontFamily: {
        sans: ['system-ui', '-apple-system', 'sans-serif'],
        serif: ['Merriweather', 'Lora', 'serif'], // Keeping serif for specific elements if needed, or removing if strictly system-ui for everything. User said "Font Family: Use system fonts". I will keep serif as secondary or remove if conflict. User said "Font Family: Use system fonts as requested". I'll default sans to system.
      },
      boxShadow: {
        'card': '0 8px 24px rgba(0,0,0,0.05)',
      },
    },
  },
  plugins: [],
}

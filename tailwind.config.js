/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Primary palette
        primary: {
          DEFAULT: '#2C3E50',    // Dark navy for headings
          light: '#3D5266',
          dark: '#1A252F',
        },
        accent: {
          DEFAULT: '#4A707A',    // Teal for buttons & links
          light: '#5A8A95',
          dark: '#3B5A61',
          hover: '#3B5A61',
        },
        sage: {
          DEFAULT: '#76A5AF',    // Muted sage for secondary
          light: '#8FB7BF',
          dark: '#5E868F',
        },
        // Backgrounds
        cream: '#FAF7F4',        // Main page background
        // Service card tints
        'svc-green': '#E8F0E8',
        'svc-blue': '#DFEAF1',
        'svc-pink': '#F5E6EC',
        // Accent backgrounds
        'warm-rose': '#F8ECEC',
        // About banner gradient
        'about-start': '#5B7B7A',
        'about-end': '#7A9E96',
        // Text
        'text-heading': '#2C3E50',
        'text-body': '#5D6D7E',
        'text-light': '#8B9DAF',
        white: '#ffffff',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['Playfair Display', 'Georgia', 'serif'],
      },
      boxShadow: {
        'card': '0 2px 16px rgba(0,0,0,0.06)',
        'card-hover': '0 8px 30px rgba(0,0,0,0.10)',
        'soft': '0 1px 8px rgba(0,0,0,0.04)',
      },
    },
  },
  plugins: [],
}

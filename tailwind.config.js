/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Brand palette — Client requested #E9BCEC
        brand: {
          DEFAULT: '#E9BCEC',    // Soft pastel pink/lavender
          light: '#F8EEF8',      // Very soft tint for backgrounds
          dark: '#D0A3D0',       // Darker tone for borders
        },
        // Primary palette — extracted from reference image
        primary: {
          DEFAULT: '#2C3E50',    // Dark navy headings
          light: '#3D5266',
          dark: '#1A252F',
        },
        accent: {
          DEFAULT: '#3B5E5A',    // Deep forest-teal (CTA buttons)
          light: '#4A706B',
          dark: '#2E4A47',
          hover: '#2E4A47',
        },
        sage: {
          DEFAULT: '#7A9E96',    // Muted sage (secondary / banner end)
          light: '#8FB7AE',
          dark: '#5B7B7A',      // About banner start
        },
        // Backgrounds
        cream: '#FCF5FC',        // Main site background — a very soft shade of the #E9BCEC primary theme
        // Service card tints
        'svc-green': '#E8EFE8',  // Soft sage tint
        'svc-blue': '#DEEAF1',   // Soft blue tint
        'svc-pink': '#F5E2E8',   // Soft rose tint
        // Accent backgrounds
        'warm-rose': '#FAE8E8',  // Testimonial blush background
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
        header: ['Noto Sans', 'Inter', 'system-ui', 'sans-serif'],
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

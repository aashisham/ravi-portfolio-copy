/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Brand palette — purple/lavender from HTML reference
        brand: {
          DEFAULT: '#786ea3',    // Brand / primary purple
          light: '#aa73cb',      // Lighter brand purple
          dark: '#5f527a',       // Darker tone for borders
        },
        // Primary palette — heading brown set
        primary: {
          DEFAULT: '#4A3B32',    // Heading brown
          light: '#6B5A4E',
          dark: '#3A2E27',
        },
        accent: {
          DEFAULT: '#bd4488',    // Accent pink (headings / CTA)
          light: '#cf6aa3',
          dark: '#bd4387',
          hover: '#a63a76',
        },
        sage: {
          DEFAULT: '#5f527a',    // Sage (muted purple)
          light: '#7a6e9a',
          dark: '#4a4060',
        },
        // Backgrounds
        cream: '#FCF9F2',        // Main site background — warm cream
        // Service card tints
        'svc-green': '#E8EFE8',  // Soft mint green
        'svc-blue': '#DEEAF1',   // Soft sky blue
        'svc-pink': '#F5E2E8',   // Soft mauve/pink
        // Service card icon colors
        'svc-green-icon': '#5A8A5E',
        'svc-blue-icon': '#4A7A8F',
        'svc-pink-icon': '#A0607A',
        // Accent backgrounds
        'warm-rose': '#F5E2E8',  // Testimonial blush background
        // About banner gradient
        'about-start': '#5f527a',
        'about-end': '#786ea3',
        // Text
        'text-heading': '#4A3B32',
        'text-body': '#6B5A4E',
        'text-light': '#A39183',
        white: '#ffffff',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'Helvetica Neue', 'Arial', 'sans-serif'],
        serif: ['Comfortaa', 'cursive'],
        header: ['Comfortaa', 'cursive'],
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

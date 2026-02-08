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
          DEFAULT: '#4A707A',    // Deep Slate Teal (Primary Action)
          light: '#59848f',      // Lighter variant for hover
          dark: '#3b5a61',       // Darker variant for contrast
        },
        secondary: {
          DEFAULT: '#76A5AF',    // Muted Sage (Secondary Action)
          light: '#8fb7bf',
          dark: '#5e868f',
        },
        'neutral-bg': '#F7F5F2', // Off-White/Pearl (Background)
        
        // Service Colors
        'service-aqua': '#B8D1D1',    // Soft Aqua
        'service-mint': '#C2D3C2',    // Dusty Mint
        'service-lavender': '#CDC1E0', // Pale Lavender
        
        // Accents
        'warm-rose': '#E8D1D1',       // Warm Rose (Testimonials)
        
        // Legacy mappings for compatibility, but updated to new theme
        cta: {
          DEFAULT: '#4A707A',    // Deep Slate Teal
          hover: '#3b5a61',      // Darker Teal
        },
        'text-main': '#2C3E50',  // Deep Blue-Grey for better contrast
        'text-muted': '#5D6D7E',
        white: '#ffffff',
      },
      fontFamily: {
        sans: ['system-ui', '-apple-system', 'sans-serif'],
        serif: ['Georgia', 'serif'], 
      },
      boxShadow: {
        'card': '0 4px 20px rgba(74, 112, 122, 0.08)', // Tinted shadow
      },
    },
  },
  plugins: [],
}

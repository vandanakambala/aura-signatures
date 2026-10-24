/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#050505',
          900: '#0a0a0b',
          850: '#101012',
          800: '#161618',
          700: '#1f1f23',
          600: '#2a2a2e',
        },
        champagne: {
          50: '#fbf7ee',
          100: '#f6edd6',
          200: '#ecd9a8',
          300: '#e3c67a',
          400: '#d4af37',
          500: '#c39a2f',
          600: '#a37e22',
          700: '#7c5f1b',
          800: '#554016',
          900: '#2e230c',
        },
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        luxe: '0.35em',
        luxe2: '0.18em',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        kenburns: {
          '0%': { transform: 'scale(1) translateY(0)' },
          '100%': { transform: 'scale(1.12) translateY(-1.5%)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        floatY: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
      animation: {
        fadeUp: 'fadeUp 0.8s ease-out both',
        fadeIn: 'fadeIn 1s ease-out both',
        kenburns: 'kenburns 18s ease-out forwards',
        shimmer: 'shimmer 6s linear infinite',
        floatY: 'floatY 5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};

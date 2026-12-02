/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#FBF6F0',
        cream: '#F5ECE2',
        beige: '#E9DCCB',
        sand: '#D8C5AE',
        blush: {
          50: '#FDF4F3',
          100: '#FAE6E4',
          200: '#F4D3D0',
          300: '#EBB8B5',
          400: '#DE9A98',
        },
        mocha: '#8A6A5C',
        cocoa: '#4A3029',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Jost', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        luxe: '0.28em',
      },
      boxShadow: {
        soft: '0 20px 50px -20px rgba(74, 48, 41, 0.25)',
        lift: '0 30px 70px -25px rgba(74, 48, 41, 0.35)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        float: 'float 7s ease-in-out infinite',
        'float-slow': 'float 9s ease-in-out infinite',
        'fade-up': 'fadeUp 0.9s ease-out both',
      },
    },
  },
  plugins: [],
};

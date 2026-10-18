/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        forest: {
          50: '#f2f7f4',
          100: '#e0ede5',
          200: '#c1dbca',
          300: '#96c0a7',
          400: '#669e7f',
          500: '#458063',
          600: '#33654e',
          700: '#2a513f',
          800: '#234135',
          900: '#1d352c',
          950: '#0e1f18',
        },
        gold: {
          50: '#fbf9eb',
          100: '#f5efcd',
          200: '#ecdc9d',
          300: '#e0c266',
          400: '#d5a93e',
          500: '#c9a227',
          600: '#ab7f1e',
          700: '#885f1b',
          800: '#714d1d',
          900: '#61401e',
          950: '#38210e',
        },
        ivory: '#faf7f0',
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'slow-zoom': {
          '0%': { transform: 'scale(1)' },
          '100%': { transform: 'scale(1.08)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.8s ease-out both',
        'slow-zoom': 'slow-zoom 18s ease-in-out infinite alternate',
      },
    },
  },
  plugins: [],
};

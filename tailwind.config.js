/** @type {import('tailwindcss').Config} */

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
    },
    extend: {
      colors: {
        grotto: {
          50: '#FBF5EE',
          100: '#F5E9D8',
          200: '#EAD1AE',
          300: '#D2B48C',
          400: '#C4956A',
          500: '#B8860B',
          600: '#8B4513',
          700: '#6B3410',
          800: '#4A230A',
          900: '#2D1506',
        },
        stone: {
          50: '#F0F5F5',
          100: '#D9E4E4',
          200: '#B3C9C9',
          300: '#8AAEAE',
          400: '#5F8A8A',
          500: '#2F4F4F',
          600: '#264040',
          700: '#1E3333',
          800: '#162626',
          900: '#0D1919',
        },
        heritage: {
          cream: '#FAF0E6',
          ochre: '#CC7722',
          terracotta: '#E2725B',
          moss: '#556B2F',
          sand: '#D2B48C',
          brick: '#CD5C5C',
          sage: '#6B8E23',
        },
      },
      fontFamily: {
        serif: ['"Noto Serif SC"', 'serif'],
        sans: ['"Noto Sans SC"', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'pulse-slow': 'pulse 3s ease-in-out infinite',
        'breathing': 'breathing 2s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        breathing: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.6' },
        },
      },
      boxShadow: {
        'grotto': '0 4px 20px rgba(139, 69, 19, 0.15)',
        'card': '0 2px 12px rgba(0, 0, 0, 0.08)',
        'hover': '0 8px 30px rgba(139, 69, 19, 0.2)',
      },
    },
  },
  plugins: [],
};

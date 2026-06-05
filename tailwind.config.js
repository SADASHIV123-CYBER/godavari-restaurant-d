/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        base: {
          900: '#0B0907',
          800: '#120E0A',
          700: '#1A140E',
          600: '#241B13',
        },
        cream: {
          50: '#FBF7EE',
          100: '#F5EFE3',
          200: '#E6DCC7',
          300: '#B8AC97',
        },
        gold: {
          400: '#E0B669',
          500: '#D4A24C',
          600: '#B5832C',
          700: '#8C631E',
        },
        brand: {
          red: '#C8102E',
          redDeep: '#9C0A22',
          leaf: '#2D6A4F',
          leafDark: '#1B4332',
        },
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        devanagari: ['"Tiro Devanagari Marathi"', '"Noto Serif Devanagari"', 'serif'],
        body: ['"Mukta"', '"Outfit"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 30px -10px rgba(0,0,0,0.45)',
        glow: '0 0 0 1px rgba(212,162,76,0.25), 0 20px 50px -20px rgba(212,162,76,0.35)',
      },
      animation: {
        'fade-up': 'fadeUp 0.7s ease-out both',
        'fade-in': 'fadeIn 0.9s ease-out both',
        'shimmer': 'shimmer 3s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: 0, transform: 'translateY(20px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: 0 },
          '100%': { opacity: 1 },
        },
        shimmer: {
          '0%, 100%': { opacity: 0.4 },
          '50%': { opacity: 1 },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-6px)' },
        },
      },
      backgroundImage: {
        'gold-line': 'linear-gradient(90deg, transparent 0%, #D4A24C 50%, transparent 100%)',
        'radial-gold': 'radial-gradient(circle at center, rgba(212,162,76,0.18) 0%, transparent 70%)',
      },
    },
  },
  plugins: [],
}

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: {
          50: '#FDFBF7',
          100: '#FBF7F0',
          200: '#F4EDE0',
          300: '#EAE0CE',
          400: '#D9C9AE',
        },
        forest: {
          50: '#EDF3EF',
          100: '#D5E3DA',
          600: '#275942',
          700: '#1E4A36',
          800: '#163829',
          900: '#0F261C',
          950: '#0A1A13',
        },
        espresso: {
          400: '#8A7463',
          500: '#6D5747',
          600: '#574234',
          700: '#422E21',
          800: '#2C1C12',
          900: '#1E120B',
        },
        gold: {
          100: '#F8EFDA',
          200: '#F0DCA9',
          300: '#E5C375',
          400: '#DFB25C',
          500: '#C9963B',
          600: '#A87926',
          700: '#845D1C',
        },
        veg: '#1E7E3E',
        nonveg: '#9E2A2B',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        accent: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        warm: '0 20px 50px -20px rgba(44, 28, 18, 0.16)',
        'warm-lg': '0 28px 70px -24px rgba(15, 38, 28, 0.28)',
        gold: '0 10px 30px -10px rgba(201, 150, 59, 0.45)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(18px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'gentle-float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        'scale-in': {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.65s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        'fade-in': 'fade-in 0.4s ease-out forwards',
        'gentle-float': 'gentle-float 5.5s ease-in-out infinite',
        'scale-in': 'scale-in 0.3s cubic-bezier(0.22, 1, 0.36, 1) forwards',
      },
    },
  },
  plugins: [],
};

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./components/**/*.{js,vue,ts}",
    "./layouts/**/*.vue",
    "./pages/**/*.vue",
    "./plugins/**/*.{js,ts}",
    "./app.vue",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#B27C56',
          50: '#F5EDE7',
          100: '#EBD9CC',
          200: '#D7B39A',
          300: '#C38D67',
          400: '#B27C56',
          500: '#9B6844',
          600: '#7D5336',
          700: '#5E3F29',
          800: '#3F2A1B',
          900: '#20150E',
        },
        secondary: {
          DEFAULT: '#3D465C',
          50: '#EEF0F3',
          100: '#DDE0E7',
          200: '#BBC1CF',
          300: '#99A2B7',
          400: '#77839F',
          500: '#3D465C',
          600: '#31384A',
          700: '#252A38',
          800: '#181C25',
          900: '#0C0E13',
        },
        gold: '#B27C56',
        blue: '#3D465C',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 2px 15px -3px rgba(0, 0, 0, 0.07), 0 10px 20px -2px rgba(0, 0, 0, 0.04)',
        'card': '0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03)',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'slide-down': 'slideDown 0.3s ease-out',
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
        slideDown: {
          '0%': { transform: 'translateY(-10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}

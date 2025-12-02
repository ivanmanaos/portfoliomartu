/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        lilac: '#c7b4f3',
        violet: '#9942f0',
        ink: '#141118',
        soft: '#f7f6fa'
      },
      fontFamily: {
        sans: [ 'Spline Sans', 'Noto Sans', 'sans-serif' ],
      },
      boxShadow: {
        underline: 'inset 0 -0.55em 0 0 #c7b4f3'
      },
      rotate: {
        15: '15deg',
        8: '8deg'
      }
    },
  },
  plugins: [],
};

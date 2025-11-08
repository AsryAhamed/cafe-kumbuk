/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          50: '#FDFBF7',
          100: '#FAF6EF',
          200: '#F5EDE0',
          300: '#EFE3CF',
        },
        coffee: {
          100: '#D7C8B8',
          200: '#B8967D',
          300: '#8B6F47',
          400: '#6B5335',
          500: '#4A3726',
          600: '#3A2918',
        },
        sage: {
          100: '#E8F0E8',
          200: '#C5D9C5',
          300: '#9BB89B',
          400: '#6E8F6E',
          500: '#4F6F4F',
        },
      },
      fontFamily: {
        display: ['Playfair Display', 'serif'],
        body: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
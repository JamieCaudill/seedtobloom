/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: '#d2d7cc',
        'cream-light': '#e8ebe6',
        'cream-dark': '#c4c9be',
        brown: '#5f4038',
        'brown-light': '#7a574d',
        'brown-dark': '#4a3029',
        taupe: '#616157',
      },
      fontFamily: {
        heading: ['Cormorant Garamond', 'serif'],
        body: ['Arimo', 'sans-serif'],
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },
      maxWidth: {
        '8xl': '88rem',
      },
    },
  },
  plugins: [],
}

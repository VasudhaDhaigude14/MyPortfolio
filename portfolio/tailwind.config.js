/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#FBF4E4',
        paper: '#FFFBF0',
        ink: '#3A1220',
        plum: '#5B2A6E',
        pink: '#F0489E',
        sun: '#FFD84A',
        sage: '#E6E3B5',
      },
      fontFamily: {
        serif: ['Fraunces', 'Georgia', 'serif'],
        script: ['Caveat', 'cursive'],
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        note: '4px 6px 0 rgba(58,18,32,.14)',
      },
    },
  },
  plugins: [],
}

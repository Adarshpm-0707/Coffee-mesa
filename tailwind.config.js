/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#F7F3EE',
        sand: '#E8DFD3',
        espresso: '#1C1410',
        roast: '#3B2A20',
        caramel: '#B08968',
        mist: '#8C8279',
      },
      fontFamily: {
        hero: ['"Syne"', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Outfit"', 'system-ui', '-apple-system', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      maxWidth: {
        container: '1280px',
      },
      letterSpacing: {
        eyebrow: '0.25em',
      },
    },
  },
  plugins: [],
};


/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#062F32',
        teal: '#0B6B6E',
        gold: '#C9A24B',
        mist: '#EEF3F1',
        safe: '#0E7A3D',
        danger: '#C62828',
        caution: '#B45F06',
        borderLight: '#B7CCCA',
        secondaryText: '#4E6567',
      },
      fontFamily: {
        sans: ['"Readex Pro"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      borderRadius: {
        card: '24px',
        sheet: '28px',
        nav: '36px',
      },
    },
  },
  plugins: [],
};

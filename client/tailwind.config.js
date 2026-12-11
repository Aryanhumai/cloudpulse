/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#090e17',
        panel: '#101824',
        line: '#202b3a',
        muted: '#8794a7',
        mint: '#85f0ca',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 32px rgba(133, 240, 202, 0.1)',
      },
    },
  },
  plugins: [],
};

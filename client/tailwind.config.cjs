/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        background: '#fefce8',
        foreground: '#020617',
        primary: '#0f172a',
        accent: '#f97316',
      },
      boxShadow: {
        neo: '4px 4px 0px #020617',
      },
      borderRadius: {
        neo: '0.75rem',
      },
    },
  },
  plugins: [],
};
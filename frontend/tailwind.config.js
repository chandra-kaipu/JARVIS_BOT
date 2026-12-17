/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      spacing: {
        4.5: '1.125rem',
        18: '4.5rem',
        76: '19rem',
      },
      borderRadius: {
        xs: '0.125rem',
      },
      boxShadow: {
        '2xs': '0 1px 0 0 rgb(0 0 0 / 0.05)',
        xs: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
      },
      blur: {
        xs: '4px',
      },
      backdropBlur: {
        xs: '4px',
      },
      ringWidth: {
        3: '3px',
      },
    },
  },
  plugins: [],
}

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        peach: {
          50: '#FFF5F0',
          100: '#FFE8DD',
          200: '#FFDDC7',
          300: '#FFB090',
          400: '#FFA776',
          500: '#FF8C5A',
        }
      }
    },
  },
  plugins: [],
}

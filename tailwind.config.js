/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'resi-green-dark': '#4D7C6B',
        'resi-green-light': '#D4DFDB',
        'resi-bg-gradient-start': '#E0F1E2',
        'resi-bg-gradient-end': '#9CB7A5'
      }
    }
  },
  plugins: []
}

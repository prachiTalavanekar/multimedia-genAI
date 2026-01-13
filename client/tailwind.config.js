/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#090040',
        secondary: '#471396',
        light: '#ffffff',
        dark: '#000000',
        border: '#471396', // Border color for border-border utility
      },
      backgroundImage: {
        'gradient-primary': 'linear-gradient(135deg, #090040 0%, #471396 100%)',
        'gradient-secondary': 'linear-gradient(135deg, #471396 0%, #090040 100%)',
      },
      boxShadow: {
        'glass': '0 8px 32px 0 rgba(31, 38, 135, 0.37)',
      },
      backdropBlur: {
        'glass': '4px',
      }
    },
  },
  plugins: [],
}

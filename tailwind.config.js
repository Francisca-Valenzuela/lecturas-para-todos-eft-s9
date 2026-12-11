/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Tokens semánticos: todos los pares texto/fondo usados superan 4.5:1
        brand: { 50: '#ecf6f3', 100: '#d3ebe5', 600: '#14705f', 700: '#0f5a4d', 900: '#0a3a32' },
        accent: { 100: '#fdf0d5', 700: '#8a5a00' },
        surface: '#faf8f4',
      },
      fontFamily: {
        display: ['Georgia', 'Cambria', 'Times New Roman', 'serif'],
      },
    },
  },
  plugins: [],
}
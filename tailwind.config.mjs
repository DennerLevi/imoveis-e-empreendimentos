/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        carvao: '#171717',
        areia: '#D7C4A3',
        'dourado-fosco': '#A9854E',
        marfim: '#F7F3EB',
      },
      fontFamily: {
        serif: ['Bodoni Moda', 'Georgia', 'serif'],
        sans: ['IBM Plex Sans', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
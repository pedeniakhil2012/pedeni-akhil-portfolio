/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          bg: '#111111',
          surface: '#1C1C1C',
          gold: '#D9A441',
          'gold-light': '#E5B85C',
          'gold-glow': 'rgba(217, 164, 65, 0.25)',
          text: '#FFFFFF',
          muted: '#A0A0A0',
          border: 'rgba(217, 164, 65, 0.15)'
        }
      },
      fontFamily: {
        sans: ['Cinzel', 'Playfair Display', 'Outfit', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
        heading: ['Cinzel', 'serif'],
        mono: ['Fira Code', 'monospace']
      },
      boxShadow: {
        'gold-glow': '0 0 40px rgba(217, 164, 65, 0.25)',
        'gold-card': '0 20px 50px rgba(0, 0, 0, 0.8), 0 0 30px rgba(217, 164, 65, 0.1)'
      }
    },
  },
  plugins: [],
}

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brandGold: '#F59E0B',
        brandDark: '#0B0F19',
        brandCard: '#131A2A',
      }
    },
  },
  plugins: [],
}
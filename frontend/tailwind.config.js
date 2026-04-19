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
          400: '#818cf8',
          500: '#6366f1',
          600: '#4f46e5',
        },
        dark: {
          bg: '#0f172a',
        },
        glass: {
          bg: 'rgba(30, 41, 59, 0.7)',
          border: 'rgba(255, 255, 255, 0.1)',
        },
        danger: {
          400: '#f87171',
          500: '#ef4444',
        },
        success: {
          400: '#34d399',
          500: '#10b981',
        }
      }
    },
  },
  plugins: [],
}

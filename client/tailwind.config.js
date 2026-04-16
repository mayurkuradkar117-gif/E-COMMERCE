/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#3b82f6',
          dark: '#2563eb',
        },
        dark: {
          DEFAULT: '#0f172a',
          lighter: '#1e293b',
        }
      },
      glass: {
        background: 'rgba(255, 255, 255, 0.05)',
        backdropBlur: '12px',
        border: '1px solid rgba(255, 255, 255, 0.1)',
      }
    },
  },
  plugins: [],
}

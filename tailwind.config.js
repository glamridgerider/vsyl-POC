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
          DEFAULT: '#0F172A',
          light: '#1E293B'
        },
        secondary: {
          DEFAULT: '#64748B',
          light: '#94A3B8'
        },
        accent: {
          DEFAULT: '#3B82F6',
          light: '#60A5FA'
        }
      },
      spacing: {
        '18': '4.5rem',
        '112': '28rem',
        '128': '32rem',
      },
      screens: {
        'xs': '475px',
      }
    },
  },
  plugins: [],
}

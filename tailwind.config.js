/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      screens: {
        '2xl': '1440px',
      },
      fontFamily: {
        'roboto': ['Roboto', 'sans-serif'],
      },
      opacity: {
        '48': '0.48',
      },
      keyframes: {
        'scale-pulse': {
          '0%, 100%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.02)' },
        }
      },
      animation: {
        'scale-pulse': 'scale-pulse 2s ease-in-out infinite',
      }
    },
  },
  plugins: [],
}
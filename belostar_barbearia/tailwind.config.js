/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        luxury: {
          gold: {
            light: '#D6E2F0',
            DEFAULT: '#8EA9C1',
            dark: '#5C7892',
          },
          charcoal: {
            light: '#27384A',
            DEFAULT: '#172534',
            dark: '#101B28',
            black: '#090F16',
          },
          accent: {
            light: '#F8F6F2',
            DEFAULT: '#F0EBE1',
          }
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Cinzel', 'serif'],
      },
    },
  },
  plugins: [],
}

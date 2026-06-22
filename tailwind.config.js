/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        forest: '#1D4734',
        taupe: '#D4C4BA',
        rose: '#CAA9A3',
        slate: '#849FA8',
        terracotta: '#E09B6B',
        mist: '#E4E8E3',
        ink: '#0F1F17',
      },
      fontFamily: {
        display: ['"Clash Display"', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      borderRadius: {
        blob: '4rem',
      },
    },
  },
  plugins: [],
}

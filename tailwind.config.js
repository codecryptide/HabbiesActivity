/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: '#FFF7EC',
        card: '#FFFFFF',
        soft: '#FFEDE4',
        peach: '#FFD1B8',
        blush: '#FAD4DF',
        berry: {
          DEFAULT: '#C84B6B',
          dark: '#96304B',
          light: '#E36A88',
        },
        gold: {
          DEFAULT: '#E9AE42',
          soft: '#FFF1CC',
          dark: '#B87E1A',
        },
        mint: {
          DEFAULT: '#6AB894',
          soft: '#E4F6EC',
          dark: '#428B69',
        },
        sky: {
          DEFAULT: '#92B4E8',
          soft: '#EAF2FF',
          dark: '#5E84C2',
        },
        cocoa: '#4A352F',
        muted: '#7C6057',
        line: '#F0DDD0',
      },
      fontFamily: {
        display: ['"Fredoka"', 'ui-rounded', 'system-ui', 'sans-serif'],
        sans: ['"Nunito"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        'hab-sm': '16px',
        'hab': '24px',
        'hab-lg': '32px',
      },
    },
  },
  plugins: [],
};

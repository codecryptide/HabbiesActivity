/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: '#FAF9F5',
        ink: '#16192C',
        slateink: '#4F556E',
        matcha: {
          DEFAULT: '#10B981',
          soft: '#D9F9EC',
          deep: '#047857',
        },
        butter: {
          DEFAULT: '#FFD23F',
          soft: '#FFF6D1',
        },
        tangerine: {
          DEFAULT: '#FF6B35',
          soft: '#FFE4D9',
          deep: '#D94B1A',
        },
        cobalt: {
          DEFAULT: '#2563EB',
          soft: '#DBEAFE',
          deep: '#1D4ED8',
        },
        lilac: {
          DEFAULT: '#A78BFA',
          soft: '#EFE9FF',
        },
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"Space Mono"', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
};

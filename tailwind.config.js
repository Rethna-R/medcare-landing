/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          purple: '#6C5CE7',
          purpleDark: '#4A3AC7',
          purpleDeep: '#2E1F6B',
          pink: '#FDEBF3',
          pinkDeep: '#F7D3E4',
          ink: '#14142B',
          footer: '#0D0B1F',
          muted: '#6E7191',
        },
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
      },
      boxShadow: {
        card: '0 10px 30px -10px rgba(20, 20, 43, 0.12)',
        soft: '0 4px 20px -4px rgba(108, 92, 231, 0.25)',
      },
      borderRadius: {
        xl2: '1.25rem',
      },
    },
  },
  plugins: [],
}

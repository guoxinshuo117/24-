/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        serifcn: ['Noto Serif SC', 'Source Han Serif SC', 'Songti SC', 'serif'],
        calligraphy: ['Ma Shan Zheng', 'cursive'],
        latin: ['Cormorant Garamond', 'EB Garamond', 'serif']
      },
      boxShadow: {
        ink: '0 28px 80px rgba(48, 42, 30, 0.14)',
        glow: '0 18px 60px color-mix(in srgb, var(--season-primary) 24%, transparent)'
      }
    }
  },
  plugins: []
};

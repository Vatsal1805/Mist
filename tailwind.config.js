/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'var(--color-bg)',
        surface: 'var(--color-surface)',
        deep: 'var(--color-deep)',
        spice: 'var(--color-spice)',
        burnt: 'var(--color-burnt)',
        muted: 'var(--color-muted)',
        border: 'var(--color-border)',
        gold: 'var(--color-gold)',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'serif'],
        sans: ['"DM Sans"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

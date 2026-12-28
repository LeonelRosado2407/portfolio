/** @type {import('tailwindcss').Config} */
const withAlpha = (name) => `rgb(var(--${name}) / <alpha-value>)`

export default {
  darkMode: 'class',
  content: [
    './index.html',
    './src/**/*.{vue,js,ts}',
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Bricolage Grotesque"', 'sans-serif'],
        body: ['"Instrument Sans"', 'sans-serif'],
      },
      colors: {
        accent: {
          DEFAULT: withAlpha('accent'),
          dark: withAlpha('accent-dark'),
          // Button fill: darker than text accent in dark mode so white labels pass AA
          fill: withAlpha('accent-fill'),
        },
        ink: {
          DEFAULT: withAlpha('ink'),
          2: withAlpha('ink-2'),
          3: withAlpha('ink-3'),
        },
        paper: {
          DEFAULT: withAlpha('paper'),
          2: withAlpha('paper-2'),
        },
        sign: {
          DEFAULT: withAlpha('sign'),
          ink: withAlpha('sign-ink'),
        },
        pv: {
          bg: withAlpha('pv-bg'),
          ink: withAlpha('pv-ink'),
          brand: withAlpha('pv-brand'),
          'on-brand': withAlpha('pv-on-brand'),
        },
        // Projects section + footer: stay dark in both themes
        surface: {
          DEFAULT: withAlpha('surface'),
          2: withAlpha('surface-2'),
          3: withAlpha('surface-3'),
        },
        'on-surface': withAlpha('on-surface'),
      },
    },
  },
  plugins: [],
}

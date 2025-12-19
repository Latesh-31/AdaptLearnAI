/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      colors: {
        brand: {
          50: '#f0f3ff',
          100: '#e6ebff',
          200: '#c7d5ff',
          300: '#a8bfff',
          400: '#6a95ff',
          500: '#5e6ad2',
          600: '#4f5aa5',
          700: '#3d447d',
          800: '#2b2e55',
          900: '#19182d',
        },
        gray: {
          50: '#fafafa',
          100: '#f5f5f5',
          150: '#f0f0f0',
          200: '#e5e5e5',
          300: '#d4d4d4',
          400: '#a3a3a3',
          500: '#737373',
          600: '#525252',
          700: '#404040',
          800: '#262626',
          900: '#171717',
        },
      },
      spacing: {
        '4.5': '1.125rem',
      },
      fontSize: {
        '2xs': '0.6875rem',
      },
      letterSpacing: {
        tight: '-0.02em',
        tighter: '-0.03em',
      },
      boxShadow: {
        xs: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
        'focus-ring': '0 0 0 3px rgba(94, 106, 210, 0.1)',
      },
    },
  },
  plugins: [],
};

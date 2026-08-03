/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        accent: {
          50: '#eaf2fc',
          100: '#cde2fb',
          400: '#3987e5',
          500: '#2a78d6',
          600: '#1c5cab',
          700: '#184f95',
        },
        good: '#0ca30c',
        warning: '#fab219',
        critical: '#d03b3b',
        ink: {
          primary: '#0b0b0b',
          secondary: '#52514e',
          muted: '#898781',
        },
      },
      fontFamily: {
        sans: ['system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
      animation: {
        fadeIn: 'fadeIn 150ms ease-in',
      },
    },
  },
  plugins: [],
}

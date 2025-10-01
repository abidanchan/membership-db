/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: 'var(--color-primary-50, #f0f7ff)',
          100: 'var(--color-primary-100, #e0f1ff)',
          200: 'var(--color-primary-200, #b9e3ff)',
          300: 'var(--color-primary-300, #7dcfff)',
          400: 'var(--color-primary-400, #5ac1ee)',
          500: 'var(--color-primary-500, #174265)',
          600: 'var(--color-primary-600, #174265)',
          700: 'var(--color-primary-700, #174265)',
          800: 'var(--color-primary-800, #174265)',
          900: 'var(--color-primary-900, #174265)',
          DEFAULT: 'var(--color-primary, #174265)',
        },
        secondary: {
          50: 'var(--color-secondary-50, #f0f9ff)',
          100: 'var(--color-secondary-100, #e0f7ff)',
          200: 'var(--color-secondary-200, #b9efff)',
          300: 'var(--color-secondary-300, #7de7ff)',
          400: 'var(--color-secondary-400, #5ac1ee)',
          500: 'var(--color-secondary-500, #5ac1ee)',
          600: 'var(--color-secondary-600, #38a3d1)',
          700: 'var(--color-secondary-700, #2b89b3)',
          800: 'var(--color-secondary-800, #236f95)',
          900: 'var(--color-secondary-900, #1d5a7a)',
          DEFAULT: 'var(--color-secondary, #5ac1ee)',
        },
        accent: {
          50: '#fef2f2',
          100: '#fee2e2',
          200: '#fecaca',
          300: '#fca5a5',
          400: '#f87171',
          500: '#ef4444',
          600: '#dc2626',
          700: '#b91c1c',
          800: '#991b1b',
          900: '#7f1d1d',
        },
      },
      fontFamily: {
        sans: ['Open Sans', 'sans-serif'],
        heading: ['Montserrat', 'sans-serif'],
        handwriting: ['Caveat', 'cursive'],
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-in': 'slideIn 0.3s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideIn: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
  ],
};

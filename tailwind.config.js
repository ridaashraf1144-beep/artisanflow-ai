/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        serif: ['"Fraunces"', 'Georgia', 'serif'],
      },
      colors: {
        // Deep charcoal/slate base
        ink: {
          50: '#f6f7f8',
          100: '#eceef1',
          200: '#d4d9e0',
          300: '#aeb7c4',
          400: '#818fa3',
          500: '#5f6f87',
          600: '#4b586e',
          700: '#3e485a',
          800: '#2a3240',
          900: '#1b212c',
          950: '#10151d',
        },
        // Rich emerald accent (extended; core emerald still available)
        emerald550: '#0d9467',
        // Maroon accent
        maroon: {
          50: '#fdf3f3',
          100: '#fbe4e5',
          200: '#f6cdd0',
          300: '#eda8ae',
          400: '#e07781',
          500: '#cf4d5b',
          600: '#b83848',
          700: '#982c3b',
          800: '#7d2836',
          900: '#672733',
          950: '#3a0f16',
        },
      },
      boxShadow: {
        card: '0 1px 2px rgba(16, 21, 29, 0.04), 0 8px 24px -8px rgba(16, 21, 29, 0.12)',
        lift: '0 2px 4px rgba(16, 21, 29, 0.06), 0 16px 40px -12px rgba(16, 21, 29, 0.18)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(14px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-400px 0' },
          '100%': { backgroundPosition: '400px 0' },
        },
        'pulse-ring': {
          '0%': { boxShadow: '0 0 0 0 rgba(16, 185, 129, 0.35)' },
          '70%': { boxShadow: '0 0 0 10px rgba(16, 185, 129, 0)' },
          '100%': { boxShadow: '0 0 0 0 rgba(16, 185, 129, 0)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.5s ease-out both',
        shimmer: 'shimmer 1.8s linear infinite',
        'pulse-ring': 'pulse-ring 1.6s ease-out infinite',
      },
    },
  },
  plugins: [],
};

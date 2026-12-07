import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Palette matched to bensync.com
        brand: {
          green: '#1f8a5b',
          'green-dark': '#16714a',
          'green-light': '#e8f3ed',
          'green-border': '#bfe0cd',
          accent: '#7fd6a8',
          navy: '#0b2138',
          'navy-2': '#0f2a47',
        },
        ink: {
          900: '#0b2138',
          800: '#0f2a47',
          700: '#444a4e',
          600: '#5c6368',
          500: '#6b7276',
          400: '#8b9296',
          300: '#c9d1d8',
          200: '#e0e4e6',
          100: '#f2f4f5',
          50: '#fafbfc',
        },
      },
      fontFamily: {
        // Google Sans Flex, matching bensync.com (loaded in app/layout.tsx)
        sans: [
          '"Google Sans Flex"', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto',
          '"Helvetica Neue"', 'Arial', 'sans-serif',
        ],
        display: [
          '"Google Sans Flex"', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto',
          '"Helvetica Neue"', 'Arial', 'sans-serif',
        ],
      },
      fontSize: {
        '4.5xl': ['2.5rem', { lineHeight: '1.12' }],
        '5xl': ['3rem', { lineHeight: '1.08' }],
        '5.5xl': ['3.5rem', { lineHeight: '1.06' }],
        '6xl': ['4rem', { lineHeight: '1.04' }],
      },
      maxWidth: {
        'article': '42rem',
      },
    },
  },
  plugins: [],
};
export default config;

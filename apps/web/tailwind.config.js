/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/features/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        duo: {
          green: '#58cc02',
          'green-dark': '#46a302',
          'green-light': '#8ee000',
          blue: '#1cb0f6',
          'blue-dark': '#1899d6',
          red: '#ff4b4b',
          'red-dark': '#ea2b2b',
          yellow: '#ffc800',
          'yellow-dark': '#e5a500',
          gray: '#e5e5e5',
          'gray-dark': '#777777',
          'gray-light': '#f7f7f7',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'sans-serif'],
      },
      boxShadow: {
        duo: '0 4px 0 0 rgba(0, 0, 0, 0.2)',
        'duo-green': '0 4px 0 0 #46a302',
        'duo-blue': '0 4px 0 0 #1899d6',
        'duo-red': '0 4px 0 0 #ea2b2b',
        'duo-yellow': '0 4px 0 0 #e5a500',
      },
    },
  },
  plugins: [],
};

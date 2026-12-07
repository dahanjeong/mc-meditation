/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/app/**/*.{ts,tsx}',
    './src/components/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#F5F0E8',
          100: '#E8E0D0',
          200: '#D4C8A8',
          300: '#BFAF80',
          400: '#A89658',
          500: '#7BA68E',
          600: '#5C8468',
          700: '#3D6242',
          800: '#1E401C',
          900: '#0D200E',
        },
        secondary: {
          50: '#F0ECF7',
          100: '#E0D8EF',
          200: '#C2B3DF',
          300: '#A89BC9',
          400: '#8E7BB5',
          500: '#745BA1',
          600: '#5A4180',
          700: '#402D5F',
          800: '#261A3E',
          900: '#0C061C',
        },
        accent: {
          50: '#FDF0E8',
          100: '#FBE0D0',
          200: '#F7C2A0',
          300: '#F3A470',
          400: '#C9876C',
          500: '#A66D50',
          600: '#835538',
          700: '#5F3D24',
          800: '#3C2614',
          900: '#1A1008',
        },
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#3bbb82',
          light: '#23936a',
          dark: '#16a57a',
        },
        brand: {
          green: '#2FA84F',
          blue: '#155AA8',
        },
        accent: '#C9972B',
        cream: '#F7F8F2',
        borderlight: '#D6E7D9',
        ink: '#10241C',
        field: '#DDEEDB',
        clay: '#A35F2A',
      },
      fontFamily: {
        heading: ['Lexend', 'sans-serif'],
        body: ['"Source Sans 3"', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

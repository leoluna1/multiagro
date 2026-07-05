/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#18794E',
          light: '#34D399',
          dark: '#0B3D2E',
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

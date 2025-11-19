/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        'violent-blue': '#3A6BFF',
      },
      fontFamily: {
        'switzer': ['Switzer', 'sans-serif'],
        'khand': ['Khand', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

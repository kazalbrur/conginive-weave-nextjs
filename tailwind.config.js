/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        'sora': ['Sora', 'system-ui', 'sans-serif'],
        'manrope': ['Manrope', 'system-ui', 'sans-serif'],
        'dm-sans': ['DM Sans', 'system-ui', 'sans-serif'],
        'plus-jakarta': ['Plus Jakarta Sans', 'system-ui', 'sans-serif'],
      },
      colors: {
        'ai-purple': '#8258C8',
        'ai-blue': '#6766C8', 
        'ai-cyan': '#2C84C8',
        'ai-teal': '#45D0BD',
        'ai-light-blue': '#44B6E9',
        'ai-dark': '#1F1F1F',
      },
      backgroundImage: {
        'gradient-btn-1': 'linear-gradient(102deg, #8258C8 0.77%, #6766C8 32.11%, #2C84C8 100.27%)',
        'gradient-3': 'linear-gradient(113deg, #45D0BD 2.7%, #44B6E9 98.55%)',
        'black-bg': 'linear-gradient(151deg, #542F2F 1.5%, #111 44.85%)',
      }
    },
  },
  plugins: [],
}
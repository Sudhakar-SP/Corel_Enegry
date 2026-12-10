/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#FAF6EE', // warm cream
        beige: '#EFE7D6', // light beige
        sage: { DEFAULT: '#9DB096', light: '#E3EAE0' }, // sage green
        forest: '#1E3B2C', // forest green
        gold: '#B8975A', // subtle gold accent
        bronze: '#7A5F28', // darker gold for small text on light backgrounds
        ink: '#2A332D',
      },
      fontFamily: {
        serif: ['Lora', 'Georgia', 'serif'],
        sans: ['"Nunito Sans"', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: '#1C2333',
        signal: {
          DEFAULT: '#3454D1',
          dark: '#25379C',
          light: '#EEF1FC',
        },
        match: {
          DEFAULT: '#F4A300',
          light: '#FFF4DE',
        },
        success: '#2E9E6F',
        danger: '#E4572E',
        paper: '#F7F7F5',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

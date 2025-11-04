/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        cosmic: {
          50: "#f6f7fb",
          100: "#eaeef9",
          500: "#6b3be6",
          700: "#3e1f8f"
        }
      }
    }
  },
  plugins: []
};


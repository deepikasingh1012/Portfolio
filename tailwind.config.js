/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}", // Scan all React files
    "./public/index.html",        // Include index.html too
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "sans-serif"], // Clean Google font (optional)
      },
      colors: {
        brand: {
          light: "#60a5fa", // light blue
          DEFAULT: "#2563eb", // main blue
          dark: "#1e40af", // darker blue
        },
      },
    },
  },
  darkMode: "class", // Enable dark mode (controlled by "dark" class)
  plugins: [],
};

/** @type {import('tailwindcss').Config} */
module.exports = {
  // 🔹 Specify all files Tailwind should scan for class names
  content: [
    "./src/**/*.{js,ts,jsx,tsx}", // all React/TypeScript components
    "./public/index.html",         // public HTML
  ],
  theme: {
    extend: {
      // 🔹 Optional: extend colors, fonts, spacing, etc.
      colors: {
        primary: "#7C3AED", // example custom color
        secondary: "#F472B6",
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui"],
      },
    },
  },
  plugins: [
    // 🔹 Optional: you can add official plugins here, like forms, typography, etc.
    // require('@tailwindcss/forms'),
  ],
};

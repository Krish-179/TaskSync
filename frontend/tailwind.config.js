/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#14171A",
        smoke: "#6E7378",
        copper: "#B5754A",
        bone: "#F6F4F0",
        surface: "#FFFFFF",
        border: "#E9E5DD",
        textPrimary: "#15171A",
        textSecondary: "#8B877F",
        success: "#506E5A",
        error: "#8E4334",
      },
      fontFamily: {
        // Swap these for whatever you load in index.html — see notes in App.jsx
        serif: ["'Fraunces'", "ui-serif", "Georgia", "serif"],
        sans: ["'Inter'", "ui-sans-serif", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

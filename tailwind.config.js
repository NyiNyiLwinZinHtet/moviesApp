/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  darkMode: "class", // enable manual dark/light theme toggle
  theme: {
    extend: {
      colors: {
        light: "#F2F2F2", // light background
        dark: "#0f0D23",  // dark background
        primary: "#151312", // primary text color
        secondary: "#A8B5DB", // secondary text / icons
      },
    },
  },
  plugins: [],
};

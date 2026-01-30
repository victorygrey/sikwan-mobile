/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./App.{js,jsx,ts,tsx}", "./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: "#4f46e5",
        secondary: "#475569",
        accent: "#3b82f6",
        success: "#10b981",
        error: "#f43f5e",
        warning: "#f59e0b",
      },
      borderRadius: {
        "1.5xl": "12px",
        "3xl": "24px",
        "4xl": "32px",
      },
    },
  },
  plugins: [],
};

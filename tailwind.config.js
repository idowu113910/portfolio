/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      keyframes: {
        glow: {
          "0%, 100%": { boxShadow: "0 0 20px rgba(103,65,237,0.3)" },
          "50%": { boxShadow: "0 0 40px rgba(103,65,237,0.6)" },
        },
      },
      animation: {
        glow: "glow 5s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

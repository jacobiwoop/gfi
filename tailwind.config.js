/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./context/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        gfi: {
          blue: "#1e3a8a", // Adjust based on your logo/brand
          green: "#10b981", // Adjust based on your logo/brand
          leafGreen: "#10b981", // Alias
          darkGreen: "#064e3b",
          red: "#ef4444",
          redAccent: "#ef4444",
        },
      },
      animation: {
        blob: "blob 7s infinite",
        "spin-slow": "spin 12s linear infinite",
        "bounce-slow": "bounce 3s infinite",
        "fade-in-up": "fadeInUp 0.8s ease-out forwards",
        "fade-in-right":
          "fadeInRight 1s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        scroll: "scroll 60s linear infinite",
      },
      keyframes: {
        blob: {
          "0%": {
            transform: "translate(0px, 0px) scale(1)",
          },
          "33%": {
            transform: "translate(30px, -50px) scale(1.1)",
          },
          "66%": {
            transform: "translate(-20px, 20px) scale(0.9)",
          },
          "100%": {
            transform: "translate(0px, 0px) scale(1)",
          },
        },
        fadeInUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeInRight: {
          "0%": { opacity: "0", transform: "translateX(30px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        scroll: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
    },
  },
  plugins: [],
};

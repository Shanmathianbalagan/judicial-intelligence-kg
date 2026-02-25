/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#edf9f4",
          100: "#d4f1e3",
          300: "#7cd9ae",
          500: "#119c6f",
          700: "#0f7354"
        },
        ink: {
          900: "#0f1c2e"
        }
      },
      fontFamily: {
        sans: ["Manrope", "Segoe UI", "Tahoma", "sans-serif"]
      },
      boxShadow: {
        panel: "0 12px 35px -16px rgba(15, 28, 46, 0.35)"
      },
      keyframes: {
        floatIn: {
          "0%": { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" }
        }
      },
      animation: {
        floatIn: "floatIn 450ms ease-out"
      }
    }
  },
  plugins: []
};

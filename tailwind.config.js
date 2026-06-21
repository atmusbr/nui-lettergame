/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{vue,js,ts,jsx,tsx}"],
  // `visible` aparece no style.css original (match de palavra na fonte); como o
  // template reconstruído não usa essa utility, garante-se via safelist —
  // o Tailwind a ordena na posição natural (após pointer-events, antes de position).
  safelist: ["visible"],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          "Manrope",
          "ui-sans-serif",
          "system-ui",
          "sans-serif",
          '"Apple Color Emoji"',
          '"Segoe UI Emoji"',
          '"Segoe UI Symbol"',
          '"Noto Color Emoji"',
        ],
      },
      // Cores de tema como string `rgb(var(--x))` SEM <alpha-value> → utility base
      // limpa (`stroke:rgb(var(--main))`), com modificador de opacidade ainda
      // funcionando (`bg-main/30` → `rgb(var(--main) / .3)`).
      colors: {
        main: "rgb(var(--main))",
        mainText: "rgb(var(--mainText))",
        mainHover: "rgb(var(--mainHover))",
        from: "rgb(var(--from))",
        to: "rgb(var(--to))",
      },
      backgroundImage: {
        default:
          "linear-gradient(to bottom right, rgb(var(--from) / var(--tw-bg-opacity, 0.9)), rgb(var(--to) / var(--tw-bg-opacity, 0.9)))",
      },
      // Bundle usa border-width base de 0.0625rem (`.border{border-width:.0625rem}`).
      borderWidth: {
        DEFAULT: "0.0625rem",
      },
    },
  },
  plugins: [],
};

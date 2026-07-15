import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        marvix: {
          navy: "#08255e",
          "navy-deep": "#04132f",
          "navy-soft": "#0e3075",
          blue: "#1b5fea",
          "blue-soft": "#a4bff7",
          green: "#52b575",
          "green-soft": "#bae1c8",
          gray: "#6b7c9e",
          surface: "#f6f8fc",
        },
      },
      fontFamily: {
        sans: ["Google Sans Flex", "Inter", "system-ui", "-apple-system", "sans-serif"],
      },
      borderRadius: {
        lg: "20px",
      },
      keyframes: {
        grow: {
          from: { transform: "scaleY(0)" },
          to: { transform: "scaleY(1)" },
        },
        floaty: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
      animation: {
        grow: "grow 1.1s cubic-bezier(0.22, 1, 0.36, 1) both",
        floaty: "floaty 5s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;

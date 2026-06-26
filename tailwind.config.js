export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#0072bb",
          dark:    "#005a96",
          light:   "#e6f1fb",
        },
      },
      fontFamily: {
        ui:    ["Inter", "ui-sans-serif", "system-ui", "-apple-system", "sans-serif"],
        serif: ["Georgia", "Times New Roman", "serif"],
      },
      maxWidth: {
        app: "72rem", // 1152px — max-w-6xl alias semántico
      },
      borderRadius: {
        card: "0.75rem", // 12px
        pill: "9999px",
      },
    },
  },
  plugins: [],
};

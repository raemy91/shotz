// Donkere huisstijl (kleuren, lettertypes en vormen zoals wucares.com).
// De grijstinten zijn omgedraaid: "gray-900" is nu de lichte tekstkleur, "gray-50" een donker vlak.
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        page: "#1e1e1e",
        card: "#1b1a1c",
        inner: "#222123",
        cream: "#ecebe1",
        white: "#ecebe1",
        gray: {
          50: "#222123", 100: "#2a292b", 200: "#2e2d30", 300: "#3a393c", 400: "#7b7a76",
          500: "#9a9993", 600: "#b6b5ad", 700: "#d3d2c9", 800: "#e2e1d8", 900: "#ecebe1",
        },
        violet: {
          50: "#2c2430", 300: "#6e4d82", 400: "#8b5fa3", 500: "#8b5fa3",
        },
        amber: { 50: "#2e2618", 800: "#e8c48a" },
        red: { 50: "#3a2023", 500: "#e5484d", 600: "#f08a8d" },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        title: ['"Bricolage Grotesque"', "sans-serif"],
        display: ["Oswald", '"Barlow Condensed"', "sans-serif"],
      },
    },
  },
  plugins: [],
};

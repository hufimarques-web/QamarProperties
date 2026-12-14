module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  presets: [require("@relume_io/relume-tailwind")],
  theme: {
    extend: {
      colors: {
        // Paleta da marca Qamar (60 · 30 · 10)
        mocha: "#221A16",
        camurca: "#4E3D33",
        taupe: "#A89482",
        leite: "#F5F0EA",
        rose: { DEFAULT: "#D2A98A", deep: "#93664C", video: "#E4BA9E" },
        // o "preto" do site passa a ser o Mocha
        black: "#221A16",
        // cinzentos do site, em tons quentes da paleta (texto corrido em camurça)
        neutral: {
          50: "#FAF7F3",
          100: "#F5F0EA",
          200: "#E8DFD6",
          300: "#D6C8BB",
          400: "#A89482",
          500: "#7A6656",
          600: "#4E3D33",
          700: "#43342C",
          800: "#2F2520",
          900: "#221A16",
          950: "#1A1411",
        },
        navy: { DEFAULT: "#4E3D33", light: "#A89482", deep: "#221A16" },
        gold: { DEFAULT: "#D2A98A", light: "#E4BA9E" },
        cream: "#F5F0EA",
        ink: "#221A16",
        muted: "#7A6656",
      },
      fontFamily: {
        display: ["var(--font-serif)", "Georgia", "serif"],
        body: ["var(--font-sans)", "system-ui", "sans-serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
    },
  },
};

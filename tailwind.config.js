module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    extend: {},
  },
  plugins: [require('daisyui')],
  daisyui: {
    themes: [
      {
        fast: {
          // Azul de destaque da marca
          primary: "#2AA0FF",
          secondary: "#0EA5E9",
          accent: "#22D3EE",
          // Fundo principal (navy) da marca
          neutral: "#0D2B45",
          "base-100": "#FFFFFF",
          "base-200": "#0F2E4D",
          "base-300": "#0A2238",
          info: "#38BDF8",
          success: "#22C55E",
          warning: "#F59E0B",
          error: "#EF4444",
        },
      },
      "light",
      "dark",
    ],
    // Tema ativo padrão
    theme: "fast",
  },
}

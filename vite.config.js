import { defineConfig } from "vite";

export default defineConfig({
  appType: "mpa",
  build: {
    rollupOptions: {
      input: [
        "index.html",
        "vuelo.html",
        "anomalias.html",
        "senas.html",
        "pitch-dynamics.html",
        "cropilot.html",
      ],
    },
  },
});

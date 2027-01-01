import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

// En GitHub Actions, GITHUB_REPOSITORY contiene "propietario/repositorio".
// Esto permite generar automáticamente el prefijo correcto para GitHub Pages.
// En desarrollo local y en Render se mantiene la raíz "/".
const repositoryName = process.env.GITHUB_REPOSITORY?.split("/")[1];
const base = repositoryName ? `/${repositoryName}/` : "/";

export default defineConfig({
  base,
  plugins: [react()],

  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base "./" para que el sitio funcione en cualquier ruta del hosting estático.
export default defineConfig({
  base: "./",
  plugins: [react()],
});

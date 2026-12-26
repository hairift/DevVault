import { defineConfig } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import react from "@vitejs/plugin-react";
import tailwind from "@tailwindcss/vite";
export default defineConfig({
  define: { global: "globalThis" },
  plugins: [tailwind(), tanstackStart(), react()],
  worker: { format: "es" },
});

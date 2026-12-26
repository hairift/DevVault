import { defineConfig } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import react from "@vitejs/plugin-react";
import tailwind from "@tailwindcss/vite";
export default defineConfig({
  define: { global: "globalThis" },
  // Impor pekerja baru terdeteksi saat proses pertama dan bisa memicu
  // pemuatan ulang editor di server pengembangan.
  optimizeDeps: {
    include: [
      "convert-units",
      "diff",
      "html-entities",
      "html-tags",
      "marked",
      "mime-db",
      "prettier/plugins/babel",
      "prettier/plugins/estree",
      "prettier/plugins/html",
      "prettier/plugins/postcss",
      "prettier/plugins/typescript",
      "prettier/standalone",
      "specificity",
      "sql-formatter",
      "statuses",
      "ajv",
      "cron-parser",
      "fast-xml-parser",
      "luxon",
      "papaparse",
      "tinycolor2",
      "yaml",
    ],
  },
  plugins: [tailwind(), tanstackStart(), react()],
  worker: { format: "es" },
});

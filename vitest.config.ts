import { defineConfig } from "vitest/config";
export default defineConfig({
  test: {
    include: ["tests/**/*.test.{ts,tsx}"],
    testTimeout: 20000,
    coverage: {
      provider: "v8",
      include: ["src/fitur/*.ts"],
      exclude: ["src/fitur/daftar.ts"],
      thresholds: { lines: 80 },
    },
  },
});

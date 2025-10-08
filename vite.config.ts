/// <reference types="vitest" />
import { defineConfig } from "vite";
import { reactRouter } from "@react-router/dev/vite";
import tailwindcss from "@tailwindcss/vite";
import tsconfigPaths from "vite-tsconfig-paths";

export default defineConfig({
  plugins: [
    tailwindcss(),
    reactRouter(),
    tsconfigPaths(),
  ],
  test: {
    globals: true,
    environment: "jsdom",
    setupFiles: "./app/setupTests.ts",
    include: [
      "app/tests/unit/**/*.test.ts",
      "app/tests/feature/**/*.test.ts"
    ],
    exclude: [
      "app/tests/e2e/**",
      "node_modules",
      "dist"
    ]
  },
});

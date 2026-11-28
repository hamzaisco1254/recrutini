import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

/**
 * Tests cover the scoring layer of the Assessment Center: pure functions with
 * no database and no browser. "server-only" is a build-time guard that throws
 * outside a server bundle, so it is swapped for an empty module here.
 */
export default defineConfig({
  test: { include: ["src/**/*.test.ts"], environment: "node" },
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
      "server-only": fileURLToPath(new URL("./src/assessments/__tests__/server-only-stub.ts", import.meta.url)),
    },
  },
});

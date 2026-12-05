import { defineConfig } from "vitest/config";

// Read-only tests against a deployed API (no Docker, no test database).
export default defineConfig({
  test: {
    include: ["__tests__/post-deployment/**/*.test.js"],
    testTimeout: 60_000,
    threads: false,
  },
});

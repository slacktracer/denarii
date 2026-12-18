import prettier from "eslint-config-prettier";
import boundaries from "eslint-plugin-boundaries";
import simpleImportSort from "eslint-plugin-simple-import-sort";
import tseslint from "typescript-eslint";

export default tseslint.config(...tseslint.configs.recommended, prettier, {
  plugins: {
    boundaries,
    "simple-import-sort": simpleImportSort,
  },
  settings: {
    "boundaries/elements": [
      { type: "domain", pattern: "src/domain", mode: "folder" },
      { type: "persistence", pattern: "src/persistence", mode: "folder" },
      { type: "httpi", pattern: "src/httpi", mode: "folder" },
    ],
    "boundaries/dependency-nodes": ["import", "dynamic-import", "export"],
  },
  rules: {
    curly: ["error", "all"],
    "simple-import-sort/imports": "error",
    "simple-import-sort/exports": "error",
    "boundaries/dependencies": [
      "error",
      {
        default: "disallow",
        rules: [
          {
            from: { type: "domain" },
            allow: {
              to: {
                type: "persistence",
                internalPath: "persistence.ts",
              },
            },
          },
          {
            from: { type: "httpi" },
            allow: {
              to: { type: "domain", internalPath: "domain.ts" },
            },
          },
          {
            from: {
              type: "httpi",
              internalPath: "create-express-application.ts",
            },
            allow: {
              to: {
                type: "persistence",
                internalPath: "connect.ts",
              },
            },
          },
          {
            from: {
              type: "httpi",
              internalPath: "session-store.ts",
            },
            allow: {
              to: {
                type: "persistence",
                internalPath: "connect.ts",
              },
            },
          },
        ],
      },
    ],
  },
});

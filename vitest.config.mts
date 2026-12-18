import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

const root = (folder: string) => fileURLToPath(new URL(folder, import.meta.url));

// Mirrors "baseUrl" in tsconfig.json for the folders that lib/ imports from.
export default defineConfig({
  resolve: {
    alias: { components: root("./components"), lib: root("./lib") },
  },
});

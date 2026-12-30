import fs from "node:fs/promises";
import { defineConfig } from "tsdown";

export default defineConfig({
  entry: [
    "src/index.ts",
    "src/agent/index.ts",
    "src/runtime/{index,vite}.ts",
    "src/page-tree.ts",
    "src/ui/*.tsx",
    "src/plugins/*.{ts,tsx}",
    "!src/plugins/*.client.{ts,tsx}",
  ],
  target: "es2023",
  format: "esm",
  dts: {
    sourcemap: false,
  },
  unbundle: true,
  exports: true,
  plugins: [
    {
      name: "raw",
      async load(id) {
        if (id.endsWith("?raw"))
          return `export default ${JSON.stringify(await fs.readFile(id.slice(0, -4), "utf8"))}`;
      },
    },
  ],
  deps: {
    onlyBundle: ["@fumadocs/cli"],
  },
});

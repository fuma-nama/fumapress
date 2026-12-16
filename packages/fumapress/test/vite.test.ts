import {
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  realpathSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { describe, expect, it, onTestFinished, vi } from "vitest";
import { build, type Plugin } from "vite";
import press from "@/vite";

const wakuPkg = realpathSync(fileURLToPath(import.meta.resolve("waku/package.json")));
const wakuRsc = path.dirname(
  realpathSync(createRequire(wakuPkg).resolve("@vitejs/plugin-rsc/package.json")),
);
const importer = fileURLToPath(new URL("../src/router/client-entry.ts", import.meta.url));

function resolveRsc(mode: "dev" | "build", source: string, from: string | undefined) {
  const plugin = press().find((item): item is Plugin => item.name === "fumapress:plugin-rsc")!;
  const hook = plugin.resolveId as { handler: (...args: unknown[]) => unknown };
  const resolve = vi.fn(async () => ({ id: "resolved" }));
  const ctx = { environment: { mode, config: { resolve: { conditions: [] } } }, resolve };
  return { result: hook.handler.call(ctx, source, from, {}), resolve };
}

describe("@vitejs/plugin-rsc", () => {
  it("resolves the copy of Waku in builds", () => {
    const { result, resolve } = resolveRsc("build", "@vitejs/plugin-rsc/browser", importer);
    expect(result).toBe(path.join(wakuRsc, "dist/browser.js"));
    expect(resolve).not.toHaveBeenCalled();
  });

  it("resolves from Waku through Vite in dev", () => {
    const { resolve } = resolveRsc("dev", "@vitejs/plugin-rsc/ssr", importer);
    expect(resolve).toHaveBeenCalledWith("@vitejs/plugin-rsc/ssr", wakuPkg, { skipSelf: true });
  });

  it("leaves the imports of plugin-rsc itself", () => {
    const from = path.join(wakuRsc, "dist/index.js");
    expect(resolveRsc("build", "@vitejs/plugin-rsc/rsc", from).result).toBeUndefined();
  });
});

describe("@pierre/highlights on Workers", () => {
  async function bundle(adapter: string) {
    const outDir = mkdtempSync(path.join(realpathSync(tmpdir()), "fumapress-"));
    onTestFinished(() => rmSync(outDir, { recursive: true, force: true }));
    const highlights = fileURLToPath(import.meta.resolve("fumadocs-core/highlight/highlights"));
    const entry = path.join(outDir, "entry.mjs");
    writeFileSync(
      entry,
      `import { createHighlights } from ${JSON.stringify(highlights)};
export async function run(code, lang) {
  const highlighter = createHighlights();
  await highlighter.loadLanguage(lang);
  return JSON.stringify(highlighter.codeToHast(code, { lang }));
}`,
    );
    await build({
      configFile: false,
      logLevel: "silent",
      root: outDir,
      plugins: press({ adapter }).filter(({ name }) => name === "fumapress:packages-workers"),
      ssr: { noExternal: true },
      build: {
        ssr: entry,
        outDir: "dist",
        rollupOptions: {
          output: { entryFileNames: "index.mjs", chunkFileNames: "assets/[name]-[hash].mjs" },
        },
      },
    });
    const dist = path.join(outDir, "dist");
    const files = readdirSync(path.join(dist, "assets"));
    return {
      files,
      code: files
        .filter((file) => file.endsWith(".mjs"))
        .map((file) => readFileSync(path.join(dist, "assets", file), "utf-8"))
        .join("\n"),
      // in Node.js, `import()` would go through Vitest
      ...(createRequire(import.meta.url)(path.join(dist, "index.mjs")) as {
        run: (code: string, lang: string) => Promise<string>;
      }),
    };
  }

  it("imports WebAssembly modules, in Node.js too", async () => {
    const { files, code, run } = await bundle("waku/adapters/cloudflare");
    expect(files.filter((file) => file.endsWith(".wasm")).sort()).toEqual([
      "emitter.wasm",
      "langs.wasm",
    ]);
    expect(code).toMatch(/from ?["'`]\.\/langs\.wasm["'`]/);
    // no module per language
    expect(files.some((file) => file.startsWith("typescript-"))).toBe(false);

    expect(await run("const a = 1;", "ts")).toContain("--shiki-light:#d73a49");
    expect(await run("fn main() {}", "rust")).toContain("--shiki-light:#d73a49");
  });

  it("leaves other platforms", async () => {
    const { files, run } = await bundle("waku/adapters/node");
    expect(files.some((file) => file.endsWith(".wasm"))).toBe(false);
    expect(await run("const a = 1;", "ts")).toContain("--shiki-light:#d73a49");
  });
});

describe("packages on Workers", () => {
  /** the build of a package that `adapter` bundles, which has one for Node.js in CommonJS */
  async function resolved(adapter: string, name: string, exports: object, entry = "") {
    const root = mkdtempSync(path.join(realpathSync(tmpdir()), "fumapress-"));
    onTestFinished(() => rmSync(root, { recursive: true, force: true }));
    const pkg = path.join(root, "node_modules", name);
    mkdirSync(pkg, { recursive: true });
    writeFileSync(path.join(pkg, "package.json"), JSON.stringify({ name, exports }));
    writeFileSync(path.join(pkg, "node.cjs"), 'require("process"); exports.name = "node";');
    writeFileSync(path.join(pkg, "browser.mjs"), 'export const name = "browser";');
    writeFileSync(path.join(root, "entry.mjs"), `${entry}export { name } from "${name}";`);
    await build({
      configFile: false,
      logLevel: "silent",
      root,
      plugins: press({ adapter }).filter(({ name }) => name === "fumapress:packages-workers"),
      ssr: { noExternal: true },
      build: { ssr: "entry.mjs", rolldownOptions: { output: { entryFileNames: "index.mjs" } } },
    });
    const output = path.join(root, "dist/index.mjs");
    const { name: result } = (await import(pathToFileURL(output).href)) as { name: string };
    return { name: result, code: readFileSync(output, "utf-8") };
  }
  const yaml = { node: "./node.cjs", default: "./browser.mjs" };
  const oidc = { browser: "./browser.mjs", import: "./node.cjs" };

  it("uses the browser builds of packages that can't be bundled", async () => {
    for (const [name, main] of Object.entries({ yaml, "@vercel/oidc": oidc })) {
      const result = await resolved("waku/adapters/cloudflare", name, { ".": main });
      expect(result.name).toBe("browser");
    }
  });

  it("leaves other packages and platforms", async () => {
    const other = await resolved("waku/adapters/cloudflare", "pkg", { ".": yaml });
    expect(other.name).toBe("node");
    expect((await resolved("waku/adapters/node", "yaml", { ".": yaml })).name).toBe("node");
  });

  it("creates `require()` without the URL of the module, which Workers don't have", async () => {
    const entry = `import { createRequire } from "node:module";
export const require = createRequire(import.meta.url);
`;
    const { code } = await resolved("waku/adapters/cloudflare", "yaml", { ".": yaml }, entry);
    expect(code).toMatch(/createRequire\(import\.meta\.url \?\? ["'`]file:\/\/\/["'`]\)/);
  });
});

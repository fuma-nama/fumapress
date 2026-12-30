import {
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  realpathSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { fumadocsMdx } from "fumadocs-mdx/vite";
import { afterAll, afterEach, describe, expect, it, vi } from "vitest";
import { build, createServer, createServerModuleRunner, resolveConfig, type Plugin } from "vite";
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

describe("fumapress:core", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("loads a site's lazy MDX pages in a middleware server without Waku", async ({
    onTestFinished,
  }) => {
    vi.stubEnv("VITEST", "");
    const root = await mkdtemp(path.join(import.meta.dirname, "loader-"));
    onTestFinished(() => rm(root, { recursive: true, force: true }));
    await writeFile(path.join(root, "intro.mdx"), "---\ntitle: Intro\n---\n\n## Hello");
    await writeFile(path.join(root, "broken.mdx"), "---\ntitle: Broken\n---\n\n## {unknownTitle}");
    await writeFile(
      path.join(root, "press.config.ts"),
      `
      import { createPress } from "fumapress";
      import { defineDocs } from "fumadocs-mdx/macro";
      const docs = defineDocs({ dir: "." });
      export default createPress(docs.toFumadocsSource()).plugins({
        configureLoader() {
          return { url: (slugs) => this.withBase(slugs.join("/")) };
        },
      }).config({});
    `,
    );
    await writeFile(
      path.join(root, "factory.config.ts"),
      `
      import { pressSource } from "fumapress/factory";
      import press from "./press.config";
      export default { source: pressSource(press) };
    `,
    );
    const server = await createServer({
      root,
      configFile: false,
      plugins: [press({ basePath: "/guide/" }), fumadocsMdx()],
      mode: "production",
      logLevel: "silent",
      server: { middlewareMode: true, hmr: false, ws: false, watch: null },
      optimizeDeps: { noDiscovery: true },
    });
    onTestFinished(() => server.close());
    const runner = createServerModuleRunner(server.environments.ssr, { hmr: false });
    const { default: config } = await runner.import(path.join(root, "factory.config.ts"));
    const loader = await config.source();
    expect(loader.getPage(["intro"]).url).toBe("/guide/intro");
    await expect(loader.getPage(["intro"]).data.structuredData()).resolves.toMatchObject({
      headings: [{ content: "Hello" }],
    });
    await expect(loader.getPage(["broken"]).data.structuredData()).rejects.toThrow("unknownTitle");
  });

  it.each(["serve", "build"] as const)("rejects vite %s without Waku", async (command) => {
    vi.stubEnv("VITEST", "");
    await expect(
      resolveConfig(
        {
          configFile: false,
          plugins: [press({ generateViteConfig: false })],
          server: { middlewareMode: command === "build" },
        },
        command,
      ),
    ).rejects.toThrow("fumapress must run through its own CLI");
  });
});

describe("packages on Workers", () => {
  const root = mkdtempSync(path.join(realpathSync(tmpdir()), "fumapress-"));
  afterAll(() => rmSync(root, { recursive: true, force: true }));

  function addPackage(name: string, exports: object | string, files: Record<string, string>) {
    const dir = path.join(root, "node_modules", name);
    for (const [file, code] of Object.entries(files)) {
      mkdirSync(path.dirname(path.join(dir, file)), { recursive: true });
      writeFileSync(path.join(dir, file), code);
    }
    writeFileSync(path.join(dir, "package.json"), JSON.stringify({ name, exports }));
  }

  /** builds `code` with the packages it imports, like the server of a site */
  async function bundle(adapter: string, code: string) {
    writeFileSync(path.join(root, "entry.mjs"), code);
    const outDir = mkdtempSync(path.join(root, "dist-"));
    const names = ["fumapress:core", "fumapress:packages-workers"];
    await build({
      configFile: false,
      logLevel: "silent",
      root,
      plugins: press({ adapter, generateViteConfig: false }).filter((item) =>
        names.includes(item.name),
      ),
      ssr: { noExternal: true },
      build: {
        ssr: "entry.mjs",
        outDir,
        rolldownOptions: {
          output: { entryFileNames: "index.mjs", chunkFileNames: "assets/[name]-[hash].mjs" },
        },
      },
    });
    return {
      files: readdirSync(outDir, { recursive: true, encoding: "utf-8" }),
      code: readFileSync(path.join(outDir, "index.mjs"), "utf-8"),
      // in Node.js, `import()` would go through Vitest
      exports: createRequire(import.meta.url)(path.join(outDir, "index.mjs")),
    };
  }

  it("imports WebAssembly modules, in Node.js too", async () => {
    const highlights = fileURLToPath(import.meta.resolve("fumadocs-core/highlight/highlights"));
    const { files, exports } = await bundle(
      "waku/adapters/cloudflare",
      `import { createHighlights } from ${JSON.stringify(highlights)};
export async function run(code, lang) {
  const highlighter = createHighlights();
  await highlighter.loadLanguage(lang);
  return JSON.stringify(highlighter.codeToHast(code, { lang }));
}`,
    );
    // one module for all languages
    expect(files.filter((file) => file.endsWith(".wasm")).sort()).toEqual([
      path.join("assets", "emitter.wasm"),
      path.join("assets", "langs.wasm"),
    ]);
    expect(await exports.run("const a = 1;", "ts")).toContain("--shiki-light:#d73a49");
    expect(await exports.run("fn main() {}", "rust")).toContain("--shiki-light:#d73a49");
  });

  it("uses the builds of packages for Workers", async () => {
    const files = { "a.mjs": 'export const a = "node";', "b.mjs": 'export const a = "worker";' };
    addPackage("pkg", { ".": { workerd: "./b.mjs", node: "./a.mjs" } }, files);
    addPackage("server", { ".": { node: "./a.mjs", default: "./b.mjs" } }, files);
    addPackage(
      "yaml",
      { ".": { node: "./dist/index.js", default: "./browser/index.js" } },
      { "dist/index.js": 'require("process");', "browser/index.js": files["b.mjs"] },
    );
    const code = `export { a as pkg } from "pkg";
export { a as server } from "server";
export { a as yaml } from "yaml";`;

    const { exports } = await bundle("waku/adapters/cloudflare", code);
    expect({ ...exports }).toEqual({ pkg: "worker", server: "node", yaml: "worker" });
    const node = await bundle("waku/adapters/node", code.split("\n")[0]!);
    expect({ ...node.exports }).toEqual({ pkg: "node" });
  });

  it("creates `require()` without the URL of the module, which Workers don't have", async () => {
    const create = "createRequire(import.meta.url)";
    addPackage("require", "./index.mjs", {
      "index.mjs": `import { createRequire } from "node:module";
export const require = ${create};`,
    });
    // also the text of compiled MDX, like a code block
    const { code, exports } = await bundle(
      "waku/adapters/cloudflare",
      `export { require } from "require";
export const text = ${JSON.stringify(create)};`,
    );
    expect(code).toMatch(/createRequire\(import\.meta\.url \?\? ["'`]file:\/\/\/["'`]\)/);
    expect(exports.text).toBe(create);
  });
});

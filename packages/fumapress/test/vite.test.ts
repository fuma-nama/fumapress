import { realpathSync } from "node:fs";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { fumadocsMdx } from "fumadocs-mdx/vite";
import { afterEach, describe, expect, it, vi } from "vitest";
import { createServer, createServerModuleRunner, resolveConfig, type Plugin } from "vite";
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
      import { getLoader } from "fumapress";
      import press from "./press.config";
      export default { source: () => getLoader(press) };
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

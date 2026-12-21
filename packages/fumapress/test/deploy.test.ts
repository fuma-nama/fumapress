import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, beforeEach, expect, test } from "vitest";
import buildEnhancer, { type BuildOptions } from "@/router/deploy.enhancer";

const cwd = process.cwd();
let dir: string;

beforeEach(() => {
  dir = mkdtempSync(join(tmpdir(), "fumapress-deploy-"));
  mkdirSync(join(dir, "dist/public"), { recursive: true });
  process.chdir(dir);
});

afterEach(() => {
  process.chdir(cwd);
  rmSync(dir, { recursive: true, force: true });
});

const generated = {
  name: "app",
  main: "./src/waku.server",
  compatibility_flags: ["nodejs_als"],
  assets: {
    binding: "ASSETS",
    directory: "./dist/public",
    html_handling: "drop-trailing-slash",
  },
};

/** the inner build stands in for Waku's Cloudflare enhancer, which generates `wrangler.jsonc` unless the project has a Wrangler config */
async function run(options: Partial<BuildOptions> = {}, cloudflare = true) {
  const build = await buildEnhancer(async () => {
    if (cloudflare && !["wrangler.toml", "wrangler.json", "wrangler.jsonc"].some(existsSync)) {
      writeFileSync("wrangler.jsonc", JSON.stringify(generated));
    }
  });

  await build(undefined, {
    distDir: "dist",
    DIST_PUBLIC: "public",
    serverless: true,
    FUMAPRESS_BASE_PATH: "/",
    FUMAPRESS_PLATFORM: "cloudflare",
    ...options,
  });
}

test("caches hashed assets under the base path", async () => {
  await run({ FUMAPRESS_BASE_PATH: "/docs/" });

  expect(readFileSync("dist/public/_headers", "utf-8")).toBe(
    "/docs/assets/*\n  Cache-Control: public, max-age=31536000, immutable\n",
  );
});

test("puts the files of Netlify under the base path, except the ones it reads by name", async () => {
  mkdirSync("dist/public/assets");
  writeFileSync("dist/public/assets/a.js", "");
  writeFileSync("dist/public/404.html", "");
  await run({ FUMAPRESS_BASE_PATH: "/repo/docs/", FUMAPRESS_PLATFORM: "netlify" }, false);

  expect(existsSync("dist/public/repo/docs/assets/a.js")).toBe(true);
  expect(existsSync("dist/public/404.html")).toBe(true);
  expect(existsSync("dist/public/_headers")).toBe(true);
});

test("serves the base path from the generated Wrangler configs", async () => {
  mkdirSync("dist/server");
  writeFileSync("dist/server/wrangler.json", JSON.stringify(generated));
  await run({ FUMAPRESS_BASE_PATH: "/docs/" });

  const assets = { ...generated.assets, base_path: "/docs" };
  expect(JSON.parse(readFileSync("wrangler.jsonc", "utf-8"))).toMatchObject({ assets });
  expect(JSON.parse(readFileSync("dist/server/wrangler.json", "utf-8"))).toMatchObject({ assets });
});

test("keeps the project's own _headers", async () => {
  writeFileSync("dist/public/_headers", "/*\n  X-Custom: 1\n");
  await run();

  expect(readFileSync("dist/public/_headers", "utf-8")).toBe("/*\n  X-Custom: 1\n");
});

test("generates a Wrangler config of static assets for a site without a Worker", async () => {
  await run({ serverless: false });

  const { directory, html_handling } = generated.assets;
  expect(JSON.parse(readFileSync("wrangler.jsonc", "utf-8"))).toEqual({
    name: "app",
    compatibility_flags: ["nodejs_compat"],
    assets: { directory, html_handling, not_found_handling: "404-page" },
  });
});

test("enables the modules of Node.js in the generated Wrangler configs of a Worker", async () => {
  mkdirSync("dist/server");
  writeFileSync("dist/server/wrangler.json", JSON.stringify(generated));
  await run();
  const expected = { ...generated, compatibility_flags: ["nodejs_compat"] };
  expect(JSON.parse(readFileSync("wrangler.jsonc", "utf-8"))).toEqual(expected);
  expect(JSON.parse(readFileSync("dist/server/wrangler.json", "utf-8"))).toEqual(expected);

  // the project has a config now, Waku copies its flags
  writeFileSync("dist/server/wrangler.json", JSON.stringify(generated));
  await run();
  expect(JSON.parse(readFileSync("dist/server/wrangler.json", "utf-8"))).toEqual(generated);
});

test("leaves the project's own Wrangler config alone", async () => {
  writeFileSync("wrangler.jsonc", "// mine\n{}\n");
  await run({ serverless: false });
  expect(readFileSync("wrangler.jsonc", "utf-8")).toBe("// mine\n{}\n");

  rmSync("wrangler.jsonc");
  writeFileSync("wrangler.toml", 'name = "mine"\n');
  await run({ serverless: false });
  expect(existsSync("wrangler.jsonc")).toBe(false);
});

test("removes the Wrangler config that a failed build generated, not the one of the project", async () => {
  const listeners = process.listeners("exit");
  const build = await buildEnhancer(async () => {
    writeFileSync("wrangler.jsonc", JSON.stringify(generated));
    throw new Error("failed");
  });
  /** what the end of the process does */
  const exit = () => {
    for (const listener of process.listeners("exit")) {
      if (listeners.includes(listener)) continue;
      listener(1);
      process.off("exit", listener);
    }
  };

  await expect(build(undefined, {} as BuildOptions)).rejects.toThrow("failed");
  exit();
  expect(existsSync("wrangler.jsonc")).toBe(false);

  writeFileSync("wrangler.jsonc", "{}");
  await expect(build(undefined, {} as BuildOptions)).rejects.toThrow("failed");
  exit();
  expect(existsSync("wrangler.jsonc")).toBe(true);
  expect(process.listeners("exit")).toEqual(listeners);
});

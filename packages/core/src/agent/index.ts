import fs from "node:fs/promises";
import path from "node:path";
import { fillGuide, findHints, getGuide } from "@fumadocs/cli/agent";
import design from "./design.md?raw";
import features from "./features.md?raw";
import overview from "./index.md?raw";
import astroTypeScript from "./typescript.astro.md?raw";
import wakuTypeScript from "./typescript.waku.md?raw";

const frameworks = {
  waku: {
    label: "Waku",
    build: "npx fumapress build",
    css: "fumapress/css",
    docs: "https://press.fumadocs.dev/docs",
    contentDir: "content",
    typescript: wakuTypeScript,
  },
  astro: {
    label: "Astro",
    build: "npx astro build",
    css: "@fumapress/astro/css",
    docs: "https://press.fumadocs.dev/docs/astro",
    contentDir: "content/docs",
    typescript: astroTypeScript,
  },
};

const guides = ["plan", "write", "design", "features"];

/** a guide for AI agents to build the site in `cwd`, with facts and hints read from its files */
export async function getAgentGuide(
  framework: keyof typeof frameworks,
  guide?: string,
  cwd = process.cwd(),
): Promise<string> {
  if (guide !== undefined && !guides.includes(guide))
    throw new Error(`Unknown guide: ${guide}, available: ${guides.join(", ")}`);

  const { label, build, css, docs, contentDir, typescript } = frameworks[framework];
  const command = "npx fumapress agent";
  const typescriptSetup = `\`${command} features\``;
  const values = {
    framework,
    command,
    build,
    css,
    docs,
    "type-table": typescriptSetup,
    twoslash: typescriptSetup,
    screenshots:
      "Playwright, with the images in `public/`: https://playwright.dev/docs/screenshots",
    openapi: `${docs}/plugins/api-docs.md`,
    graphql: `${docs}/plugins/api-docs.md`,
    asyncapi: `${docs}/plugins/api-docs.md`,
    internationalization: `${docs}/internationalization.md`,
  };

  // the config files, and the module that `press.config` can import its content from
  let configFile: string | undefined;
  let config = "";
  for (const file of [...(await fs.readdir(cwd)), "src/lib/source.ts"]) {
    const [, name] = /^(press|source|astro)\.config\.[cm]?[jt]sx?$/.exec(file) ?? [];
    if (name === "press") configFile = file;
    if (name || file === "src/lib/source.ts")
      config += await fs.readFile(path.join(cwd, file), "utf8").catch(() => "");
  }
  if (!configFile)
    throw new Error(
      "There is no `press.config.tsx` here. Run the command in the folder of the site, or create a site with `npm create fumapress@latest`.",
    );

  const contentDirs = new Set<string>();
  // not the text direction of a language
  for (const [, dir] of config.matchAll(/\bdir:\s*["'`](?!rtl|ltr)([^"'`]+)["'`]/g))
    contentDirs.add(path.normalize(dir!));
  if (contentDirs.size === 0) contentDirs.add(contentDir);
  const [, base] = /\bbaseSlugs:\s*\[\s*["']([^"']+)["']\s*\]/.exec(config) ?? [];

  const out: string[] = [];
  if (guide === "plan" || guide === "write") out.push(getGuide(guide, values));
  else if (guide === "design") out.push(fillGuide(design, values));
  else if (guide === "features") out.push(fillGuide(features, values), typescript.trim());
  else out.push(fillGuide(overview, values));

  const has = (name: string) => (config.includes(name) ? "set up" : "not set up");
  out.push(`## Project

- Framework: ${label}
- Content: ${Array.from(contentDirs, (dir) => `\`${dir}\``).join(", ")}${base ? `, served at \`/${base}\`` : ""}
- Config: \`${configFile}\`
- Components for pages: ${docs}/content.md
- Type tables: ${has("remarkAutoTypeTable")}
- Twoslash: ${has("transformerTwoslash")}`);

  const hints = await findHints({
    cwd,
    contentDirs: [...contentDirs],
    srcDir: "src",
    typeTable: typescriptSetup,
  });
  if (hints.length > 0) out.push(`## Hints\n\n- ${hints.join("\n- ")}`);

  return out.join("\n\n");
}

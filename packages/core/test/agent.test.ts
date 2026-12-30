import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { expect, test } from "vitest";
import { getAgentGuide } from "@/agent";

/** a folder with `files` */
async function project(files: Record<string, string>) {
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), "fumapress-"));
  for (const [file, content] of Object.entries(files)) {
    await fs.mkdir(path.dirname(path.join(dir, file)), { recursive: true });
    await fs.writeFile(path.join(dir, file), content);
  }
  return dir;
}

test.each(["waku", "astro"] as const)("the guides of %s are complete", async (framework) => {
  const cwd = await project({ "press.config.tsx": "" });
  for (const guide of [undefined, "plan", "write", "design", "features"]) {
    const output = await getAgentGuide(framework, guide, cwd);
    expect(output).toContain("## Project");
    expect(output).not.toContain("@fumadocs/cli");
    // `/users/{id}` is a sample
    expect(output.replaceAll("/users/{id}", "")).not.toMatch(/\{[a-z]+(-[a-z]+)*\}/);
  }
});

test("reads the project", async () => {
  const cwd = await project({
    "press.config.tsx": `createPress(docs.toFumadocsSource(), { baseSlugs: ["docs"] })`,
    "source.config.ts": "remarkPlugins: [remarkAutoTypeTable]",
    "src/lib/source.ts": `defineDocs({ dir: "content/docs" })`,
    "src/components/home-page.tsx": "title: 'Say what your product is for in one line.'",
    "content/docs/meta.json": `{ "pages": ["index", "install"] }`,
    "content/docs/index.mdx": "---\ntitle: Acme\n---\n\n| Name | Type |\n| --- | --- |\n",
    "content/other/index.mdx": "# Not a page of the site\n",
  });
  const output = await getAgentGuide("waku", undefined, cwd);
  expect(output.slice(output.indexOf("## Project"))).toMatchInlineSnapshot(`
    "## Project

    - Framework: Waku
    - Content: \`content/docs\`, served at \`/docs\`
    - Config: \`press.config.tsx\`
    - Components for pages: https://press.fumadocs.dev/docs/content.md
    - Type tables: set up
    - Twoslash: not set up

    ## Hints

    - \`src/components/home-page.tsx\` still has its placeholder text, set the \`content\` at its top.
    - Has a hand-written table of types: \`content/docs/index.mdx\`. When its rows are the fields of a TypeScript type, generate the table with \`<auto-type-table>\`, set up by \`npx fumapress agent features\`.
    - \`content/docs/meta.json\` lists \`install\` in \`pages\`, but its folder has no page or folder of that name. Write it, or remove it from \`pages\` and from the links to it, unless a tool generates it."
  `);
});

test("reads every collection, and the default one of Astro", async () => {
  // a new site has no pages yet
  const files = { "press.config.tsx": `const i18n = { languages: { ar: { dir: "rtl" } } };` };
  expect(await getAgentGuide("astro", undefined, await project(files))).toContain(
    "- Content: `content/docs`\n",
  );
  const config = `press({ collections: { docs: { dir: "content/docs" }, blog: { dir: "./content/blog" } } })`;
  const cwd = await project({ ...files, "astro.config.mjs": config });
  expect(await getAgentGuide("astro", undefined, cwd)).toContain(
    "- Content: `content/docs`, `content/blog`\n",
  );
});

test("says what is wrong", async () => {
  await expect(getAgentGuide("waku", "nope")).rejects.toThrow(
    "available: plan, write, design, features",
  );
  await expect(getAgentGuide("waku", undefined, await project({}))).rejects.toThrow(
    "npm create fumapress@latest",
  );
});

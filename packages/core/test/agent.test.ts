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
  const cwd = await project({});
  for (const guide of [undefined, "plan", "write", "design", "features"]) {
    const output = await getAgentGuide(framework, guide, cwd);
    expect(output).not.toContain("@fumadocs/cli");
    // `/users/{id}` is a sample
    expect(output.replaceAll("/users/{id}", "")).not.toMatch(/\{[a-z]+(-[a-z]+)*\}/);
  }
});

test("what is left to do", async () => {
  const cwd = await project({
    "src/components/home-page.tsx": "title: 'Say what your product is for in one line.'",
    "content/docs/meta.json": `{ "pages": ["index", "install"] }`,
    "content/docs/index.mdx": "",
  });
  const output = await getAgentGuide("waku", undefined, cwd);
  expect(output.slice(output.indexOf("## Left to Do"))).toMatchInlineSnapshot(`
    "## Left to Do

    - \`src/components/home-page.tsx\` still has its placeholder text, set the \`content\` at its top.
    - \`content/docs/meta.json\` lists \`install\` in \`pages\`, but its folder has no page or folder of that name. Write it, or remove it from \`pages\` and from the links to it, unless a tool generates it."
  `);
});

test("lists the guides for an unknown one", async () => {
  await expect(getAgentGuide("waku", "nope")).rejects.toThrow(
    "available: plan, write, design, features",
  );
});

import { fillGuide, findHints, getGuide } from "@fumadocs/cli/agent";
import design from "./design.md?raw";
import features from "./features.md?raw";
import overview from "./index.md?raw";
import astroTypeScript from "./typescript.astro.md?raw";
import wakuTypeScript from "./typescript.waku.md?raw";

const frameworks = {
  waku: {
    build: "npx fumapress build",
    css: "fumapress/css",
    docs: "https://press.fumadocs.dev/docs",
    typescript: wakuTypeScript,
  },
  astro: {
    build: "npx astro build",
    css: "@fumapress/astro/css",
    docs: "https://press.fumadocs.dev/docs/astro",
    typescript: astroTypeScript,
  },
};

const guides = ["plan", "write", "design", "features"];

/** a guide for AI agents, or the list of them with what is left to do in the site at `cwd` */
export async function getAgentGuide(
  framework: keyof typeof frameworks,
  guide?: string,
  cwd = process.cwd(),
): Promise<string> {
  if (guide !== undefined && !guides.includes(guide))
    throw new Error(`Unknown guide: ${guide}, available: ${guides.join(", ")}`);

  const { build, css, docs, typescript } = frameworks[framework];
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

  const out: string[] = [];
  if (guide === "plan" || guide === "write") out.push(getGuide(guide, values));
  else if (guide === "design") out.push(fillGuide(design, values));
  else if (guide === "features") out.push(fillGuide(features, values), typescript.trim());
  else {
    out.push(fillGuide(overview, values));
    const hints = await findHints({ cwd, contentDir: "content", srcDir: "src" });
    out.push(`## Left to Do\n\n${hints.length > 0 ? `- ${hints.join("\n- ")}` : "Nothing found."}`);
  }

  return out.join("\n\n");
}

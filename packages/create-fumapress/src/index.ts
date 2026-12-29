#!/usr/bin/env node

import { mkdir, readdir, writeFile } from "node:fs/promises";
import path from "node:path";
import {
  cancel,
  confirm,
  intro,
  isCancel,
  log,
  multiselect,
  outro,
  select,
  text,
} from "@clack/prompts";
import { cac } from "cac";
import { x } from "tinyexec";
import * as astroPkg from "../../astro/package.json";
import * as versionsPkg from "../../create-fumapress-versions/package.json";
import * as fumapressPkg from "../../fumapress/package.json";

type PackageManager = "npm" | "pnpm" | "yarn" | "bun";

type CliOptions = {
  factory?: boolean;
  force?: boolean;
  framework?: string;
  home?: boolean;
  install?: boolean;
  packageManager?: string;
  yes?: boolean;
};

const packageManagers = ["npm", "pnpm", "yarn", "bun"] as const;

const versions = {
  ...versionsPkg.dependencies,
  ...versionsPkg.devDependencies,
  fumapress: fumapressPkg.version,
  "@fumapress/astro": astroPkg.version,
};

type Dependency = keyof typeof versions;

const frameworks = {
  waku: {
    label: "Waku",
    docs: "https://press.fumadocs.dev/docs",
    scripts: {
      dev: "fumapress dev",
      build: "fumapress build",
      start: "fumapress start",
      "types:check": "tsc --noEmit",
    },
    dependencies: [
      "fumadocs-core",
      "fumadocs-mdx",
      "fumadocs-ui",
      "fumapress",
      "react",
      "react-dom",
    ],
    devDependencies: [
      "@tailwindcss/vite",
      "@types/mdx",
      "@types/node",
      "@types/react",
      "@types/react-dom",
      "tailwindcss",
      "typescript",
      "vite",
    ],
  },
  astro: {
    label: "Astro",
    docs: "https://press.fumadocs.dev/docs/astro",
    scripts: {
      dev: "astro dev",
      build: "astro build",
      preview: "astro preview",
      "types:check": "astro sync && tsc --noEmit",
    },
    dependencies: [
      "@astrojs/react",
      "@fumadocs/astro",
      "@fumapress/astro",
      "astro",
      "fumadocs-core",
      "fumadocs-ui",
      "react",
      "react-dom",
      "takumi-js",
    ],
    devDependencies: [
      "@tailwindcss/vite",
      "@types/mdx",
      "@types/react",
      "@types/react-dom",
      "tailwindcss",
      "typescript",
    ],
  },
} as const;

type Framework = keyof typeof frameworks;

const cli = cac("create-fumapress");

cli
  .command("[directory]", "Initialize a Fumapress app in the given directory")
  .option("-y, --yes", "use defaults and install dependencies")
  .option("--framework <name>", "framework to use: waku or astro")
  .option("--home", "add a landing page, and serve the docs at /docs")
  .option("--factory", "set up Fumadocs Factory, an AI agent that keeps the docs up to date")
  .option("--force", "write files even when the target directory is not empty")
  .option("--install", "install dependencies after scaffolding, or --no-install to skip")
  .option("--package-manager <name>", "package manager to use: npm, pnpm, yarn, or bun")
  .action(create);

// the only command is the default one, so cac's "run any command with --help" hint points at itself
cli.help((sections) => sections.filter((section) => !section.title?.startsWith("For more info")));

try {
  cli.parse();
} catch (error) {
  // cac reports unknown options and missing option values by throwing
  cancel(error instanceof Error ? error.message : String(error));
  process.exit(1);
}

async function create(directory: string | undefined, options: CliOptions) {
  intro("create-fumapress");
  // a prompt waits forever without a terminal, like in scripts and AI agents
  if (!process.stdin.isTTY) options.yes = true;

  const projectDirectory = options.yes
    ? (directory ?? "my-fumapress-app")
    : await promptProjectDirectory(directory);
  const framework = await getFramework(options);
  const features = await getFeatures(options);
  const packageManager = getPackageManager(options.packageManager);
  const shouldInstall = options.yes
    ? options.install !== false
    : (options.install ?? (await promptInstall(packageManager)));
  const root = path.resolve(projectDirectory);
  const name = toPackageName(path.basename(root));

  await assertCanInitialize(root, Boolean(options.force));
  await writeProject(root, framework, name, features);

  log.success(`Created ${path.relative(process.cwd(), root) || "."}`);

  if (shouldInstall) {
    await installDependencies(root, packageManager);
  }

  printNextSteps(root, packageManager, shouldInstall);
}

async function promptProjectDirectory(initialValue?: string) {
  const value = await text({
    message: "Where should the Fumapress app be created?",
    placeholder: "my-fumapress-app",
    initialValue,
    validate(value) {
      if (!value?.trim()) return "Enter a directory name.";
    },
  });

  return unwrapPrompt(value);
}

async function getFramework({ framework, yes }: CliOptions): Promise<Framework> {
  if (framework) {
    if (isFramework(framework)) return framework;

    cancel(`Unsupported framework: ${framework}`);
    process.exit(1);
  }

  if (yes) return "waku";

  const value = await select({
    message: "Which framework should the app use?",
    options: Object.entries(frameworks).map(([value, { label }]) => ({
      value: value as Framework,
      label,
    })),
  });

  return unwrapPrompt(value);
}

interface Features {
  /** a landing page, with the docs at `/docs` */
  home: boolean;
  factory: boolean;
}

async function getFeatures({ home, factory, yes }: CliOptions): Promise<Features> {
  // the flags answer the question
  if (yes || home || factory) return { home: Boolean(home), factory: Boolean(factory) };

  const selected = unwrapPrompt(
    await multiselect({
      message: "What else should the app have?",
      options: [
        { value: "home", label: "Landing page", hint: "serves the docs at /docs" },
        {
          value: "factory",
          label: "Fumadocs Factory",
          hint: "an AI agent that updates the docs when your code changes",
        },
      ],
      required: false,
    }),
  );
  return { home: selected.includes("home"), factory: selected.includes("factory") };
}

function isFramework(value: string): value is Framework {
  return Object.hasOwn(frameworks, value);
}

async function promptInstall(packageManager: PackageManager) {
  const value = await confirm({
    message: `Install dependencies with ${packageManager}?`,
    initialValue: true,
  });

  return unwrapPrompt(value);
}

function unwrapPrompt<T>(value: T | symbol): Exclude<T, symbol> {
  if (isCancel(value)) {
    cancel("Operation cancelled.");
    process.exit(0);
  }

  return value as Exclude<T, symbol>;
}

function getPackageManager(value?: string): PackageManager {
  if (value) {
    if (isPackageManager(value)) return value;

    cancel(`Unsupported package manager: ${value}`);
    process.exit(1);
  }

  const userAgent = process.env.npm_config_user_agent;
  const detected = userAgent?.split("/")[0];

  if (detected && isPackageManager(detected)) return detected;

  return "npm";
}

function isPackageManager(value: string): value is PackageManager {
  return packageManagers.includes(value as PackageManager);
}

async function assertCanInitialize(root: string, force: boolean) {
  if (force) return;

  let entries: string[];

  try {
    entries = await readdir(root);
  } catch (error) {
    if (isNodeError(error) && error.code === "ENOENT") return;
    throw error;
  }

  if (entries.length > 0) {
    cancel(`Target directory is not empty: ${path.relative(process.cwd(), root) || "."}`);
    process.exit(1);
  }
}

async function writeProject(root: string, framework: Framework, name: string, features: Features) {
  const files = getFiles(framework, name, features);
  if (features.factory)
    Object.assign(files, getFactoryFiles(framework, await getRepositoryPath(root)));

  await Promise.all(
    Object.entries(files).map(async ([file, content]) => {
      const target = path.join(root, file);

      await mkdir(path.dirname(target), { recursive: true });
      await writeFile(target, content);
    }),
  );
}

function getFiles(framework: Framework, name: string, features: Features) {
  const { home, factory } = features;
  const files: Record<string, string> = {
    "README.md": `# ${name}

This is a Fumapress app powered by Fumadocs.

## Development

\`\`\`sh
npm run dev
\`\`\`
`,
    "AGENTS.md": getAgentInstructions(framework),
    [home ? "content/docs/index.mdx" : "content/index.mdx"]: `---
title: My Page
description: Hello World
---

## Overview

This is my first document.
`,
    "package.json": `${JSON.stringify(getPackageJson(framework, name, factory), null, 2)}\n`,
  };

  // `...docs` puts the pages of `content/docs` at the top of the sidebar, without a folder around them
  const meta = `${JSON.stringify({ pages: [home ? "...docs" : "..."] }, null, 2)}\n`;

  if (framework === "astro") {
    if (home) files["src/pages/index.astro"] = astroHomePage(name);

    return Object.assign(files, {
      ".gitignore": `.DS_Store
/node_modules/

.env
.env.local
dist
.astro
`,
      "content/meta.json": meta,
      "astro.config.mjs": `// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import press from "@fumapress/astro";

export default defineConfig({
  // the URL where your site is deployed, needed for SEO features like sitemap:
  // site: "https://example.com",
  integrations: [
    press({
      collections: { docs: { dir: "content" } },
      lastModified: true,
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
`,
      "press.config.tsx": `import { getCollection } from "astro:content";
import { toFumadocsSource } from "@fumadocs/astro/source";
import { createPress } from "@fumapress/astro/config";

export default createPress(
  toFumadocsSource(await getCollection("docs"), await getCollection("meta")),
).config({
  site: {
    name: ${JSON.stringify(name)},
  },
});
`,
      "src/app.css": `@import "@fumapress/astro/css/default.css";
`,
      "src/content.config.ts": `import { defineCollection } from "astro:content";
import { metaLoader, pageLoader } from "@fumadocs/astro/loaders";

export const collections = {
  docs: defineCollection({ loader: pageLoader() }),
  meta: defineCollection({ loader: metaLoader() }),
};
`,
      "tsconfig.json": `{
  "extends": "astro/tsconfigs/strict",
  "include": [".astro/types.d.ts", "**/*"],
  "exclude": ["dist"],
  "compilerOptions": {
    "jsx": "react-jsx",
    "jsxImportSource": "react",
    "paths": { "@/*": ["./src/*"] }
  }
}
`,
    });
  }

  if (home) Object.assign(files, { "content/meta.json": meta }, getWakuHome(name));

  Object.assign(files, {
    ".gitignore": `.DS_Store
/node_modules/

.env
.env.local
dist
.source
src/pages.gen.ts
`,
    "press.config.tsx": `import { createPress } from "fumapress";
import { docs } from "./src/lib/source";

export const app = createPress(docs.toFumadocsSource());

export default app.config({
  site: {
    name: ${JSON.stringify(name)},
    // the URL where your site is deployed, needed for SEO features like sitemap:
    // baseUrl: "https://example.com",
  },
  head: [
    { tag: "link", attrs: { rel: "preconnect", href: "https://fonts.googleapis.com" } },
    { tag: "link", attrs: { rel: "preconnect", href: "https://fonts.gstatic.com", crossorigin: "" } },
    {
      tag: "link",
      attrs: {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Geist:ital,wght@0,100..900;1,100..900&family=JetBrains+Mono:ital,wght@0,100..800;1,100..800&display=swap",
      },
    },
  ],
});
`,
    "src/lib/source.ts": `import { defineDocs } from "fumadocs-mdx/macro";
import { metaSchema, pageSchema } from "fumapress/schema";

export const docs = defineDocs({
  dir: "content",
  docs: {
    schema: pageSchema,
    lastModified: true,
  },
  meta: {
    schema: metaSchema,
  },
});
`,
    "src/components/mdx.tsx": `import defaultMdxComponents from "fumadocs-ui/mdx";
import type { MDXComponents } from "mdx/types";

/** the components that every page can use */
export default {
  ...defaultMdxComponents,
} satisfies MDXComponents;
`,
    "src/app.css": `@import "tailwindcss";
@import "fumadocs-ui/css/neutral.css";
@import "fumadocs-ui/css/preset.css";
@import "fumapress/css/preset.css";

@theme {
  --font-mono: "JetBrains Mono", monospace;
  --default-font-family: "Geist", sans-serif;
}
`,
    "tsconfig.json": `${JSON.stringify(getTsConfig(), null, 2)}\n`,
    "vite.config.ts": `import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";
import press from "fumapress/vite";
import { fumadocsMdx } from "fumadocs-mdx/vite";

export default defineConfig({
  plugins: [press({ components: "./src/components/mdx.tsx" }), fumadocsMdx(), tailwindcss()],
});
`,
  });

  return files;
}

/** `fumadocs feature home` replaces `home-page.tsx`, with the same exports */
function getWakuHome(name: string) {
  return {
    "src/components/home-page.tsx": `import Link from "fumadocs-core/link";

export const content = {
  name: ${JSON.stringify(name)},
  title: "Say what your product is for in one line.",
  description: "Say who it is for, and what they get from it.",
};

export function HomePage() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-4 p-4 text-center">
      <h1 className="text-3xl font-semibold">{content.title}</h1>
      <p className="text-fd-muted-foreground">{content.description}</p>
      <Link href="/docs" className="font-medium underline">
        Get started
      </Link>
    </main>
  );
}
`,
    "src/pages/index.tsx": `import type { WakuRouteConfig } from "fumapress";
import { content, HomePage } from "../components/home-page";

export function getConfig() {
  return {
    render: "static",
    data: { title: \`\${content.name}: \${content.title}\`, description: content.description },
  } satisfies WakuRouteConfig;
}

export default HomePage;
`,
    "src/pages/_layout.tsx": `import type { ReactNode } from "react";
import { HomeLayout } from "fumadocs-ui/layouts/home";
import { getPressContext, type WakuRouteProps } from "fumapress";
import type { app } from "../../press.config";

export default async function Layout({
  lang,
  children,
}: WakuRouteProps<typeof app> & { children: ReactNode }) {
  const layoutProps = await getPressContext<typeof app>().getLayoutProps({ lang });
  // the Home Layout takes these props, the others are for docs layouts
  const { nav, links, githubUrl, themeSwitch, searchToggle } = layoutProps;
  const home = { nav, links, githubUrl, themeSwitch, searchToggle };

  return <HomeLayout {...home}>{children}</HomeLayout>;
}
`,
  };
}

function astroHomePage(name: string) {
  return `---
import HomeLayout from "@fumapress/astro/components/HomeLayout.astro";
import { getPressContext } from "@fumapress/astro/runtime";
---

<HomeLayout title=${JSON.stringify(name)} description="Say who it is for, and what they get from it.">
  <main class="flex flex-1 flex-col items-center justify-center gap-4 p-4 text-center">
    <h1 class="text-3xl font-semibold">Say what your product is for in one line.</h1>
    <a href={getPressContext().withBase("/docs")} class="font-medium underline">Get started</a>
  </main>
</HomeLayout>
`;
}

/** the folder of the app in its repository, like `docs/`, empty at the root and without a repository */
async function getRepositoryPath(root: string): Promise<string> {
  await mkdir(root, { recursive: true });
  const { stdout } = await x("git", ["rev-parse", "--show-prefix"], { nodeOptions: { cwd: root } });
  return stdout.trim();
}

function getFactoryFiles(framework: Framework, dir: string) {
  const from = framework === "astro" ? "@fumapress/astro/factory" : "fumapress/factory";
  return {
    "factory.config.ts": `import { defineConfig } from "@fumadocs/factory";
import { pressSource } from "${from}";
import press from "./press.config";

export default defineConfig({
  source: pressSource(press),
  // what the agent can edit, relative to the root of the repository
  include: ${JSON.stringify([`${dir}content`, `${dir}public`])},
  // commands that have to pass
  checks: ["npm run types:check"],
});
`,
    "factory.vite.ts":
      framework === "astro"
        ? `export { default } from "@fumadocs/astro/vite";
`
        : `export { default } from "./vite.config";
`,
  };
}

/** the docs of Fumapress for AI agents: the Markdown of the pages of the framework */
function getAgentInstructions(framework: Framework) {
  const { label, docs } = frameworks[framework];

  return `# Fumapress

This site is built with [Fumapress](https://press.fumadocs.dev) on ${label}. The APIs and conventions of Fumapress may differ from your training data, so check its docs for the task at hand:

- Writing pages and organizing the sidebar: ${docs}/content.md
- Loading pages from other content sources: ${docs}/content-sources.md
- Changing layouts and what pages render: ${docs}/layouts.md
- Adding landing pages and API routes: ${docs}/custom-pages.md
- Adding, replacing and removing features: ${docs}/plugins.md
- The options of \`press.config.tsx\`: ${docs}/configuration.md
- Deploying the site: ${docs}/deployment.md
- Other tasks: https://press.fumadocs.dev/llms.txt lists every docs page.
`;
}

function getPackageJson(framework: Framework, name: string, factory: boolean) {
  const { scripts, dependencies, devDependencies } = frameworks[framework];

  return {
    name,
    private: true,
    type: "module",
    sideEffects: false,
    scripts,
    dependencies: getVersions(dependencies),
    devDependencies: getVersions(
      factory ? ["@fumadocs/factory", ...devDependencies] : devDependencies,
    ),
  };
}

function getVersions(names: readonly Dependency[]) {
  const out: Record<string, string> = {};
  for (const name of names) out[name] = versions[name];
  return out;
}

function getTsConfig() {
  return {
    compilerOptions: {
      target: "ES2023",
      lib: ["dom", "dom.iterable", "ES2023"],
      jsx: "react-jsx",
      module: "ESNext",
      moduleResolution: "bundler",
      resolveJsonModule: true,
      allowJs: true,
      checkJs: true,
      esModuleInterop: true,
      forceConsistentCasingInFileNames: true,
      strict: true,
      skipLibCheck: true,
      noUncheckedIndexedAccess: true,
      noEmit: true,
      types: ["node", "vite/client"],
      paths: { "@/*": ["./src/*"] },
    },
    exclude: ["node_modules", "dist"],
  };
}

async function installDependencies(root: string, packageManager: PackageManager) {
  const { command, args } = getInstallCommand(packageManager);

  log.step(`Installing dependencies with ${packageManager}...`);
  await x(command, args, { nodeOptions: { cwd: root } });
}

function getInstallCommand(packageManager: PackageManager) {
  switch (packageManager) {
    case "bun":
      return { command: "bun", args: ["install"] };
    case "pnpm":
      return { command: "pnpm", args: ["install"] };
    case "yarn":
      return { command: "yarn", args: ["install"] };
    case "npm":
      return { command: "npm", args: ["install"] };
  }
}

function printNextSteps(root: string, packageManager: PackageManager, installed: boolean) {
  const relativeRoot = path.relative(process.cwd(), root);
  const lines = ["Next steps:"];

  if (relativeRoot) lines.push(`  cd ${relativeRoot}`);
  if (!installed) lines.push(`  ${packageManager} install`);
  lines.push(`  ${getRunCommand(packageManager, "dev")}`);

  outro(lines.join("\n"));
}

function getRunCommand(packageManager: PackageManager, script: string) {
  if (packageManager === "npm") return `npm run ${script}`;
  if (packageManager === "bun") return `bun run ${script}`;
  return `${packageManager} ${script}`;
}

function toPackageName(value: string) {
  const name = value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9._-]+/g, "-")
    .replace(/^-+|-+$/g, "");

  return name || "fumapress-app";
}

function isNodeError(error: unknown): error is NodeJS.ErrnoException {
  return error instanceof Error && "code" in error;
}

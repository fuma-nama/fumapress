## create-fumapress@0.1.31

### Let your AI agent set up docs with `fumapress agent`

Ask your agent to run `npx fumapress agent`. It prints one guide, from an empty folder to finished docs.

### New sites name their content source `docs`

`props.type` is `"docs"` for content pages in `ui.renderPage`, so you can check it to change their layout.

## create-fumapress@0.1.28

### Updated to Fumadocs 17

- Fumapress needs Fumadocs 17. Follow its [upgrade guide](https://fumadocs.dev/blog/v17) and update every Fumadocs package together.
- Fumadocs UI is now built on Base UI, so install `fumadocs-ui` instead of `fumadocs-ui@npm:@fumadocs/base-ui`.
- `fumapress` needs Fumadocs MDX 16.1.4 or later, and `@fumapress/astro` needs `@fumadocs/astro` 0.5.
- The layouts no longer take an `i18n` option. Sites with more than one language show the language select on their own.
- New projects install the plain `fumadocs-ui`, without `@base-ui/react`.

### Highlights in place of Shiki

- [Highlights](https://diffs.com/highlights) now highlights code blocks, so you can uninstall `shiki` if your own code doesn't use it.
- Sites with API pages deploy less JavaScript. The client files of our OpenAPI example went from 11.7 MB to 4.1 MB.
- With a strict Content Security Policy, allow `'wasm-unsafe-eval'` in `script-src` for code that is highlighted in the browser, like in the API playground.

## create-fumapress@0.1.27

### Updated to Fumadocs MDX 16

- `fumapress` needs Fumadocs MDX 16 and Fumadocs 16.20.0 or later. See the [Fumadocs MDX 16 upgrade guide](https://fumadocs.dev/blog/mdx-v16).
- `@fumapress/astro` needs `@fumadocs/astro` 0.4.
- Collections no longer need `async: true` or `postprocess: { includeProcessedMarkdown: true }`, since both are now the default.
- `press()` of `@fumapress/astro` no longer needs `includeProcessedMarkdown: true`, since processed Markdown is now the default there too.
- New projects leave these options out.
- pnpm projects no longer need `allowBuilds: { esbuild: false }` in `pnpm-workspace.yaml`, and new projects don't create the file.

## create-fumapress@0.1.26

### Setup for AI agents

- New projects include an `AGENTS.md` that links the Fumapress docs for AI agents.
- Without a terminal, prompts take their defaults like `--yes`, instead of waiting.

## create-fumapress@0.1.23

### Astro template

- `create-fumapress` asks for a framework, and `--framework astro` scaffolds an Astro site. `--yes` picks Waku.
- The Waku template uses `createPress()`.

## create-fumapress@0.1.14

### Smaller CLI

`create-fumapress` parses arguments with `cac` instead of `commander`, cutting the installed size of the scaffolder.

## create-fumapress@0.1.12

### Clean up the starter template

- The generated `press.config.tsx` uses your project name as `site.name`, and drops imports of
  plugins it never registered (they are enabled by the recommended preset anyway).
- The generated `.gitignore` covers `.env` and `.env.local`, so new projects don't commit secrets.

## create-fumapress@0.1.10

### Require `"type": "module"` in package.json

Without it, Vite emits `.mjs` server bundles and static generation fails with a cryptic
`Cannot find module 'dist/server/build.js'`. The CLI now stops early and tells you to add it.

## create-fumapress@0.1.5

### Migrate built-in search to ZBSearch

Static Orama search now uses Fumadocs Core's `staticClient` backed by ZBSearch. The `@orama/orama` dependency was removed.

### Use `fumadocsMdx()` Vite plugin

Scaffolded apps and docs examples now register the Fumadocs MDX Vite plugin via `fumadocsMdx()` instead of the default import.

## create-fumapress@0.1.4

### Use Fumadocs MDX macro API

Scaffolded apps define collections with `fumadocs-mdx/macro` in `press.config.tsx` instead of `source.config.ts` codegen.

## create-fumapress@0.1.0

### Default to Base UI

CLI & internal packages now use Base UI over Radix UI by default.

### Auto-detect CJS deps with export maps

The Vite plugin now pre-bundles CJS dependencies that ship an `exports` field (e.g. `use-sync-external-store` pulled in by Base UI), including their deep imports. The manual `optimizeDeps.include` workaround and the direct `use-sync-external-store` dependency are no longer needed.

## create-fumapress@0.0.17

### Bump deps

Use Waku beta 6 and AI SDK 7.

# create-fumapress

## 0.0.16

## 0.0.15

## 0.0.14

## 0.0.13

## 0.0.12

## 0.0.11

## 0.0.10

## 0.0.9

### Patch Changes

- 793f82d: Support built-in content loader API with revalidation

## 0.0.8

## 0.0.7

## 0.0.6

## 0.0.5

## 0.0.4

## 0.0.3

### Patch Changes

- d19df8b: fix build

## 0.0.2

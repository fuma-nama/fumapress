## @fumapress/astro@0.3.2

### Let your AI agent set up docs with `fumapress agent`

Ask your agent to run `npx fumapress agent`. It prints one guide, from an empty folder to finished docs.

### New sites name their content source `docs`

`props.type` is `"docs"` for content pages in `ui.renderPage`, so you can check it to change their layout.

## @fumapress/astro@0.3.1

### Update your docs with Fumadocs Factory

- Set up [Fumadocs Factory](https://press.fumadocs.dev/docs/factory), an AI agent that updates your docs when your code changes.
- Pass your site to Factory with `pressSource()` from `fumapress/factory` on Waku, or `@fumapress/astro/factory` on Astro.

## @fumapress/astro@0.3.0

### Fix language links of plugin pages

Plugin pages rendered on demand have their `hreflang` links when a route param contains `#`, `?` or `%`.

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

## @fumapress/astro@0.2.0

### Refactored the default search

- `recommendedPreset()` searches with the built-in engine of Fumadocs instead of FlexSearch. Its static index is smaller and loads faster.
- `search` of `recommendedPreset()` takes the options of `oramaSearchPlugin()`. FlexSearch options like `localeMap` go to `flexsearchPlugin()`.
- A site that sets `search: false` to list `oramaSearchPlugin()` can remove both.
- `flexsearch` is no longer installed. To keep FlexSearch, install `flexsearch`, set `search: false` and add `flexsearchPlugin()`.
- A custom dialog for the default static index uses `useStaticSearch` from `fumadocs-core/search/client/orama-static` instead of `useFlexsearchStatic`.

### Updated to Fumadocs MDX 16

- `fumapress` needs Fumadocs MDX 16 and Fumadocs 16.20.0 or later. See the [Fumadocs MDX 16 upgrade guide](https://fumadocs.dev/blog/mdx-v16).
- `@fumapress/astro` needs `@fumadocs/astro` 0.4.
- Collections no longer need `async: true` or `postprocess: { includeProcessedMarkdown: true }`, since both are now the default.
- `press()` of `@fumapress/astro` no longer needs `includeProcessedMarkdown: true`, since processed Markdown is now the default there too.
- New projects leave these options out.
- pnpm projects no longer need `allowBuilds: { esbuild: false }` in `pnpm-workspace.yaml`, and new projects don't create the file.

## @fumapress/astro@0.1.1

### Updated Fumadocs to 16.19.3

- Needs Fumadocs 16.19.3 or later.
- The `get_page` tool of `mcpPlugin()` accepts URLs with a hash or query, like the URLs of search results.
- Components without a Markdown form keep their MDX tag name in the Markdown of pages, also in production builds.

## @fumapress/astro@0.1.0

### Fumapress on Astro

- `@fumapress/astro` runs the site of `press.config.tsx` on Astro, with the plugins, `ui` options and search of Fumapress.
- Add its default export to the `integrations` of Astro, and write the site with `createPress()` of `@fumapress/astro/config`. The core plugins are at `@fumapress/astro/plugins/*`.
- It follows the `output`, adapter, `site` and `base` of Astro. A route rendered on demand without an adapter fails the build, naming the route.
- With `output: "server"`, content renders on demand unless `mode` of `createPress()` sets it. `mode: "force-static"` builds a dynamic source without an adapter.
- A build without an adapter warns that the `middleware` of plugins never runs.
- `ui.renderPage` can return an `.astro` file as the layout of a page, with a React root from `createIsland()` of `@fumapress/astro/client` in `client:*`. `LayoutProps<typeof app, "docs">` and `IslandProps<typeof app, "docs">` of `@fumapress/astro/config` type them.
- `contentSourcePlugin()` of `@fumapress/astro/plugins/content-source` renders content collections and runtime sources: list it with `components` as a function of the page for components per page.
- `@fumapress/astro/css/default.css` is the whole stylesheet, `@fumapress/astro/css/preset.css` only the styles of Fumapress for a custom Tailwind and Fumadocs UI setup.
- It needs the Base UI build of Fumadocs UI, Astro 7.4 and Node.js 22.23.4 or later.

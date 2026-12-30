## @fumapress/core@0.4.2

### Let your AI agent set up docs with `fumapress agent`

Ask your agent to run `npx fumapress agent`. It prints one guide, from an empty folder to finished docs.

### New sites name their content source `docs`

`props.type` is `"docs"` for content pages in `ui.renderPage`, so you can check it to change their layout.

## @fumapress/core@0.4.1

### Update your docs with Fumadocs Factory

- Set up [Fumadocs Factory](https://press.fumadocs.dev/docs/factory), an AI agent that updates your docs when your code changes.
- Pass your site to Factory with `pressSource()` from `fumapress/factory` on Waku, or `@fumapress/astro/factory` on Astro.

## @fumapress/core@0.4.0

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

### Fix page URLs with special characters

The sitemap, canonical, `hreflang`, Open Graph image and Markdown links of custom and plugin pages encode `%`, `#` and `?` in route params.

## @fumapress/core@0.3.0

### Refactored the default search

- `recommendedPreset()` searches with the built-in engine of Fumadocs instead of FlexSearch. Its static index is smaller and loads faster.
- `search` of `recommendedPreset()` takes the options of `oramaSearchPlugin()`. FlexSearch options like `localeMap` go to `flexsearchPlugin()`.
- A site that sets `search: false` to list `oramaSearchPlugin()` can remove both.
- `flexsearch` is no longer installed. To keep FlexSearch, install `flexsearch`, set `search: false` and add `flexsearchPlugin()`.
- A custom dialog for the default static index uses `useStaticSearch` from `fumadocs-core/search/client/orama-static` instead of `useFlexsearchStatic`.

## @fumapress/core@0.2.0

### Files for agents in `llmsPlugin()`

- `/llms.txt` links pages to their Markdown, like `/docs/install.md`.
- Root folders get their own `llms-full.txt`, like `/docs/llms-full.txt`, linked from their line in `/llms.txt`, so large docs can be read section by section.
- Added the `section` option, which chooses the sections, and can collapse a section into one link to its own `llms.txt`.
- Added the `filter` option, which leaves pages out of the files.
- Pages link their Markdown in `<head>` with `<link rel="alternate" type="text/markdown">`.
- Needs Fumadocs 16.19.3 or later.

## @fumapress/core@0.1.1

### Named a default plugin listed twice in more errors

- Listing a default plugin that adds a slot item, like `vercelImage()`, says that it is added twice, like plugins that add a route.

## @fumapress/core@0.1.0

### Shared engine of Fumapress

- `@fumapress/core` is the internal engine of `fumapress` and `@fumapress/astro`. Sites import from those two packages.

### Fixes

- Content pages are served at the URLs of the `url` option of `createPress()`.
- Boolean attributes of head tags, like `async: ""`, are kept.
- Page actions and the feedback form reset on client navigation, and no empty row is left without actions.
- A rest param in a custom page path, like `/[...lang]/about`, matches only its own paths.

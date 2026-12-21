## @fumapress/feedback@2.0.2

### Bundled icons

- `fumapress` no longer installs `lucide-react`. Install it if your site imports it, for example through `lucideIconsPlugin()`.
- `@fumapress/blog`, `@fumapress/tegami` and `@fumapress/feedback` ship the icons they use.

### Smaller GitHub storage

- `githubFeedbackPlugin()` no longer installs Octokit, with the same options and behavior.

## @fumapress/feedback@2.0.0

### Feedback on Waku and Astro

- `feedbackPlugin()`, `githubFeedbackPlugin()` and `emailFeedbackPlugin()` work on Waku and Astro, and `fumapress` is no longer a peer dependency.
- Page feedback is the `feedback:page` slot item, `props.slots["feedback:page"]` in `ui.renderPage`.
- Changed: actions of `feedbackPlugin()` run on the server at `/api/feedback/page` and `/api/feedback/text` instead of as Server Functions. A `Response` an action throws is the answer.
- Actions exported from `'use client'` modules run in the browser, also on a site without a server.
- `feedbackPlugin()` accepts `beforeRequest`, like the integrations.
- `githubFeedbackPlugin()` finds the existing discussion of a page instead of opening a new one for each feedback.
- Feedback routes answer 400 to invalid JSON.

## @fumapress/feedback@1.1.5

### Keep the path of `site.baseUrl` in absolute URLs

Absolute URLs are now joined to `site.baseUrl` instead of resolved against it, so sites served from a sub-path (e.g. GitHub Pages project sites) keep it in `og:image`, canonical, `og:url`, `hreflang` links, sitemap entries, the robots `Sitemap` entry and RSS links. Before, `https://user.github.io/repo` produced `https://user.github.io/index.webp` instead of `https://user.github.io/repo/index.webp`.

The RSS `<link rel="alternate">` now includes `basePath` too.

## @fumapress/feedback@1.1.4

### Support the Spacious layout

Pages rendered with `createSpaciousLayoutPage()` of `fumapress/layouts/spacious` get the same integration as the docs and notebook layouts.

## @fumapress/feedback@1.1.3

### Swap `cnfast` for `cn`

Class name merging now runs on [`cn`](https://github.com/shadcn-ui/cn) instead of `cnfast`. Both are drop-in replacements for `clsx` + `tailwind-merge`, so merge behavior and the classes you get out are unchanged.

## @fumapress/feedback@1.1.2

### Loosen `fumapress` dependency ranges

Peer dependencies on `fumapress` (and `@fumapress/*`) now publish as `^x.y.z` instead of an exact version pin, so these packages stay compatible with newer core releases without needing a re-release.

## @fumapress/feedback@1.0.0

### Redesign the core API for v1

Layouts move onto the config object (`renderPage`, `renderRoot`, `renderNotFound`, `defaultLayoutProps`), `content` replaces `loader`, and plugin types are renamed (`PressPlugin`, `AppShape`).

See the [migration guide](https://press.fumadocs.dev/docs/migrate).

## @fumapress/feedback@1.0.0-beta.0 (beta)

### Redesign the core API for v1

Layouts move onto the config object (`renderPage`, `renderRoot`, `renderNotFound`, `defaultLayoutProps`), `content` replaces `loader`, and plugin types are renamed (`PressPlugin`, `AppShape`).

See the [migration guide](https://press.fumadocs.dev/docs/migrate).

## @fumapress/feedback@0.7.0

### Default to Base UI

CLI & internal packages now use Base UI over Radix UI by default.

### Auto-detect CJS deps with export maps

The Vite plugin now pre-bundles CJS dependencies that ship an `exports` field (e.g. `use-sync-external-store` pulled in by Base UI), including their deep imports. The manual `optimizeDeps.include` workaround and the direct `use-sync-external-store` dependency are no longer needed.

### Use cnfast for class merging

Class name helpers now use `cnfast` instead of `tailwind-merge` directly for compatible Tailwind class merging with faster runtime performance.

## @fumapress/feedback@0.6.3

### Bump deps

Use Waku beta 6 and AI SDK 7.

# @fumapress/feedback

## 0.6.2

### Patch Changes

- Updated dependencies [ca207d9]
- Updated dependencies [5d7e41d]
  - fumapress@0.6.2

## 0.6.1

### Patch Changes

- Updated dependencies [944bd1c]
  - fumapress@0.6.1

## 0.6.0

### Patch Changes

- Updated dependencies [16d246d]
  - fumapress@0.6.0

## 0.5.5

### Patch Changes

- 892ff9f: Fix handling of `basePath` in plugins
- Updated dependencies [892ff9f]
  - fumapress@0.5.5

## 0.5.4

### Patch Changes

- Updated dependencies [fe349d3]
  - fumapress@0.5.4

## 0.5.3

### Patch Changes

- Updated dependencies [719a1da]
- Updated dependencies [ea0439d]
- Updated dependencies [67609a3]
- Updated dependencies [5f93010]
  - fumapress@0.5.3

## 0.5.2

### Patch Changes

- 6ce388d: fix feedback footer placement
- Updated dependencies [a7e1829]
- Updated dependencies [4a73ee5]
  - fumapress@0.5.2

## 0.5.1

### Patch Changes

- Updated dependencies [793f82d]
- Updated dependencies [6c089fd]
- Updated dependencies [9ea0ee6]
  - fumapress@0.5.1

## 0.5.0

### Patch Changes

- Updated dependencies [426e392]
- Updated dependencies [0fe67b0]
- Updated dependencies [c8a2fbd]
- Updated dependencies [be15a6f]
- Updated dependencies [60b23a7]
  - fumapress@0.5.0

## 0.4.0

### Patch Changes

- Updated dependencies [7f4f577]
- Updated dependencies [c35796d]
- Updated dependencies [3eb4adc]
- Updated dependencies [2e7bc34]
- Updated dependencies [e145b15]
  - fumapress@0.4.0

## 0.3.1

### Patch Changes

- Updated dependencies [86467b7]
- Updated dependencies [b6e011e]
- Updated dependencies [043dd3e]
  - fumapress@0.3.1

## 0.3.0

### Patch Changes

- Updated dependencies [60fd1c3]
- Updated dependencies [145f92b]
- Updated dependencies [b1a00a0]
  - fumapress@0.3.0

## 0.2.5

### Patch Changes

- 266b3f5: Support children transformer
- Updated dependencies [266b3f5]
  - fumapress@0.2.5

## 0.2.4

### Patch Changes

- Updated dependencies [d19df8b]
  - fumapress@0.2.4

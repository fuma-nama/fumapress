## @fumapress/blog@0.2.0

### Support tags with special characters

Prerendered tag pages support tags like `C#`, `CI/CD` and `100%`, which failed the build before. Their URLs have a `-` in place of these characters, like `/blog/tags/ci-cd`. The pages of tags with `|` or `^` move, like `/blog/tags/a%7Cb` to `/blog/tags/a-b`.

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

## @fumapress/blog@0.1.2

### Bundled icons

- `fumapress` no longer installs `lucide-react`. Install it if your site imports it, for example through `lucideIconsPlugin()`.
- `@fumapress/blog`, `@fumapress/tegami` and `@fumapress/feedback` ship the icons they use.

## @fumapress/blog@0.1.1

### Updated Fumadocs to 16.19.3

- Needs Fumadocs 16.19.3 or later.
- The `get_page` tool of `mcpPlugin()` accepts URLs with a hash or query, like the URLs of search results.
- Components without a Markdown form keep their MDX tag name in the Markdown of pages, also in production builds.

### Hid the empty table of contents

- Posts without headings no longer show the "Table of Contents" button of the panel.

## @fumapress/blog@0.1.0

### Blog for Waku and Astro

- `@fumapress/blog` is the blog of a Fumapress site, replacing `fumapress/plugins/blog`. `blogPlugin({ source: "blog" })` renders the posts of one or more source keys.
- Import its styles with `@import "@fumapress/blog/css/preset.css";` and its frontmatter schema `blogPageSchema` from `@fumapress/blog/schema`.
- `ui.renderPage` receives typed props for `blog.index`, `blog.tags`, `blog.tag` and the post pages. Compose them with `BlogIndexView`, `BlogTagsView`, `BlogTagView` and `BlogPostView`.
- Tags, authors and cover images come from the `getTags`, `getAuthors` and `getImage` options, falling back to the frontmatter.
- `getBlogPosts(ctx, { lang })` lists the posts on custom pages, like a landing page. Without i18n, `getBlogPosts(ctx)`.
- The index and tag pages render on demand when their content source is dynamic.

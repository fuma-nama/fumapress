---
packages:
  "npm:fumapress": minor
  "npm:@fumapress/astro": minor
  "npm:create-fumapress": patch
---

### Updated to Fumadocs MDX 16

- `fumapress` needs Fumadocs MDX 16 and Fumadocs 16.20.0 or later. See the [Fumadocs MDX 16 upgrade guide](https://fumadocs.dev/blog/mdx-v16).
- `@fumapress/astro` needs `@fumadocs/astro` 0.4.
- Collections no longer need `async: true` or `postprocess: { includeProcessedMarkdown: true }`, since both are now the default.
- `press()` of `@fumapress/astro` no longer needs `includeProcessedMarkdown: true`, since processed Markdown is now the default there too.
- New projects leave these options out.
- pnpm projects no longer need `allowBuilds: { esbuild: false }` in `pnpm-workspace.yaml`, and new projects don't create the file.

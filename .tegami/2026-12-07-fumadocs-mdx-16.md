---
packages:
  "npm:fumapress": minor
  "npm:create-fumapress": patch
---

### Updated to Fumadocs MDX 16

- Needs Fumadocs MDX 16 and Fumadocs 16.20.0 or later. See the [Fumadocs MDX 16 upgrade guide](https://fumadocs.dev/blog/mdx-v16).
- Collections no longer need `async: true` or `postprocess: { includeProcessedMarkdown: true }`, since both are now the default.
- pnpm projects no longer need `allowBuilds: { esbuild: false }` in `pnpm-workspace.yaml`, and new projects don't create the file.

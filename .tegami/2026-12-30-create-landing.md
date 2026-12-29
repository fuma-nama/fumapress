---
packages:
  "npm:create-fumapress": minor
---

### Add a landing page or Fumadocs Factory to new sites

- `--home` adds a landing page, and serves the docs at `/docs`.
- `--factory` sets up [Fumadocs Factory](https://press.fumadocs.dev/docs/factory), an AI agent that updates your docs when your code changes.
- New Waku sites have a file for their MDX components, `src/components/mdx.tsx`, and for their collections, `src/lib/source.ts`.

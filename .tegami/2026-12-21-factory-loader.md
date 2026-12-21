---
packages:
  "npm:fumapress": patch
  "npm:@fumapress/core": patch
  "npm:@fumapress/astro": patch
---

### Read content outside the site

Pass the default export of `press.config` to `await getLoader(press)` to read a snapshot of the site's content. Import `getLoader` from `fumapress` on Waku or `@fumapress/astro/config` on Astro.

Tools like Fumadocs Factory can now reuse the site's Vite plugins in middleware mode without starting Waku.

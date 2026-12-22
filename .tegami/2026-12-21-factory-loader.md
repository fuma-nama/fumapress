---
packages:
  "npm:fumapress": patch
  "npm:@fumapress/core": patch
  "npm:@fumapress/astro": patch
---

### Update your docs with Fumadocs Factory

- Set up [Fumadocs Factory](https://press.fumadocs.dev/docs/factory), an AI agent that updates your docs when your code changes.
- Pass your site to Factory with `pressSource()` from `fumapress/factory` on Waku, or `@fumapress/astro/factory` on Astro.

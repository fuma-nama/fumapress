---
packages:
  "npm:fumapress": patch
  "npm:@fumapress/astro": patch
  "npm:@fumapress/core": patch
  "npm:create-fumapress": patch
---

### Let your AI agent set up docs with `fumapress agent`

Ask your agent to run `npx fumapress agent`. It prints one guide, from an empty folder to finished docs.

### New sites name their content source `docs`

`props.type` is `"docs"` for content pages in `ui.renderPage`, so you can check it to change their layout.

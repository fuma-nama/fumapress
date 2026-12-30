---
packages:
  "npm:fumapress": minor
  "npm:@fumapress/astro": minor
  "npm:@fumapress/core": minor
  "npm:create-fumapress": patch
---

### Guide AI agents with `fumapress agent`

`npx fumapress agent` lists guides for AI agents to plan pages, write them, change the look and add features, with what is left to do in your site. The `AGENTS.md` of new sites has the same list.

New sites name their content source `docs`, so that `props.type === "docs"` works in `ui.renderPage`.

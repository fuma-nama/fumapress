---
packages:
  "npm:fumapress": minor
  "npm:@fumapress/core": minor
  "npm:@fumapress/astro": minor
---

### Refactored the default search

- `recommendedPreset()` searches with the built-in engine of Fumadocs instead of FlexSearch. Its static index is smaller and loads faster.
- `search` of `recommendedPreset()` takes the options of `oramaSearchPlugin()`. FlexSearch options like `localeMap` go to `flexsearchPlugin()`.
- A site that sets `search: false` to list `oramaSearchPlugin()` can remove both.
- `flexsearch` is no longer installed. To keep FlexSearch, install `flexsearch`, set `search: false` and add `flexsearchPlugin()`.
- A custom dialog for the default static index uses `useStaticSearch` from `fumadocs-core/search/client/orama-static` instead of `useFlexsearchStatic`.

---
packages:
  "npm:@fumapress/core": patch
---

### Fix page URLs with special characters

The sitemap, canonical and `hreflang` links of custom and plugin pages encode `%`, `#` and `?` in route params.

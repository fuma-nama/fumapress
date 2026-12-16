---
packages:
  "npm:@fumapress/astro": patch
---

### Fix language links of plugin pages

Plugin pages rendered on demand have their `hreflang` links when a route param contains `#`, `?` or `%`.

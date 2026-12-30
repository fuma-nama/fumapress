Install the packages:

```npm
npm i fumadocs-typescript fumadocs-twoslash @fumadocs/satteri
```

Add their plugins to `press()`:

```js title="astro.config.mjs"
import { defineConfig } from "astro/config";
import { remarkAutoTypeTable } from "@fumadocs/satteri/remark-auto-type-table";
import press from "@fumapress/astro";
import { rehypeCodeDefaultOptions } from "fumadocs-core/mdx-plugins";
import { transformerTwoslash } from "fumadocs-twoslash";

export default defineConfig({
  integrations: [
    press({
      components: "./src/components/mdx.tsx",
      mdastPlugins: [remarkAutoTypeTable()],
      rehypeCodeOptions: {
        transformers: [...(rehypeCodeDefaultOptions.transformers ?? []), transformerTwoslash()],
      },
    }),
  ],
});
```

Add their components to the MDX components module, and the styles after the other imports of your stylesheet:

```tsx tab="src/components/mdx.tsx"
import * as Twoslash from "fumadocs-twoslash/ui";
import { TypeTable } from "fumadocs-ui/components/type-table";
import defaultMdxComponents from "fumadocs-ui/mdx";
import type { MDXComponents } from "mdx/types";

export default {
  ...defaultMdxComponents,
  ...Twoslash,
  TypeTable,
} satisfies MDXComponents;
```

```css tab="src/app.css"
@import "fumadocs-twoslash/twoslash.css";
```

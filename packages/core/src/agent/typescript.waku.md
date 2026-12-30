Install the packages:

```npm
npm i fumadocs-typescript fumadocs-twoslash
```

Add their plugins to `source.config.ts`, next to `vite.config.ts`:

```ts title="source.config.ts"
import { defineConfig } from "fumadocs-mdx/config";
import { rehypeCodeDefaultOptions } from "fumadocs-core/mdx-plugins";
import { transformerTwoslash } from "fumadocs-twoslash";
import { remarkAutoTypeTable } from "fumadocs-typescript";

export default defineConfig({
  mdxOptions: {
    remarkPlugins: [remarkAutoTypeTable],
    rehypeCodeOptions: {
      transformers: [...(rehypeCodeDefaultOptions.transformers ?? []), transformerTwoslash()],
    },
  },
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

Register the module in `vite.config.ts` with `press({ components: "./src/components/mdx.tsx" })`.

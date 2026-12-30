# Set up the docs

Set up the docs of this project yourself, from the site to its pages and design. Decide from the project and what the user asked for, and ask only what neither can tell you.

## 1. Study the project

Find out who uses it, what for, and what they need to know first. Read the README, the public API, the examples, and the docs and branding it already has.

## 2. Create the site

Use the docs site if there is one. Otherwise, create it in a folder like `docs`, or `apps/docs` in a monorepo:

```bash
npx create-fumapress@latest docs --framework <waku|astro> --package-manager <npm|pnpm|yarn|bun> --yes
```

Use Waku, unless the project is built with Astro or the user asks for it. The links below are for Waku. The docs for Astro are at `/docs/astro`, like https://press.fumadocs.dev/docs/astro/content.md

## 3. Write the pages

Write them in `content`, in place of the sample page:

- Give each task that readers come for a page, the most common first. `index` is the quick start: what the product is for in one sentence, how to install it, and the shortest way to a useful result.
- Put the options and commands that readers look up in a reference, generated from the code where there is a type or an API schema.
- Start a page with the smallest example that works, then add one variation at a time. Rare cases come last.
- Give a code block a `title`: the path of a file, or `Output` for a result.
- Show code instead of describing it. Keep a sentence only if readers would do something differently without it.
- Take samples from the examples and tests of the product, or run them. Read the code to learn what an option does, and leave out what you can't confirm.
- When the project has docs already, keep their terms and tone.

Syntax, the sidebar, and tables generated from types: https://press.fumadocs.dev/docs/content.md. These tables read the package they document, so add it to the `devDependencies` of the site. When it is in the folder above, that is `npm i -D ..`, or `pnpm add -D ..`.

## 4. Design it for the product

`press.config.tsx` has the name, links, logo and layout:

```tsx title="press.config.tsx"
// the content source of the template stays as it is
export default createPress({ docs: content }).config({
  site: {
    name: "Acme",
    baseUrl: "https://docs.acme.dev",
    // links to the repository, and to the source of each page
    git: { user: "acme", repo: "sdk", branch: "main" },
  },
  // files in `public`
  head: [{ tag: "link", attrs: { rel: "icon", href: "/favicon.svg" } }],
  ui: {
    // only for a logo, the navbar shows the name already
    layoutProps: { nav: { title: <Logo /> } },
    renderPage(props) {
      // or `glass` and `spacious`, which also need a CSS import
      if (props.type === "docs") return props.renderDefault({ layout: "notebook" });
      return props.renderDefault();
    },
  },
});
```

- **Colors:** set `--color-fd-primary` to the brand color in `@theme` of `src/app.css`, and to a lighter tint in `.dark`. Color schemes and fonts: https://press.fumadocs.dev/docs/configuration.md
- **Home page:** a file in `src/pages`, with `baseSlugs: ["docs"]` in the second argument of `createPress()` to move the docs from `/` to `/docs`: https://press.fumadocs.dev/docs/custom-pages.md
- **Your own UI:** replace the sidebar, the header or the whole layout: https://press.fumadocs.dev/docs/layouts.md

## 5. Add features

Search, Open Graph images, `llms.txt`, the sitemap and RSS work already. Add what these docs need, as a plugin in `press.config.tsx`:

- API reference from OpenAPI, AsyncAPI or GraphQL: https://press.fumadocs.dev/docs/plugins/api-docs.md
- Blog: https://press.fumadocs.dev/docs/plugins/blog.md
- Changelog from the release notes of Tegami: https://press.fumadocs.dev/docs/plugins/changelog.md
- AI chat and an MCP server: https://press.fumadocs.dev/docs/plugins/ai.md
- Feedback on pages: https://press.fumadocs.dev/docs/plugins/feedback.md
- Broken links that fail the build: https://press.fumadocs.dev/docs/plugins/link-validation.md

For anything else, find its page in https://press.fumadocs.dev/llms.txt

## 6. Check the site

Build it, then open it on desktop and phone, in light and dark mode. Check that every page is in the sidebar, that search, links and code samples work, and that nothing of the template is left. Tell the user what you made, how to start it, and what you couldn't confirm.

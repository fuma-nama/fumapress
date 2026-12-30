# Change the look

`press.config.tsx` has the options for the name, links and layouts, and `src/app.css` the colors. For more than that, render your own layouts, components and pages.

## Name, Logo and Links

They are options of `.config()`:

```tsx title="press.config.tsx"
createPress(content).config({
  site: {
    // the navbar shows it too, so `nav.title` is only for a logo
    name: "Acme",
    // links to the repository in the navbar, and to the source of each page
    git: { user: "acme", repo: "sdk", branch: "main" },
  },
  // the mark of the logo, square, in `public/`
  head: [{ tag: "link", attrs: { rel: "icon", href: "/favicon.svg" } }],
  ui: {
    layoutProps: {
      nav: {
        title: (
          <>
            <Logo /> Acme
          </>
        ),
      },
      links: [{ text: "Playground", url: "https://play.acme.dev", external: true }],
    },
  },
});
```

- `nav.title` has the logo as an inline SVG of about 20px before the name, or alone when it spells the name. A logo with one color uses `fill="currentColor"`. A logo with a gradient or a mask goes in `public/`, shown with an `<img>`. Inline, it can disappear, because the layout renders the title twice and both copies have the same `id`.
- The sidebar shows `links` too, so a link to a docs page is there twice. `site.git` already adds the repository.

All options: {docs}/configuration.md

## Colors

`src/app.css` imports a color scheme, here `neutral`. The order of the imports matters:

```css title="src/app.css"
@import "tailwindcss";
@import "fumadocs-ui/css/neutral.css";
@import "fumadocs-ui/css/preset.css";
@import "{css}/preset.css";
```

`{css}/default.css` is all four in one, with `neutral`.

| Color scheme         | Look                                                        |
| -------------------- | ----------------------------------------------------------- |
| `neutral`, `black`   | Gray, so that the brand color stands out                    |
| `vitepress`          | White, with indigo links                                    |
| `solar`              | Gray, with a muted blue, and almost black in the dark theme |
| `ocean`, `ruby`      | Light gray, and deep blue or wine red in the dark theme     |
| `emerald`, `purple`  | Tinted with mint or lavender                                |
| `aspen`              | Tinted with olive green                                     |
| `dusk`, `catppuccin` | Soft, bluish grays, with rose or violet                     |

The primary color is the one of the active sidebar item, buttons and highlighted lines of code. Set it after the imports:

```css title="src/app.css"
@theme {
  /* on a light background: dark enough to read as text */
  --color-fd-primary: hsl(221, 83%, 45%);
}

.dark {
  /* on a dark background: a lighter tint of the same hue */
  --color-fd-primary: hsl(221, 90%, 72%);
}
```

`--color-fd-primary-foreground` is the text on buttons. All variables: https://fumadocs.dev/docs/ui/theme.md

## Layout

| Layout     | Use it for                                                        |
| ---------- | ----------------------------------------------------------------- |
| `docs`     | The default: sidebar, page and table of contents. Fits most sites |
| `notebook` | Large docs with several sections: a top navbar and a compact page |
| `glass`    | Brands with a strong visual style: floating, translucent panels   |
| `spacious` | A calm look: the page in an inset panel, which scrolls on its own |

To switch, pass the name to `renderDefault()`:

```tsx title="press.config.tsx"
// `docs` names the source: `props.type` is `undefined` without a key
createPress({ docs: content }).config({
  ui: {
    renderPage(props) {
      if (props.type === "docs") return props.renderDefault({ layout: "notebook" });
      return props.renderDefault();
    },
  },
});
```

`glass` and `spacious` also need `@import "fumadocs-ui/css/generated/glass.css";` or `spacious.css`, right after `tailwindcss` in `src/app.css`.

## Your Own UI

| To change                                            | Use                                                                                             |
| ---------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| Parts of a layout, like a banner in the sidebar      | `layoutProps` and `pageProps` of `renderDefault()`, which take JSX: {docs}/layouts.md           |
| Its sidebar, header or search button                 | `slots` in `layoutProps` take your own components: https://fumadocs.dev/docs/ui/layouts/docs.md |
| The structure of a page, or the code of a layout     | Your own layout, returned from `renderPage`: {docs}/layouts.md                                  |
| What Markdown renders, and components for your pages | The MDX components module: {docs}/content.md                                                    |
| The home page, or any page outside the docs          | A file in `src/pages`, with `baseSlugs: ["docs"]` to free `/`: {docs}/custom-pages.md           |

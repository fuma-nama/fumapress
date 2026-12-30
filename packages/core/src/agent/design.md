# Design the site

Choose a color scheme and a layout that suit the product. With its name, logo and brand color, they make the site look like its product. Don't restyle the components, or build your own for the sidebar, the navbar or the search.

## Find the Brand

| What            | Where to look                                                                   |
| --------------- | ------------------------------------------------------------------------------- |
| The logo        | An SVG in the repository, the header of the website, or its favicon             |
| The brand color | The fill of the logo, a `--primary` CSS variable, or the `theme-color` meta tag |
| Light or dark   | The default look of the website                                                 |

When the product has no brand, write its name as text and pick one accent color. Keep everything else neutral.

## Name, Logo and Links

`.config()` in `press.config.tsx` has them all. There are no files for the layout or the docs page to edit:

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

- Keep the tags that `head` already has.
- `nav.title` has the logo as an inline SVG of about 20px before the name, or alone when it spells the name. A logo with one color uses `fill="currentColor"`. A logo with a gradient or a mask goes in `public/`, shown with an `<img>`. Inline, it can disappear, because the layout renders the title twice and both copies have the same `id`.
- `links` are for what is not in the docs, like the website, a playground or a community. The sidebar shows them too, so a link to a docs page would be there twice. `site.git` already adds the repository.

All options: {docs}/configuration.md

## Landing Page

When the site has `src/components/home-page.tsx`, its design is done. Change only the `content` object at its top, and add the demo and the pictures it shows. The comment on each field says what to write, and `code` is a template string: write a backtick as `` \` `` and `${` as `\${`.

- Show the real thing: a demo that the product already has as a component, copied with its stylesheet, a current screenshot from its repository or website, or code with the output that it printed.
- Write no other components and styles, and no jokes or slogans that the product doesn't use itself.
- Delete what is left of the template, like its texts, links and icon, and pictures that no page uses.

Otherwise the first page of the docs can be the home page. For a landing page of your own, follow {docs}/custom-pages.md

## Colors

`src/app.css` imports a color scheme. Change `neutral` to pick another one, and keep the order of the imports:

```css title="src/app.css"
@import "tailwindcss";
@import "fumadocs-ui/css/neutral.css";
@import "fumadocs-ui/css/preset.css";
@import "{css}/preset.css";
```

When it imports only `{css}/default.css`, replace that import with the four above.

| Color scheme         | Look                                                        |
| -------------------- | ----------------------------------------------------------- |
| `neutral`, `black`   | Gray, so that the brand color stands out                    |
| `vitepress`          | White, with indigo links                                    |
| `solar`              | Gray, with a muted blue, and almost black in the dark theme |
| `ocean`, `ruby`      | Light gray, and deep blue or wine red in the dark theme     |
| `emerald`, `purple`  | Tinted with mint or lavender                                |
| `aspen`              | Tinted with olive green                                     |
| `dusk`, `catppuccin` | Soft, bluish grays, with rose or violet                     |

Set the primary color to the brand color after the imports. It colors the active sidebar item, buttons and highlighted lines of code:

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

Set `--color-fd-primary-foreground` too when the text on buttons is hard to read. All variables: https://fumadocs.dev/docs/ui/theme.md

## Layout

| Layout     | Use it for                                                        |
| ---------- | ----------------------------------------------------------------- |
| `docs`     | The default: sidebar, page and table of contents. Fits most sites |
| `notebook` | Large docs with several sections: a top navbar and a compact page |
| `glass`    | Brands with a strong visual style: floating, translucent panels   |
| `spacious` | A calm look: the page in an inset panel, which scrolls on its own |

To switch, pass the name to `renderDefault()`:

```tsx title="press.config.tsx"
createPress(content).config({
  ui: {
    renderPage(props) {
      if (props.type === "docs") return props.renderDefault({ layout: "notebook" });
      return props.renderDefault();
    },
  },
});
```

`glass` and `spacious` also need `@import "fumadocs-ui/css/generated/glass.css";` or `spacious.css`, right after `tailwindcss` in `src/app.css`. More: {docs}/layouts.md

## Checking

```bash
{build}
{command}
```

Then open the home page and a docs page in light and dark mode. The logo must be visible in both, and the primary color readable as text.

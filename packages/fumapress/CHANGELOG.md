## fumapress@2.2.3

### Let your AI agent set up docs with `fumapress agent`

Ask your agent to run `npx fumapress agent`. It prints one guide, from an empty folder to finished docs.

### New sites name their content source `docs`

`props.type` is `"docs"` for content pages in `ui.renderPage`, so you can check it to change their layout.

## fumapress@2.2.2

### Use the production URL of Vercel and Netlify

Without `site.baseUrl`, the sitemap, RSS, canonical links and Open Graph images use the production URL of your project on Vercel and Netlify, instead of relative URLs.

## fumapress@2.2.1

### Update your docs with Fumadocs Factory

- Set up [Fumadocs Factory](https://press.fumadocs.dev/docs/factory), an AI agent that updates your docs when your code changes.
- Pass your site to Factory with `pressSource()` from `fumapress/factory` on Waku, or `@fumapress/astro/factory` on Astro.

## fumapress@2.2.0

### Updated to Fumadocs 17

- Fumapress needs Fumadocs 17. Follow its [upgrade guide](https://fumadocs.dev/blog/v17) and update every Fumadocs package together.
- Fumadocs UI is now built on Base UI, so install `fumadocs-ui` instead of `fumadocs-ui@npm:@fumadocs/base-ui`.
- `fumapress` needs Fumadocs MDX 16.1.4 or later, and `@fumapress/astro` needs `@fumadocs/astro` 0.5.
- The layouts no longer take an `i18n` option. Sites with more than one language show the language select on their own.
- New projects install the plain `fumadocs-ui`, without `@base-ui/react`.

### Highlights in place of Shiki

- [Highlights](https://diffs.com/highlights) now highlights code blocks, so you can uninstall `shiki` if your own code doesn't use it.
- Sites with API pages deploy less JavaScript. The client files of our OpenAPI example went from 11.7 MB to 4.1 MB.
- With a strict Content Security Policy, allow `'wasm-unsafe-eval'` in `script-src` for code that is highlighted in the browser, like in the API playground.

### Updated Waku to 1.0.0-rc.7

- Fumapress runs on Waku `1.0.0-rc.7`. If you have a custom server entry, pin `waku` to `1.0.0-rc.7`.
- Waku removed `unstable_notFound()` and `unstable_redirect()`. Import `notFound()` and `redirect()` from `fumapress/router` instead, which work as before.
- Pages rendered on demand have `Cache-Control: private, no-store`, unless their source has a `staleTime`.
- On a Node.js server, browsers keep the files of `/assets` for a year. Rename a file in `public/assets` when you change it.
- Vercel Functions run on Node.js 24.

### Refactored route params

Custom pages, layouts and slices receive the route params in `params`, and no longer as props of their own. This includes the ones that plugins and server entries create with `createPages`:

```diff title="src/pages/showcase/[slug].tsx"
- export default function Showcase({ slug }: Props) {
+ export default function Showcase({ params: { slug } }: Props) {
```

- Params are decoded: `/showcase/%E6%97%A5%E6%9C%AC` gives `日本`. Remove your own `decodeURIComponent()`.
- `path` is always encoded, like in the URL.
- The `id` of a `<Slice>` is text, like `card/日本`. Remove your own `encodeURIComponent()`.
- A space in `staticPaths` stays a space. The page of `"hello world"` moves from `/hello-world` to `/hello%20world`.
- The path of a prerendered page can't contain `%`, `^`, `|` or `[`. Rename a content file like `100%.mdx`, or render its source on demand.
- An API route rendered on demand can't have the pattern of your pages. Move a file like `_api/[...path].ts` into a folder, like `_api/api/[...path].ts`.

### API docs, Obsidian and AI chat on Cloudflare Workers

- Sites with OpenAPI pages, AsyncAPI pages, a prerendered Obsidian vault or the AI chat build and run on Cloudflare Workers.
- Packages use their builds for Workers or browsers, like with Wrangler.
- The proxy of the API playground needs `allowedOrigins` on Workers.
- The generated `wrangler.jsonc` enables `nodejs_compat`. In a config that you already have, add it to `compatibility_flags`.

### Smaller Cloudflare Workers

- A site that highlights code on demand deploys a Worker 1.5 to 3 MB smaller after compression.

### Fixes

- Pages rendered on demand no longer fail with a 500 on sites that have a static page with params, like `src/pages/tags/[tag].tsx`.
- On sites with pages rendered on demand, the sitemap follows the `data` of prerendered custom pages, like `sitemap: false`, and lists the ones with `staticPaths`.
- A prerendered custom page with `autoI18n: false` is a 404 under the prefix of a language, and no longer a 500.
- A site that needs no server deploys to Cloudflare with the generated `wrangler.jsonc`. If `wrangler deploy` didn't find `src/waku.server`, delete your `wrangler.jsonc` and build again.
- On Cloudflare, prerendered pages with a space or characters like `日本` in their URL no longer return a 404.
- With a base path, link validation no longer reports every link of the site, and custom pages rendered on demand have their Open Graph images.
- A link to a missing page shows the 404 page in the language of the reader.

## fumapress@2.1.0

### Refactored the default search

- `recommendedPreset()` searches with the built-in engine of Fumadocs instead of FlexSearch. Its static index is smaller and loads faster.
- `search` of `recommendedPreset()` takes the options of `oramaSearchPlugin()`. FlexSearch options like `localeMap` go to `flexsearchPlugin()`.
- A site that sets `search: false` to list `oramaSearchPlugin()` can remove both.
- `flexsearch` is no longer installed. To keep FlexSearch, install `flexsearch`, set `search: false` and add `flexsearchPlugin()`.
- A custom dialog for the default static index uses `useStaticSearch` from `fumadocs-core/search/client/orama-static` instead of `useFlexsearchStatic`.

### Bundled icons

- `fumapress` no longer installs `lucide-react`. Install it if your site imports it, for example through `lucideIconsPlugin()`.
- `@fumapress/blog`, `@fumapress/tegami` and `@fumapress/feedback` ship the icons they use.

### Updated to Fumadocs MDX 16

- `fumapress` needs Fumadocs MDX 16 and Fumadocs 16.20.0 or later. See the [Fumadocs MDX 16 upgrade guide](https://fumadocs.dev/blog/mdx-v16).
- `@fumapress/astro` needs `@fumadocs/astro` 0.4.
- Collections no longer need `async: true` or `postprocess: { includeProcessedMarkdown: true }`, since both are now the default.
- `press()` of `@fumapress/astro` no longer needs `includeProcessedMarkdown: true`, since processed Markdown is now the default there too.
- New projects leave these options out.
- pnpm projects no longer need `allowBuilds: { esbuild: false }` in `pnpm-workspace.yaml`, and new projects don't create the file.

## fumapress@2.0.3

### Updated Fumadocs to 16.19.3

- Needs Fumadocs 16.19.3 or later.
- The `get_page` tool of `mcpPlugin()` accepts URLs with a hash or query, like the URLs of search results.
- Components without a Markdown form keep their MDX tag name in the Markdown of pages, also in production builds.

### Updated Waku to 1.0.0-rc.5

- Fumapress runs on Waku `1.0.0-rc.5`.

### Markdown images load lazily

- Markdown images load lazily without a preload, like `next/image`. Images with `priority` load eagerly and are preloaded.

## fumapress@2.0.2

### Support sharp 0.35

- The optional `sharp` peer dependency accepts 0.35.

## fumapress@2.0.1

### Fixed sites with an old `@vitejs/plugin-rsc` in the lockfile

- Fumapress uses the `@vitejs/plugin-rsc` of Waku. A lockfile from Fumapress 1 no longer installs a second copy that fails every page.

### Updated Waku to 1.0.0-rc.4

- Fumapress runs on Waku `1.0.0-rc.4`, which needs React 19.3.1 or later.
- A custom server entry pins `waku` to `1.0.0-rc.4`.
- The `head` of `ui.renderRoot` has the charset and viewport tags, which Waku no longer adds to custom roots.
- API routes in `src/pages/_api` accept `CONNECT`, `TRACE` and `QUERY` handlers, like Waku.

## fumapress@2.0.0

### Fumapress 2

- This release has breaking changes, follow the [migration guide](https://press.fumadocs.dev/docs/migrate).

### Changed the site config to `createPress()`

- `press.config` exports `createPress(content, options).plugins(...).config({...})`, replacing `defineConfig()`, `.adapters()` and `.layouts()`.
- Removed `loaderOptions`: its fields are options of `createPress()`, and `loaderPlugins` replaces `loaderOptions.plugins`.
- `.config()` is optional: `createPress(content).plugins(...)` is a complete site.
- `ui.renderPage(props)` renders every page, content pages and plugin views, typed by `props.type`. `props.renderDefault()` is the built-in UI: `layout` picks a Fumadocs layout, and `layoutProps` and `pageProps` are typed by it.
- A custom layout reads `props.layoutProps`, `props.pageData`, `props.toc`, `props.body` and `props.slots`.
- Removed the layout factories of `fumapress/layouts/*`, use `renderDefault({ layout })` or the Fumadocs UI layouts directly in `ui.renderPage`. `selectTreeRoot(tree, "docs")` of `fumapress` replaces their `treeRoot` option.
- `ui.renderRoot` replaces `renderRoot` and also receives the styles as `head`. `ui.layoutProps` replaces `defaultLayoutProps`, `ui.translations` replaces `translations`, and the keyed `head` tags replace `meta`.
- `ui.providerProps` sets the root provider of every page, like `theme` or a custom `search.SearchDialog`.
- Removed `renderNotFound`. The 404 page is a custom `src/pages/404.tsx`, else a plugin view at `/404`, else the built-in page in the Home Layout.
- `preset` takes a list: `preset: []` replaces `preset: false`. `recommendedPreset({ rss: false })` drops one default plugin, `recommendedPreset({ sitemap: { path: "/map.xml" } })` passes it options.
- The MDX renderer is built in: `press({ components: "./src/components/mdx.tsx" })` of `fumapress/vite` replaces `fumadocsMdx()` of `fumapress/adapters/mdx`.
- `RenderPageProps<typeof app>`, `UIOptions<typeof app>`, `WakuRouteProps<typeof app, "/showcase/[slug]">` and `getPressContext<typeof app>()` type custom files, replacing `$context` and `.utils()`. `WakuRouteConfig` replaces `RouteConfig`.
- Fumapress needs the Base UI build of Fumadocs UI, `fumadocs-ui@npm:@fumadocs/base-ui`. The Radix UI build is no longer supported.
- Update `fumadocs-core` and `fumadocs-ui` to 16.18.2 or later, and `fumadocs-mdx` to 15.5.1 or later.

### Changed rendering to be per route

- `mode` of `createPress()` replaces the `mode` option, for one source or per source key. `auto` prerenders static sources and renders dynamic ones on demand, `force-dynamic` renders content on demand, and `force-static` prerenders a dynamic source loaded at build.
- Removed `this.mode` and `BuildMode`. Plugins read `this.getContentRender(source?)` instead.
- By default, pages of dynamic content sources render on demand, pages of static sources are prerendered, and one site can mix both.
- Pages rendered on demand from a dynamic source with `staleTime`, and their `.md` file and OG image, get `Cache-Control: public, s-maxage=<staleTime in seconds>`.
- The `.md` file and OG image of a page follow its route. The sitemap, RSS, `llms.txt` and `llms-full.txt` are prerendered unless a content source is dynamic.
- Custom pages default to `render: "static"` and custom API routes to `render: "dynamic"`. A static API route sets `render: "static"` in `getConfig()`, and can set `staticPaths`.
- `flexsearchPlugin()` and `oramaSearchPlugin()` follow the content source: static sources export an index at `/api/search.json`, dynamic sources search on the server. `render` overrides it.
- A site deploys as static files when no route renders on demand and no plugin has `middleware`. On a platform, the `static` option of Waku in a server entry leaves out the function of the adapter.
- A build without a server warns that the `middleware` of plugins never runs, naming the plugins.

### Changed the plugin API

- Plugins are `Plugin` of `fumapress`, replacing `PressPlugin`, and extend the framework plugins of `fumadocs-core/framework/plugin`. `PressContext<typeof app>` replaces `AppContext`.
- Hooks: `routes({ createApi, createView })`, `deriveRoutes()`, `middleware()`, `head()`, `slots()`, `layoutProps()`, `providerProps()`, `configureLoader()`, `transformPage()`, `getPageView()` and `build()`.
- `middleware()` runs first on every request of the server, the prerendered pages and static files of a Node.js server included. Files a platform serves never reach it.
- The `waku` hooks `createPages`, `honoMiddleware` and `unstable_serverEntry` replace `createPages`, `createMiddlewares` and `unstable_onServerEntry`. Plugin layouts live in route groups only.
- To replace a default plugin, set it to `false` in `recommendedPreset()` and list your plugin.
- `layoutProps()` of plugins sets the props of every layout, like `sidebar`, `tabs` and `aiChat`.
- `useLayoutProps()` of `fumapress/client` and `@fumapress/astro/client` returns the layout props that plugins give from client state, like the AI chat: spread it into a custom layout. The built-in UI applies them.
- Slot items have a unique name and a region: `actions`, `footer`, `toc-header`, `toc-footer`, `sidebar-banner`, `sidebar-footer`, `banner`, `body-wrapper` or `layout-wrapper`. The built-in UI places them, and `ui.renderPage` receives them by name in `props.slots`.
- The built-in page buttons are the slot items `core:markdown` and `core:view-options`.
- `PageData` is the data of every page. `getConfig()` of custom pages and `createView()` take `data`, like the `title` and `description` of the page in `<head>`. Plugins read it with `this.getPageData()`.
- For components per page, list the renderer, like `mdxPlugin()` of `fumadocs-mdx/press`, with `components` as a function of the page.
- Removed `preinit`, `configureRoutes`, plugin `renderPage`, `this.data` and `Adapter`.
- `fumapress` exports the types that plugins use, like `Context`, `HeadTag`, `SlotItem` and `PageData`.

### Removed packages and entries

- Removed `fumapress/plugins/openapi`, `fumapress/plugins/asyncapi`, `@fumapress/graphql`, `@fumapress/notion`, `@fumapress/sanity` and `@fumapress/obsidian`. Use the default export of `fumadocs-openapi/press`, `@fumadocs/asyncapi/press`, `@fumadocs/graphql/press`, `@fumadocs/notion/press`, `@fumadocs/sanity/press` and `fumadocs-obsidian/press`.
- Removed `fumapress/plugins/blog` and `fumapress/layouts/blog*`, use `@fumapress/blog`. `fumapress/css/preset.css` leaves out the blog styles, import `@fumapress/blog/css/preset.css` with it.
- Removed `fumapress/adapters/mdx/schema`. `pageSchema` and `metaSchema` are in `fumapress/schema`, `blogPageSchema` in `@fumapress/blog/schema`.
- Removed `fumapress/i18n`, the translations of plugins are added for you.

### Changed images

- `vercelImage()`, `cloudflareImage()` and `selfHostedImage()` replace `imagePlugin()` of `fumapress/plugins/image/*`. The preset picks the platform's.
- `selfHostedImage()` needs a server and `site.baseUrl`, without them images stay as they are. `vercelImage()` and `cloudflareImage()` work with static output.
- `data.ogImage` in `getConfig()` replaces `takumiOptions`, and `takumiPlugin()` takes `path` and `getImage` instead of `basePath` and `generate`.
- On Cloudflare Workers, Open Graph images use the WebAssembly build of Takumi without passing it yourself.

### Fixes

- A `basePath` works on Cloudflare, which needs Wrangler 4.148 or later, and on Netlify. Its root opened without a trailing slash hydrates on every host.
- `llms.txt` and the Markdown of pages link full page URLs, with the base path.
- The browser fetches the page tree once, instead of receiving it with every page. Change its lists in `pageTree.transformers` of the loader, not in `ui.renderPage`.
- On a Node.js server, `.md` files are served as `text/markdown` and `Accept: text/markdown` also serves the Markdown of prerendered pages.
- Markdown negotiation works on URLs with a trailing slash.
- The robots.txt sitemap link follows the sitemap `path` of `recommendedPreset()`, and sitemaps escape `&` in alternate links.
- Without a home page, the navbar title goes to the first page of the language, and so does `/` with i18n.
- When pages render on demand, a language root like `/cn` renders its page instead of a 404.

### Fixed client state between pages

- Client state of a page, like selected code tabs, no longer carries over to the next page. Tabs of the next page could show no content.

### Secured requests

- Other spellings of a URL path, like `//docs`, `/%64ocs`, `/docs/` or `/docs/index.html`, redirect to the normal path, so middleware sees the path the router matches.
- Middleware sees the page URL on every client navigation, whatever the request method.
- The self-hosted image optimizer fetches relative images from `site.baseUrl`, never from the `Host` of a request, and limits its memory.
- The route of `llmsPlugin({ routes: "all" })` that renders Markdown is unreachable from outside.
- A fully dynamic source no longer writes its page tree to the public directory.

### Leaving pages out of the sitemap

- `data.sitemap` in `getConfig()` leaves a custom page out of the sitemap with `false`, or sets its entry. Plugins pass it in `data` of `createPage()` in `waku.createPages`.

### Fixes

- Content pages are served at the URLs of the `url` option of `createPress()`.
- Boolean attributes of head tags, like `async: ""`, are kept.
- Page actions and the feedback form reset on client navigation, and no empty row is left without actions.
- A rest param in a custom page path, like `/[...lang]/about`, matches only its own paths.

### Preload links in `head`

- A `<link rel="preload">` or `<link rel="modulepreload">` in `head` is emitted once, near the top of `<head>`, instead of twice.
- The preload of the site's stylesheet uses `as="style"`, so browsers no longer ignore it with a console warning.

## fumapress@1.6.2

### Faster first page load in dev with `lucide-react`

In dev, named imports from `lucide-react` now load only the icons they import. This applies to imports in Fumadocs UI, Fumapress, and your own code. Before, importing one icon loaded all ~1,900 modules of `lucide-react`, once in each server environment and again in the browser. That slowed down the first page load after every `fumapress dev` start: by a few seconds, or over a minute on Windows.

`lucide-react` is no longer pre-bundled for the browser in dev. Production builds are unchanged, they already include only the icons in use.

### Site title links to the home of the current language

On i18n sites, the site title in the navbar now links to the home page of the language you are reading, like `/cn`, instead of `/`, which is the default language. Set `nav.url` in `defaultLayoutProps` to choose another link.

### Not found page in the language of the URL

On i18n sites, unknown URLs show the not found page in the language of their prefix, like `cn` for `/cn/missing`, instead of the default language. Outside static mode, it is rendered on request. Static sites keep one `404.html` in the default language.

The pages at `/{lang}/404` are removed: Waku never served them for unknown URLs, and they now get the not found page with a 404 status like any other unknown URL.

## fumapress@1.6.1

### Keep the path of `site.baseUrl` in absolute URLs

Absolute URLs are now joined to `site.baseUrl` instead of resolved against it, so sites served from a sub-path (e.g. GitHub Pages project sites) keep it in `og:image`, canonical, `og:url`, `hreflang` links, sitemap entries, the robots `Sitemap` entry and RSS links. Before, `https://user.github.io/repo` produced `https://user.github.io/index.webp` instead of `https://user.github.io/repo/index.webp`.

The RSS `<link rel="alternate">` now includes `basePath` too.

## fumapress@1.6.0

### Spacious layout

`createSpaciousLayoutPage()` from `fumapress/layouts/spacious` renders pages with the Spacious layout of Fumadocs UI: a less compact docs layout, where the page sits in an inset panel beside the sidebar. It takes the same options as the other docs layouts, and the OpenAPI, AsyncAPI, and llms.txt plugins support it.

It requires the Base UI version of Fumadocs UI (`@fumadocs/base-ui`) v16.16.0 or above. Import its styles in `src/app.css`:

```css
@import "fumadocs-ui/css/generated/spacious.css";
```

### Look up pages with `getPageByUrl()`

The `.md` routes of the llms.txt plugin find pages with `getPageByUrl()` of the loader, the `fumadocs-core` peer dependency now requires v16.15.9 or above.

## fumapress@1.5.0

### Route functions for every language

`createPage()` and `createLayout()` of `createPages()` register a route under the prefix of its `lang` with the prop fixed, or outside any language without one. They replace `localeRoutes()` and `withLang()` in plugins, so the `fumapress/internal` entry point is removed, and `render` defaults to the mode of the app, for `createApiIsomorphic()` too.

### Routes of the app

Every page of `createPage()` is listed in `getRoutes()` of `createPages()` with its pages and their translations. Plugins work with them in the new `configureRoutes()` hook, which replaces `prepareCreatePages()`: Takumi and llms.txt derive their image and Markdown routes from it, and `route.meta` adds head tags to a page. `unstable_getCreated()` is removed. The sitemap lists the translations of routes, and the pages a dynamic route declares in `staticPaths`.

### Canonical URLs for every page

Pages of `src/pages` and `createPage()` get `<link rel="canonical">`, `og:url` and `hreflang` links like content pages, the blog routes included. Remove canonical links you added to these pages yourself, or they end up with two.

### `site.trailingSlash` is removed

Page URLs never have a trailing slash, like the routes of Waku.js. Hosts are configured to serve them that way instead: the generated `netlify.toml` disables Pretty URLs, so `/docs` no longer redirects to `/docs/`, and the Wrangler config already drops trailing slashes. `this.absoluteUrl()` lost its `file` option along with the policy.

### Blog tag pages without posts respond 404

On dynamic requests, a tag no post uses rendered an empty page.

## fumapress@1.4.1

### Support `fumadocs-openapi` v12

The `fumadocs-openapi` peer dependency now requires `^12.0.0`. Upgrade it alongside Fumapress if you use OpenAPI pages.

### Faster Vite config generation

The dependency crawl now reads each package once, keeps the shortest chain for every CommonJS dependency, and is memoized until the package manager's install state changes.

It also stops pre-bundling declaration-only packages such as `@types/mdx`, which made esbuild fail on type-space imports.

## fumapress@1.4.0

### Update to Waku 1.0.0-rc.1

Waku moves from `1.0.0-rc.0` to `1.0.0-rc.1`, which pins its React peers to `~19.3.0`.

`fumapress` now requires `react` and `react-dom` `^19.3.0`. Upgrade React alongside this release:

```bash
npm i react@^19.3.0 react-dom@^19.3.0
```

Projects created with `create-fumapress` are scaffolded with React 19.3 already.

## fumapress@1.3.2

### Fix `/llms.txt` content

`/llms.txt` was written as the literal string `[object Promise]` because the generated index was stringified instead of awaited. It now serves the real index. `/llms-full.txt` and the per-page `.md` routes were unaffected.

## fumapress@1.3.1

### Customize page actions

Docs, notebook, and glass layouts accept a `renderPageActions` interceptor for the Markdown copy button and view options menu, like the existing `renderLayout`, `renderPage`, and `renderBody` options.

Return `null` to hide the actions:

```tsx
createDocsLayoutPage({
  renderPageActions: () => null,
});
```

Plugins can intercept them too, through `actionsInterceptors` on the layout context data.

## fumapress@1.3.0

### Swap `cnfast` for `cn`

Class name merging now runs on [`cn`](https://github.com/shadcn-ui/cn) instead of `cnfast`. Both are drop-in replacements for `clsx` + `tailwind-merge`, so merge behavior and the classes you get out are unchanged.

### Blog authors, cover images and post navigation

`blogPageSchema` now includes `date`, `authors` and `image`. Register authors once with the `authors` option of `blogPlugin()`, the default layouts render the rest:

- post pages show the authors, the publish date, and links to the newer and older posts.
- post cards show the cover image and author avatars.

Both render through the `Image` component, so remote hosts need to be allowed by the image plugin.

Other content sources supply the new fields through the `blog:get-authors` and `blog:get-image` adapter hooks.

### Blog helpers for custom layouts

`fumapress/plugins/blog` exports `getBlogPosts()`, `getBlogAuthors()` and `tagSlug()`, so custom layouts no longer sort posts or resolve authors themselves.

### Tag pages use lowercase slugs

Tag routes and links go through `tagSlug()`, which lowercases the tag and replaces whitespace with `-`, so tags with spaces or capitals resolve. The tag page shows the tag as written in posts.

### Static deployment output

The deployment adapter now receives the render mode: with `mode: "static"`, Cloudflare deploys static assets without a Worker, Vercel and Netlify emit no function. No custom server entry needed.

Cloudflare and Netlify builds write `dist/public/_headers` to cache hashed assets for a year, unless your project has its own `public/_headers`. Static builds on Cloudflare also set `not_found_handling: "404-page"` in the generated `wrangler.jsonc`, so unknown URLs get the `404.html` page.

### Base URL fallback

The `site.baseUrl` fallback no longer reads the Cloudflare Pages variables, which Workers Builds never sets. The warning now says when Workers Builds is detected, since it exposes no site URL.

### Select the sidebar tree root

The docs, notebook and glass layouts accept a `treeRoot` option: the folder path to use as the root of the sidebar tree, such as the `baseDir` of a content collection. Paths are matched against the folder itself, so the same value works on every locale, and an unknown path throws with the available folders.

### Honor `hideLocale` in routing

`hideLocale: "default-locale"` in your i18n config now serves the default language without URL prefix, so routes match `page.url`: content pages, `src/pages`, blog routes, Open Graph images and `.md` versions all follow. Build language-aware links in plugins and layouts with `this.localizePath(lang, pathname)`.

### Root pages of i18n sites

Static i18n builds emit `index.html` (a redirect to the default language, or its index page when the prefix is hidden) and a root `404.html`. Pages with `autoI18n: false` render inside the root layout of the default language instead of a bare document.

### Locale switch with hidden prefix

Switching back to the default language no longer navigates to a prefixed URL that does not exist.

### Integrations follow the prefix policy

`localeRoutes()` and `withLang()` are available from `fumapress/internal`, so plugins outside the core can register one route per language too. That entry point is not covered by semver. The Tegami changelog routes, the Mintlify 404 redirect and the `get_page` tool of the MCP server follow the policy now, instead of assuming every language has a URL prefix.

### SEO meta for every page

Page meta tags are rendered by the router now, so custom `renderPage` functions and plugin layouts get them without calling `renderPageMeta()`. The defaults grew from title and Open Graph tags to `<meta name="description">`, `og:site_name`, `og:url`, a canonical link (with `site.baseUrl`), and `hreflang` links to translations. The new `site.trailingSlash` and `site.hreflang` options control the generated URLs and language tags.

### Fallback pages are not advertised

With i18n, pages inherited from the fallback language (they share the source page's file) get `noindex` and a canonical link to the source page, and the sitemap, RSS feed, `llms-full.txt`, and Takumi image generation skip them. They stay in the search index, so readers of that locale still find the content.

### Context helpers

`this.absoluteUrl(pathname)` builds absolute URLs from `site.baseUrl`, and `this.getPageAlternates(page)` lists the translations of a page. The sitemap fills `alternates` from it by default, and `SitemapAlternateLink` no longer takes `rel`.

### Takumi: route images, shared options, fonts and WebAssembly

- `takumiOptions` in the `getConfig()` of a route gives it an Open Graph image: `title` and `description` for the default template, or a `node` to draw it yourself. A static page gets the image prerendered next to it (`/about.webp`), a dynamic page renders it on request under `/_takumi`, and both receive the `og:image` meta tags like a content page. A function form receives the route params.
- `options` on `takumiPlugin()` applies to every image, put values resolved once there, like the fonts from `googleFonts()`. The options of `generate()` override them per page.
- `googleFonts` and `fontFromUrl` are re-exported from `fumapress/plugins/takumi`, and `fumapress/plugins/takumi.wasm` exports Takumi's WebAssembly build for `options.module`: `takumi-js` no longer needs to be installed next to `fumapress`, which used to end up with two copies.
- The options accepted by `generate()` no longer drop `quality`, `lossless` and `module`.

### Same-origin redirects no longer need `allowedHosts`

Self-hosted image optimization resolves a local `src` against the site's own URL before fetching it. When that request redirected, even to the same origin, the target was checked against `allowedHosts` and refused, so a plain `/cover.png` could fail to optimize on hosts that redirect their own assets. Redirects within one origin are now followed; leaving it still requires an entry.

### Vercel image options are applied

`remotePatterns`, `domains`, `localPatterns`, `formats`, `minimumCacheTTL`, `contentDispositionType` and `contentSecurityPolicy` of the Vercel image plugin were dropped instead of written to the build output, so remote images could not be allowed at all. They now reach `.vercel/output/config.json`.

## fumapress@1.2.0

### Deprecate `createLayoutSwitchAuto`

Write a `renderPage` function switching on `page.type` instead, plain code with the same result:

```tsx
renderPage: (props) => {
  if (props.page.type === "blog") return <BlogPage {...props} />;

  return <DocsPage {...props} />;
},
```

### Use the Markdown renderer from Fumadocs

The renderer behind `fumapress/markdown` moved into Fumadocs, so `asMarkdown`, `md`, and
`renderToMarkdown` are now re-exports of `fumadocs-core/server`. The output is unchanged.

The `fumadocs-core` peer dependency now requires `16.15.3` or above.

### Treat `data:` images as unoptimized

Vite inlines a small image as a `data:` URL at build time. `Image` sent this URL to the image
optimizer. An optimizer cannot fetch a `data:` URL, so Vercel returned `400 INVALID_IMAGE_OPTIMIZE_REQUEST`
and the image did not show. `Image` now treats a `data:` src as unoptimized and renders a plain `<img>`.

### Video & news entries in sitemaps

`SitemapUrl` declared `videos` and `news` fields that were never serialized, setting them
type-checked but the values were silently dropped. They are now written to the sitemap, with the
`video` and `news` namespaces declared on the `urlset`.

`buildSitemap(entries)` is now exported, like `buildRSS`, for serving custom sitemaps from your own
routes.

## fumapress@1.1.2

### Accept string dates in `core:get-creation-date`

Fumadocs MDX serializes frontmatter as JSON, so a `date` field reaches the adapter as a string.
The hook only accepted `Date` objects and returned `undefined` otherwise, which made blog posts fall
back to the build time. It now parses strings, like `tegami:get-date` already did.

## fumapress@1.1.1

### Bump deps

Use Waku RC 1.

### Require `"type": "module"` in package.json

Without it, Vite emits `.mjs` server bundles and static generation fails with a cryptic
`Cannot find module 'dist/server/build.js'`. The CLI now stops early and tells you to add it.

## fumapress@1.1.0

### Markdown for every route (`fumapress/markdown`)

Server components can now define their own Markdown form:

```tsx
import { asMarkdown, md } from "fumapress/markdown";

function Callout({ title, children }) {
  if (asMarkdown()) return md.linePrefix("> ")`**${title}**\n${children}`;

  return <div className="callout">...</div>;
}
```

Calling `asMarkdown()` is the opt-in: `md` renders interpolated React nodes, with
`md.linePrefix(prefix)` and `md.indent(size)` for nested blocks. Components that never call it are
kept as JSX syntax (`<Card title="...">...</Card>`), and so are client components, wrap those in a
server component to give them a Markdown form. `renderToMarkdown(node)` renders a tree yourself.

With `llmsPlugin({ routes: "all" })`, every page created with `createPage()` (`src/pages/index.tsx`,
blog pages, custom routes) whose component calls `asMarkdown()` gets a `.md` version: static pages
are pre-rendered, dynamic pages are rendered on request. Plugins can observe the pages of other
plugins with the new `prepareCreatePages()` hook, which runs before any page is created.

### Remove the `resolvePage()` plugin hook

Nothing implements it since the blog plugin moved to `renderPage()`, pages now always come from the
content source as-is.

## fumapress@1.0.0

### Automatic image optimization

The recommended preset now enables image optimization automatically, with a provider matching your
deployment adapter (auto-detected from the environment, or set via the `adapter` option):

- **Vercel**: Vercel Image Optimization.
- **Cloudflare**: Cloudflare Image Transformations.
- **Node.js**: the self-hosted Sharp endpoint, only when `sharp` is installed in your app and the
  render mode is not static.

On other targets, or when the requirements above aren't met, image optimization is skipped and the
`Image` component keeps rendering a plain `<img>`, so `sharp` stays an optional dependency.

An explicitly configured image plugin takes priority over the detected provider. Configure one to
customize options such as `allowedHosts` for remote images.

### Own CLI, Waku.js becomes an internal dependency

Fumapress now ships its own `fumapress` CLI and manages Waku.js as a regular dependency, so apps no
longer install `waku` or `react-server-dom-webpack` themselves. Fresh installs only need `fumapress`,
Fumadocs, React, and Vite.

**Migration:**

- Remove `waku` and `react-server-dom-webpack` from your dependencies.
- Add `vite` to your `devDependencies` if it isn't there yet.
- Replace `waku dev`/`waku build`/`waku start` scripts with `fumapress dev`/`fumapress build`/`fumapress start`.
- Rename `waku.config.ts` to `vite.config.ts`: it is a plain Vite config now, use `defineConfig` from
  `vite` and move the `vite` field's contents to the top level.
- Waku-specific options (`basePath`, `srcDir`, `distDir`, `privateDir`, `rscBase`, and the deployment
  adapter) moved into the `press()` plugin options in `vite.config.ts`.
- Delete `src/pages.gen.ts` if present, it is stale output of Waku's route typegen (disabled by
  Fumapress) and its `waku/router` type imports no longer resolve.

Custom server entries (`src/waku.server.tsx`) keep using Waku APIs directly — install `waku` yourself
in that case, matching the version pinned by Fumapress.

### Auto-dedupe framework packages

The `press()` Vite plugin now adds detected framework packages (Fumadocs, Fumapress plugins, and other
packages with a React peer dependency) to `resolve.dedupe`, preventing duplicated React contexts when
a package manager instantiates them more than once. The manual `resolve.dedupe: ["fumadocs-ui"]`
workaround is no longer necessary.

### Skip error when base URL is not specified

### Support robots.txt plugin

Auto-generate `robots.txt`.

### Support RSS plugin

Auto-generate RSS feed from plugin.

### Support "recommended" plugin preset

By default, the "recommended" plugin preset will be enforced, adding plugins for llms.txt, robots.txt, rss, and search.

### Redesign the core API for v1

Layouts move onto the config object (`renderPage`, `renderRoot`, `renderNotFound`, `defaultLayoutProps`), `content` replaces `loader`, and plugin types are renamed (`PressPlugin`, `AppShape`).

See the [migration guide](https://press.fumadocs.dev/docs/migrate).

### Support GitLab and Bitbucket repositories

`site.git` accepts a `provider` option (`github` by default, plus `gitlab` and `bitbucket`). The navbar icon link and page source links now point at the configured provider with its own brand icon. Self-hosted instances can set `git.url` to their instance URL.

`ctx.getFileGitHubUrl()` is renamed to `ctx.getFileUrl()`, the old name still works but is deprecated.

### Use Waku beta 8

Bump dependencies.

### Migrate built-in search to ZBSearch

Static Orama search now uses Fumadocs Core's `staticClient` backed by ZBSearch. The `@orama/orama` dependency was removed.

### Use `fumadocsMdx()` Vite plugin

Scaffolded apps and docs examples now register the Fumadocs MDX Vite plugin via `fumadocsMdx()` instead of the default import.

### Support the Glass layout

Added `fumapress/layouts/glass`, a layout wrapper for the new Glass layout from Fumadocs UI. It accepts the same options as the docs & notebook layouts, and works with built-in plugins (OpenAPI, AsyncAPI, GraphQL, llms.txt).

```tsx title="press.config.tsx"
import { createGlassLayoutPage } from "fumapress/layouts/glass";

const GlassLayout = createGlassLayoutPage<typeof config.$context>();
```

It requires Fumadocs UI v16.12.0 or above, remember to import `fumadocs-ui/css/generated/glass.css` in your CSS file.

### Report broken links as data

`linkValidationPlugin` gained a `report` option. It still fails the build by default, but can now
write `dist/fumapress-diagnostics.json` instead, so a CI check can annotate a pull request rather
than parse an error message.

```tsx
linkValidationPlugin({ report: "json" });
```

Use `"both"` to write the file and still fail the build. The file is written on every build, so an
empty `diagnostics` array means validation ran and found nothing, rather than that it never ran.

### Fix tag links on the blog tags page

The tags page hardcoded `/blog/tags/{tag}` for every tag, so a `blogPlugin` configured with a custom
`paths.tags` linked to a route that was never generated, and localized sites dropped the locale
prefix. Both cases returned 404. Links now resolve against the configured tags path and the current
locale, matching the tag links already rendered on blog posts.

## fumapress@1.0.0-beta.3 (beta)

### Report broken links as data

`linkValidationPlugin` gained a `report` option. It still fails the build by default, but can now
write `dist/fumapress-diagnostics.json` instead, so a CI check can annotate a pull request rather
than parse an error message.

```tsx
linkValidationPlugin({ report: "json" });
```

Use `"both"` to write the file and still fail the build. The file is written on every build, so an
empty `diagnostics` array means validation ran and found nothing, rather than that it never ran.

### Fix tag links on the blog tags page

The tags page hardcoded `/blog/tags/{tag}` for every tag, so a `blogPlugin` configured with a custom
`paths.tags` linked to a route that was never generated, and localized sites dropped the locale
prefix. Both cases returned 404. Links now resolve against the configured tags path and the current
locale, matching the tag links already rendered on blog posts.

## fumapress@1.0.0-beta.2 (beta)

### Support the Glass layout

Added `fumapress/layouts/glass`, a layout wrapper for the new Glass layout from Fumadocs UI. It accepts the same options as the docs & notebook layouts, and works with built-in plugins (OpenAPI, AsyncAPI, GraphQL, llms.txt).

```tsx title="press.config.tsx"
import { createGlassLayoutPage } from "fumapress/layouts/glass";

const GlassLayout = createGlassLayoutPage<typeof config.$context>();
```

It requires Fumadocs UI v16.12.0 or above, remember to import `fumadocs-ui/css/generated/glass.css` in your CSS file.

## fumapress@1.0.0-beta.1 (beta)

### Migrate built-in search to ZBSearch

Static Orama search now uses Fumadocs Core's `staticClient` backed by ZBSearch. The `@orama/orama` dependency was removed.

### Use `fumadocsMdx()` Vite plugin

Scaffolded apps and docs examples now register the Fumadocs MDX Vite plugin via `fumadocsMdx()` instead of the default import.

## fumapress@1.0.0-beta.0 (beta)

### Support robots.txt plugin

Auto-generate `robots.txt`.

### Support RSS plugin

Auto-generate RSS feed from plugin.

### Support "recommended" plugin preset

By default, the "recommended" plugin preset will be enforced, adding plugins for llms.txt, robots.txt, rss, and search.

### Redesign the core API for v1

Layouts move onto the config object (`renderPage`, `renderRoot`, `renderNotFound`, `defaultLayoutProps`), `content` replaces `loader`, and plugin types are renamed (`PressPlugin`, `AppShape`).

See the [migration guide](https://press.fumadocs.dev/docs/migrate).

### Support GitLab and Bitbucket repositories

`site.git` accepts a `provider` option (`github` by default, plus `gitlab` and `bitbucket`). The navbar icon link and page source links now point at the configured provider with its own brand icon. Self-hosted instances can set `git.url` to their instance URL.

`ctx.getFileGitHubUrl()` is renamed to `ctx.getFileUrl()`, the old name still works but is deprecated.

### Use Waku beta 8

Bump dependencies.

## fumapress@0.7.3

### Support `renderBody` option

Override renderer/props for `<DocsBody />` component.

### Fix tegami files date parsing

Tegami plugin now use a separate adapter hook for date.

## fumapress@0.7.2

### Use Takumi v2

The Takumi plugin now use Takumi v2 instead of the old v1 usage.

## fumapress@0.7.1

### Fix base URL for `<Image />`

The image component will no longer append base URL by default.

## fumapress@0.7.0

### Default to Base UI

CLI & internal packages now use Base UI over Radix UI by default.

### Auto-detect CJS deps with export maps

The Vite plugin now pre-bundles CJS dependencies that ship an `exports` field (e.g. `use-sync-external-store` pulled in by Base UI), including their deep imports. The manual `optimizeDeps.include` workaround and the direct `use-sync-external-store` dependency are no longer needed.

### Use cnfast for class merging

Class name helpers now use `cnfast` instead of `tailwind-merge` directly for compatible Tailwind class merging with faster runtime performance.

## fumapress@0.6.3

### Bump deps

Use Waku beta 6 and AI SDK 7.

### Fix notebook Markdown URL with llms.txt plugin

Notebook doesn't show Markdown URL with llms.txt plugin.

# fumapress

## 0.6.2

### Patch Changes

- ca207d9: Fix i18n: the blog index, blog tags-list, and localized 404 pages were registered under numeric locale paths (`/0`, `/1`, …) instead of locale codes, because their `staticPaths` used `Object.keys(i18nConfig.languages)` on the `languages` array (which yields its indices). Use the `languages` array directly.
- 5d7e41d: Support AsyncAPI integration

## 0.6.1

### Patch Changes

- 944bd1c: hotfix Vite RSC resolution issues in monorepo

## 0.6.0

### Minor Changes

- 16d246d: Support OpenAPI v11

## 0.5.5

### Patch Changes

- 892ff9f: Fix handling of `basePath` in plugins

## 0.5.4

### Patch Changes

- fe349d3: fix peer deps

## 0.5.3

### Patch Changes

- 719a1da: pass Hono `app` into middlewares
- ea0439d: create proxy server when proxy url is defined
- 67609a3: Support Cloudflare CDN provider
- 5f93010: use waku beta 2

## 0.5.2

### Patch Changes

- a7e1829: Support link validation
- 4a73ee5: Support sitemap plugin

## 0.5.1

### Patch Changes

- 793f82d: Support built-in content loader API with revalidation
- 6c089fd: Support config alias
- 9ea0ee6: Support Image Optimization

## 0.5.0

### Minor Changes

- 426e392: Support 16.9 Translations API & official language pack
- c8a2fbd: Introduce server contexts over passing `ctx` into components
- 60b23a7: Support file-system based router

### Patch Changes

- 0fe67b0: Support `Accept` header in `llms.txt` plugin
- be15a6f: Support creating middlewares from plugins

## 0.4.0

### Minor Changes

- 2e7bc34: Breaking: require `server` for OpenAPI plugin

### Patch Changes

- 7f4f577: Improve plugin system
- c35796d: Support `resolvePage` hook in plugins
- 3eb4adc: Support proxy server in OpenAPI plugin
- e145b15: fix `defaultProps` being ignored

## 0.3.1

### Patch Changes

- 86467b7: rename `router.extend` to `router.createPages()`
- b6e011e: fix mdx components option
- 043dd3e: Add `page` to page renderers

## 0.3.0

### Minor Changes

- 60fd1c3: rename layouts

### Patch Changes

- 145f92b: Support `defaultProps` in layouts config
- b1a00a0: Support blog layout

## 0.2.5

### Patch Changes

- 266b3f5: Support children transformer

## 0.2.4

### Patch Changes

- d19df8b: fix build

## 0.2.3

### Patch Changes

- f79e5e1: Typed i18n config
- a84430c: Support chained functions for config
- 6878adf: Reduce peer dependencies & make `vite` optional.

## 0.2.2

### Patch Changes

- cd4aaa9: Allow strict typed adapter & plugin APIs
- cd4aaa9: Allow layout `render()` option without `body` output
- cd4aaa9: Support `providerProps` option in `createRootLayout()`
- cd4aaa9: Support `getMdxComponents()` option in Fumadocs MDX adapter

## 0.2.1

### Patch Changes

- 3b3083e: Support meta config
- Updated dependencies [298ac97]
- Updated dependencies [b212481]
  - fumadocs-mdx@15.0.2

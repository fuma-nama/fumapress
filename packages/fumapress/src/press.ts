import * as core from "@fumapress/core";
import type {
  AppShape,
  Awaitable,
  ContentOptions,
  Context,
  InferAppShape,
  LangEnv,
  Plugin,
  PluginTypes,
  PresetEntry,
  Press,
  PressContent,
  PressContext,
  SiteConfig,
} from "@fumapress/core";
import type { _Internal } from "fumadocs-core/source";
import type { MiddlewareHandler } from "hono";
import type { Hono } from "hono/tiny";
import type { ReactNode } from "react";
import type { unstable_createServerEntryAdapter } from "waku/adapter-builders";
import type { WakuRouteFns } from "./router";

/** the types of a Waku site; a plugin for Waku sites requires it (`WakuPlugin`) */
export type WakuAppShape = AppShape & { runtime: "waku" };

/** the Waku-only options of `.config()` */
export interface WakuPressConfig<C extends AppShape> {
  site?: Pick<SiteConfig, "baseUrl">;
  ui?: {
    /** the document: `head` is the charset, viewport and styles, `children` the page in the root provider; returns `<html>`, `<head>` and `<body>` */
    renderRoot?: (
      this: Context<C>,
      props: LangEnv<C> & { head: ReactNode; children: ReactNode },
    ) => ReactNode;
  };
}

/** the site of `press.config` on Waku: `createPress(content).plugins(...).config({...})` */
export function createPress<
  I extends _Internal.AnyInput,
  Lang extends string | undefined = undefined,
  C extends WakuAppShape = InferAppShape<I, Lang, "waku">,
>(content: I, options?: ContentOptions<I, Lang>): PressContent<C, WakuPressConfig<C>> {
  return core.createPress(content, options);
}

/** A snapshot of the site's content outside the runtime. */
export function getLoader<C extends AppShape>(
  press: Press<C, any>,
): ReturnType<typeof core.getLoader<C>> {
  const site: SiteConfig | undefined = press["~press"].config.site;
  return core.getLoader(press, {
    base: site?.baseUrl ? new URL(site.baseUrl).pathname : (import.meta.env?.BASE_URL ?? "/"),
    baseUrl: site?.baseUrl,
  });
}

/**
 * A plugin using Waku's own APIs (`waku`): a core plugin for Waku sites, so Astro sites refuse it by its `C`. Write it as a
 * factory typed by the site: `myPlugin<C extends WakuAppShape>(): WakuPlugin<C>`.
 */
export type WakuPlugin<C extends WakuAppShape = WakuAppShape, T extends PluginTypes = {}> = Plugin<
  C,
  T
>;

declare module "@fumapress/core" {
  interface RuntimeHooks<in C extends AppShape> {
    waku?: WakuHooks<C>;
  }
}

/** Waku's APIs for plugins, hooks that collect or chain in layer order */
export interface WakuHooks<C extends AppShape> {
  /**
   * collect: Waku pages, layouts, slices and handler interceptors of the plugin, with Fumapress' `lang` on pages and
   * layouts. Called once, it covers every language itself, like `routes`. Layouts only in route groups
   * (`/(name)`): the site owns its pages, a plugin layout never wraps them. Not the root (`ui.renderRoot` is the site's), and
   * no `createApi` (API routes are `createApi` of core `routes()`, on both runtimes). A path taken twice by pages or by layouts, or a
   * slice id taken twice, is an error; a custom page or layout wins.
   */
  createPages?: (
    this: Context<C>,
    fns: Omit<WakuRouteFns<Press<C>>, "createRoot" | "createApi">,
  ) => Awaitable<void>;
  /**
   * chain: a Hono middleware of the server (Waku's `middlewareFns`), for the Hono context (`c.env`, `c.executionCtx`);
   * anything else is core `middleware`, on both runtimes. They nest in layer order, inside the site's `middleware` chain,
   * which runs first. Static files the adapter serves (Node's `serveStatic`, the platform's assets) never reach it.
   */
  honoMiddleware?: (this: Context<C>, env: { app: Hono }) => MiddlewareHandler;
  /**
   * chain: the adapter's build output, a build enhancer with its `buildOptions`; returns a new entry, or `entry` unchanged.
   * The first plugin is the outermost wrapper; Fumapress' own entry is the innermost. Requests are `middleware`: Cloudflare
   * serves `defaultExport`, which calls the adapter's own `fetch`, so a wrapped `fetch` misses them. Waku marks the entry
   * type unstable.
   */
  unstable_serverEntry?: (this: Context<C>, entry: WakuServerEntry) => WakuServerEntry;
}

export type ServerEntryAdapter<Options> = ReturnType<
  typeof unstable_createServerEntryAdapter<Options>
>;
export type AdapterServerEntry = ReturnType<ServerEntryAdapter<unknown>>;
type ReadonlyValue<V> = unknown extends V ? V : V extends Function ? V : Readonly<V>;
/** the server entry of Waku's adapters (Waku exports no name for it), read-only: a wrapper returns its own lists */
export type WakuServerEntry = {
  readonly [K in keyof AdapterServerEntry]: ReadonlyValue<AdapterServerEntry[K]>;
};

/** the context of the site the server runs, set by its router */
let current: Context | undefined;

export function setPressContext(ctx: Context) {
  current = ctx;
}

/** the context of the site, for custom pages and routes: `getPressContext<typeof app>()` */
export function getPressContext<A extends Press<any, any> = Press>(): PressContext<A> {
  if (!current)
    throw new Error("[Fumapress] `getPressContext()` is read before the router is created.");
  return current as PressContext<A>;
}

/** the options of the default plugins on Waku */
export interface RecommendedPresetOptions<
  C extends AppShape = WakuAppShape,
> extends core.RecommendedPresetOptions<C> {
  /** `false` leaves out the image optimizer behind `fumapress/image`, one per site */
  image?: false;
}

/** the core preset, plus the image optimizer of the platform (Vercel, Cloudflare, else self-hosted with `sharp`) */
export function recommendedPreset<C extends WakuAppShape = WakuAppShape>(
  options: RecommendedPresetOptions<NoInfer<C>> = {},
): PresetEntry<Plugin<C, any>>[] {
  const out = core.recommendedPreset<C>(options);
  if (options.image === false) return out;
  // the platform of the deployment adapter, baked in at build time
  const platform: string | undefined = import.meta.env.FUMAPRESS_PLATFORM;
  if (platform === "vercel")
    out.push(async () => (await import("./plugins/image/vercel")).vercelImage<C>());
  else if (platform === "cloudflare")
    out.push(async () => (await import("./plugins/image/cloudflare")).cloudflareImage<C>());
  else if (platform === "node" && hasSharp())
    out.push(async () => (await import("./plugins/image/self-hosted")).selfHostedImage<C>());
  return out;
}

function hasSharp(): boolean {
  try {
    import.meta.resolve("sharp");
    return true;
  } catch {
    return false;
  }
}

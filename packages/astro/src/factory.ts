import type { Press } from "@fumapress/core";
import { loadContent } from "@fumapress/core/runtime";
import type { LoaderOutput } from "fumadocs-core/source";

/**
 * The content of the site, for `source` in `factory.config.ts`. Each call loads all of it again: pages and plugins read
 * `getLoader()` of the context instead.
 */
export function pressSource(press: Press<any, any>): () => Promise<LoaderOutput> {
  return () => {
    const site = import.meta.env?.SITE;
    const base = import.meta.env?.BASE_URL ?? "/";
    return loadContent(press, {
      base,
      baseUrl: site && site.replace(/\/$/, "") + base.replace(/\/$/, ""),
    });
  };
}

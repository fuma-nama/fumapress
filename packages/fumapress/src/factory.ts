import type { Press, SiteConfig } from "@fumapress/core";
import { loadContent } from "@fumapress/core/runtime";
import type { LoaderOutput } from "fumadocs-core/source";

/**
 * The content of the site, for `source` in `factory.config.ts`. Each call loads all of it again: pages and plugins read
 * `getLoader()` of the context instead.
 */
export function pressSource(press: Press<any, any>): () => Promise<LoaderOutput> {
  const { baseUrl }: SiteConfig = press["~press"].config.site ?? {};
  return () =>
    loadContent(press, {
      base: baseUrl ? new URL(baseUrl).pathname : (import.meta.env?.BASE_URL ?? "/"),
      baseUrl,
    });
}

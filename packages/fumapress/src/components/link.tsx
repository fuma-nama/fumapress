"use client";
import { useRouter } from "@/client";
import type { PressBuildOutput } from "@fumapress/core";
import type { ComponentProps } from "react";
import { Link as BaseLink } from "waku/router/client";
import type { Unstable_PrefetchOptions } from "waku/router/client-core";

declare global {
  /** server always share the same `global` during build, we can use it to collect pre-rendered links */
  var LINK_SSG_CONTEXT: Pick<PressBuildOutput, "links"> | undefined;
}

export interface LinkProps extends ComponentProps<"a"> {
  /**
   * indicates if the link should scroll or not on navigation
   * - `true`: always scroll
   * - `false`: never scroll
   * - `undefined`: scroll on path/hash change (not on query-only change)
   */
  scroll?: boolean;
  unstable_instant?: boolean;
  unstable_prefetchOnEnter?: boolean | Unstable_PrefetchOptions;
  unstable_prefetchOnView?: boolean | Unstable_PrefetchOptions;
}

export function Link({
  href = "#",
  children,
  unstable_prefetchOnEnter,
  unstable_prefetchOnView,
  ...props
}: LinkProps) {
  if (typeof global !== "undefined" && global.LINK_SSG_CONTEXT) {
    // links of the site are under its base path in the build
    const base = /^\/(?!\/)/.test(href) ? import.meta.env.BASE_URL.replace(/\/$/, "") : "";
    global.LINK_SSG_CONTEXT.links.push({ href: base + href, fromPathname: useRouter().path });
  }

  return (
    <BaseLink
      to={href}
      unstable_prefetchOnView={
        unstable_prefetchOnView === true ? {} : unstable_prefetchOnView || undefined
      }
      unstable_prefetchOnEnter={
        unstable_prefetchOnEnter === true ? {} : unstable_prefetchOnEnter || undefined
      }
      {...props}
    >
      {children}
    </BaseLink>
  );
}

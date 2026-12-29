import type { ReactNode } from "react";
import type { BaseLayoutProps } from "fumadocs-ui/layouts/shared";
import type { SharedLayoutProps } from "@fumapress/core";
import { mergeOptions } from "@fumapress/core/runtime";
import { Home } from "@fumapress/core/ui/home";
import { getPressContext } from "@/press";

export interface HomeLayoutProps extends BaseLayoutProps {
  /** the language of the page, Fumapress passes it to your pages and layouts */
  lang?: string;
  children?: ReactNode;
}

/**
 * The Home Layout of Fumadocs UI for custom pages, with the navbar and links of the site. Other props go over those of
 * `ui.layoutProps`, and `links` before them.
 */
export async function HomeLayout({ lang, children, ...own }: HomeLayoutProps) {
  const site = await getPressContext().getLayoutProps({ lang });
  return <Home layoutProps={mergeOptions<SharedLayoutProps>([own, site])}>{children}</Home>;
}

import { initSimpleSearch } from "fumadocs-core/search/server";
import type { AppShape, Awaitable, Context } from "@fumapress/core";

export interface PageDocument {
  url: string;
  title: string;
  description: string;
  content: string;
  locale: string;
}

export interface SearchOptions<C extends AppShape = AppShape> {
  pageToIndex?: (this: Context<C>, page: C["page"]) => Awaitable<PageDocument | null>;
}

export function createSearch<C extends AppShape>(options: SearchOptions<C>, ctx: Context<C>) {
  const { getLoader } = ctx;
  const {
    pageToIndex = async function (page): Promise<PageDocument | null> {
      const txt = await this.getPageText(page);
      if (txt === undefined) return null;

      return {
        title: page.data.title ?? "",
        description: page.data.description ?? "",
        url: page.url,
        content: txt,
        locale: page.locale ?? "",
      };
    },
  } = options;
  const toIndex = (page: C["page"]) => pageToIndex.call(ctx, page);

  type ContextLoaderOutput = Awaited<ReturnType<Context<C>["getLoader"]>>;
  const searchServers = new WeakMap<ContextLoaderOutput, ReturnType<typeof createSearchServer>>();

  async function createSearchServer(source: ContextLoaderOutput) {
    const docs = new Map<string, PageDocument>();
    for (const doc of await Promise.all(source.getPages().map(toIndex))) {
      if (doc) docs.set(doc.url, doc);
    }

    return {
      docs,
      server: initSimpleSearch({ indexes: Array.from(docs.values()), localeFilter: true }),
    };
  }

  async function getSearchServer() {
    const source = await getLoader();
    let search = searchServers.get(source);
    if (!search) {
      search = createSearchServer(source);
      searchServers.set(source, search);
    }
    return search;
  }

  async function execute(query: string, limit: number, locale?: string | null) {
    const { docs, server } = await getSearchServer();
    const out: { id: string; doc: PageDocument }[] = [];
    for (const { url } of await server.search(query, { limit, locale })) {
      const doc = docs.get(url);
      if (doc) out.push({ id: url, doc });
    }
    return out;
  }

  /** the text of an indexed page */
  async function read(url: string) {
    const { docs } = await getSearchServer();
    return docs.get(url)?.content;
  }

  return { execute, read, pageToIndex: toIndex };
}

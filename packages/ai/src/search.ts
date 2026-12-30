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

/** a page for a chat that searches on its own */
export interface ChatPage extends Pick<PageDocument, "url" | "title" | "description"> {
  locale?: string;
  /** its Markdown */
  getText: () => string;
}

/** the pages of the site, as the same object until they change */
export type ChatSource = () => Promise<{ getPages: () => Promise<ChatPage[]> }>;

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
  const sources = new WeakMap<ContextLoaderOutput, Awaited<ReturnType<ChatSource>>>();

  const getDocuments = (source: ContextLoaderOutput) => Promise.all(source.getPages().map(toIndex));

  async function createSearchServer(source: ContextLoaderOutput) {
    const docs = new Map<string, PageDocument>();
    for (const doc of await getDocuments(source)) {
      if (doc) docs.set(doc.url, doc);
    }

    return {
      docs,
      server: initSimpleSearch({ indexes: Array.from(docs.values()), localeFilter: true }),
    };
  }

  async function execute(query: string, limit: number, locale?: string | null) {
    const source = await getLoader();
    let search = searchServers.get(source);
    if (!search) {
      search = createSearchServer(source);
      searchServers.set(source, search);
    }

    const { docs, server } = await search;
    const out: { id: string; doc: PageDocument }[] = [];
    for (const { url } of await server.search(query, { limit, locale })) {
      const doc = docs.get(url);
      if (doc) out.push({ id: url, doc });
    }
    return out;
  }

  const chatSource: ChatSource = async () => {
    const source = await getLoader();
    let pages = sources.get(source);
    if (!pages) {
      pages = {
        async getPages() {
          const out: ChatPage[] = [];
          for (const doc of await getDocuments(source)) {
            if (!doc) continue;
            const { content, locale, ...page } = doc;
            out.push({ ...page, locale: locale || undefined, getText: () => content });
          }
          return out;
        },
      };
      sources.set(source, pages);
    }
    return pages;
  };

  return { execute, source: chatSource, pageToIndex: toIndex };
}

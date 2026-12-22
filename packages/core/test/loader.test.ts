import { expect, it, vi } from "vitest";
import { createPress } from "@/index";
import { loadContent } from "@/runtime";
import { i18n, page, testPress } from "./harness";

it("loads every language without a runtime preset", async () => {
  const app = createPress({ files: [page("index.mdx"), page("index.cn.mdx")] }, { i18n });
  expect((await loadContent(app, { base: "/" })).getPages().map((page) => page.url)).toEqual([
    "/en",
    "/cn",
  ]);
});

it("keeps the site's base and plugin order until dynamic content is loaded", async () => {
  const events: string[] = [];
  const plugin = (name: string) => ({ transformStorage: () => void events.push(name) });
  const app = testPress({
    content: {
      docs: {
        async files() {
          events.push("files");
          return [page("intro.mdx")];
        },
      },
    },
    loaderPlugins: [plugin("site")],
    plugins: [
      {
        init() {
          this.signal.addEventListener("abort", () => events.push("abort"));
        },
        configureLoader() {
          expect(this.absoluteUrl("/intro")).toBe("https://example.com/guide/intro");
          return { url: (slugs) => this.withBase(slugs.join("/")), plugins: [plugin("listed")] };
        },
        configure() {
          events.push("configure");
        },
      },
    ],
    preset: [() => ({ configureLoader: () => ({ plugins: [plugin("preset")] }) })],
  });

  const loader = await loadContent(app, { base: "/guide/", baseUrl: "https://example.com/guide/" });
  expect(loader.getPages()[0]?.url).toBe("/guide/intro");
  expect(events).toEqual(["configure", "files", "site", "listed", "preset", "abort"]);
});

it.each(["configure", "files"])("disposes plugin resources when %s fails", async (failure) => {
  const dispose = vi.fn();
  const app = testPress({
    content: {
      files: async () => {
        throw new Error("files");
      },
    },
    plugins: [
      {
        configure() {
          this.signal.addEventListener("abort", dispose);
          if (failure === "configure") throw new Error("configure");
        },
      },
    ],
  });
  await expect(loadContent(app, { base: "/" })).rejects.toThrow(failure);
  expect(dispose).toHaveBeenCalledOnce();
});

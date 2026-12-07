import { describe, expect, it, vi } from "vitest";
import {
  createPress,
  type ApiRoute,
  type AppShape,
  type Context,
  type Plugin,
} from "@fumapress/core";
import { createPressContext } from "@fumapress/core/runtime";
import { feedbackPlugin } from "../src/index";
import { emailFeedbackPlugin } from "../src/email";
import { githubFeedbackPlugin } from "../src/github";
import { Feedback, FeedbackText } from "../src/components/feedback/client";

vi.mock("universal-github-app-jwt", () => ({
  default: async ({ id }: { id: string }) => ({ token: `jwt-${id}` }),
}));

const repository = { id: "repo", discussionCategories: { nodes: [{ id: "cat", name: "Docs" }] } };
const discussion = { id: "thread", title: "Feedback for /docs", url: "https://github.com/thread" };

const action = async () => ({});
/** a function exported from a `'use client'` module, as the runtime reports it */
const clientAction = async () => ({});
const ctx = {
  withBase: (path: string) => `/docs${path}`,
  isClientReference: (value: unknown) => value === clientAction,
} as unknown as Context;

async function apiRoutes(plugin: ReturnType<typeof feedbackPlugin>) {
  const routes: ApiRoute[] = [];
  await plugin.routes!.call(ctx, { createApi: (route) => routes.push(route), createView() {} });
  return routes;
}

/** the API routes of a real static site */
async function staticRoutes(plugin: Plugin<AppShape, any>) {
  const site = await createPressContext(
    createPress({ files: [] }).plugins(plugin).config({ preset: [] }),
    {
      base: "/",
      defaults: [],
      signal: new AbortController().signal,
      isClientReference: ctx.isClientReference,
    },
  );
  site.setRuntimeRoutes([]);
  return site.getApiRoutes();
}

describe("feedbackPlugin", () => {
  it("serves server actions as API routes", async () => {
    const plugin = feedbackPlugin({ onPageFeedbackAction: action, onTextFeedbackAction: action });
    expect(await apiRoutes(plugin)).toEqual([
      { path: "/api/feedback/page", POST: expect.any(Function) },
      { path: "/api/feedback/text", POST: expect.any(Function) },
    ]);
  });

  it("runs client actions in the browser", async () => {
    const plugin = feedbackPlugin({ onPageFeedbackAction: clientAction });
    expect(await staticRoutes(plugin)).toEqual([]);
    expect(await plugin.slots!.call(ctx, { lang: undefined, page: {} as never })).toEqual([
      {
        name: "feedback:page",
        region: "footer",
        component: Feedback,
        props: { action: clientAction },
      },
    ]);
  });

  it("adds the page feedback after the content and the text feedback around it", async () => {
    const plugin = feedbackPlugin({ onPageFeedbackAction: action, onTextFeedbackAction: action });
    expect(await plugin.slots!.call(ctx, { lang: undefined })).toBeUndefined();
    expect(await plugin.slots!.call(ctx, { lang: undefined, page: {} as never })).toEqual([
      {
        name: "feedback:text",
        region: "body-wrapper",
        component: FeedbackText,
        props: { action: "/docs/api/feedback/text" },
      },
      {
        name: "feedback:page",
        region: "footer",
        component: Feedback,
        props: { action: "/docs/api/feedback/page" },
      },
    ]);
  });

  it.each([
    ["a missing field", { url: "http://localhost/docs", opinion: "good" }],
    ["a bad URL", { url: "/docs", opinion: "good", message: "" }],
  ])("answers 400 to %s", async (_, body) => {
    const [route] = await apiRoutes(feedbackPlugin({ onPageFeedbackAction: action }));
    const request = new Request("http://localhost/api/feedback/page", {
      method: "POST",
      body: JSON.stringify(body),
    });
    expect((await route!.POST!(request, { params: {} })).status).toBe(400);
  });

  it("answers with the response an action throws, like the error of Resend", async () => {
    const fetch = vi
      .spyOn(globalThis, "fetch")
      .mockResolvedValue(new Response("The domain is not verified", { status: 403 }));
    const plugin = emailFeedbackPlugin({
      apiKey: "key",
      from: "a@example.com",
      to: "b@example.com",
    });
    const [route] = await apiRoutes(plugin);
    const response = await route!.POST!(
      new Request("http://localhost/api/feedback/page", {
        method: "POST",
        body: JSON.stringify({ url: "http://localhost/docs", opinion: "good", message: "" }),
      }),
      { params: {} },
    );

    expect(response.status).toBe(403);
    await expect(response.text()).resolves.toBe("The domain is not verified");
    fetch.mockRestore();
  });

  it("finds the discussion of a page in the storage repository", async () => {
    const fetch = vi.spyOn(globalThis, "fetch").mockImplementation(async (input, init) => {
      const { pathname } = new URL(input as string);
      if (pathname === "/repos/acme/docs/installation") return Response.json({ id: 1 });
      if (pathname === "/app/installations/1/access_tokens")
        return Response.json({ token: "installation", expires_at: "2100-01-01T00:00:00Z" });

      const { query } = JSON.parse(init!.body as string) as { query: string };
      if (query.includes("repository(")) return Response.json({ data: { repository } });
      if (query.includes("search("))
        return Response.json({ data: { search: { nodes: [discussion] } } });
      return Response.json({
        data: { addDiscussionComment: { comment: { url: "https://github.com/comment" } } },
      });
    });
    const [route] = await apiRoutes(
      githubFeedbackPlugin({
        appId: "1",
        privateKey: "key",
        storage: { owner: "acme", repo: "docs", category: "Docs" },
      }),
    );

    const response = await route!.POST!(
      new Request("http://localhost/api/feedback/page", {
        method: "POST",
        body: JSON.stringify({ url: "http://localhost/docs", opinion: "good", message: "" }),
      }),
      { params: {} },
    );

    const calls = fetch.mock.calls.map(([url, init]) => [
      url,
      new Headers(init?.headers).get("authorization"),
    ]);
    expect(calls).toEqual([
      ["https://api.github.com/repos/acme/docs/installation", "Bearer jwt-1"],
      ["https://api.github.com/app/installations/1/access_tokens", "Bearer jwt-1"],
      ["https://api.github.com/graphql", "Bearer installation"],
      ["https://api.github.com/graphql", "Bearer installation"],
      ["https://api.github.com/graphql", "Bearer installation"],
    ]);
    expect(JSON.parse(fetch.mock.calls[3]![1]!.body as string).query).toContain(
      String.raw`\"Feedback for /docs\" in:title repo:acme/docs author:@me`,
    );
    expect(await response.json()).toEqual({ githubUrl: "https://github.com/comment" });
    fetch.mockRestore();
  });
});

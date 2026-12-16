import { expect, it, onTestFinished, vi } from "vitest";
import { renderToString } from "react-dom/server";
import { Link } from "@/components/link";

vi.mock("waku/router/client", () => ({
  Link: ({ to }: { to: string }) => <a href={to} />,
  useRouter: () => ({ path: "/docs" }),
}));

it("records the links of the site under its base path during the build", () => {
  vi.stubEnv("BASE_URL", "/base/");
  global.LINK_SSG_CONTEXT = { links: [] };
  onTestFinished(() => {
    vi.unstubAllEnvs();
    global.LINK_SSG_CONTEXT = undefined;
  });

  for (const href of ["/docs?tab=a#b", "/", "#a", "//cdn.example.com", "https://example.com"])
    renderToString(<Link href={href} />);
  expect(global.LINK_SSG_CONTEXT.links.map((link) => link.href)).toEqual([
    "/base/docs?tab=a#b",
    "/base/",
    "#a",
    "//cdn.example.com",
    "https://example.com",
  ]);
});

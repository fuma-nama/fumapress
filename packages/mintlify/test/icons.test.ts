import { describe, expect, it } from "vitest";
import { lucideBodyOf } from "@/icons";

describe("lucideBodyOf", () => {
  it("resolves lucide icon names", () => {
    expect(lucideBodyOf("book")).toContain("<path");
  });

  it("resolves lucide aliases", () => {
    expect(lucideBodyOf("home")).toBe(lucideBodyOf("house"));
  });

  it("translates common Font Awesome names", () => {
    expect(lucideBodyOf("magnifying-glass")).toBe(lucideBodyOf("search"));
  });

  it("returns undefined for unknown names", () => {
    expect(lucideBodyOf("this-icon-does-not-exist")).toBeUndefined();
  });
});

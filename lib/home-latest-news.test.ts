import { describe, expect, it } from "vitest";
import { assemblePublishedArticles } from "./media-fixes";
import { newestMediaItems } from "./home-latest-news";

describe("homepage latest news", () => {
  it("takes the newest featured media items, including the late-December and January guestings", () => {
    const items = newestMediaItems(assemblePublishedArticles([]), 6);
    expect(items).toHaveLength(6);
    expect(items.every((item) => item.href.startsWith("http") || item.href === "/media")).toBe(true);
    expect(items.some((item) => item.href === "https://www.youtube.com/watch?v=w51XDp7egeQ")).toBe(true);
    expect(items.some((item) => item.title.includes("Rekta with Jessica David"))).toBe(true);
    expect(items.some((item) => /Practice patience/i.test(item.title) || /Manila Times/i.test(item.outlet))).toBe(true);
    expect(items.some((item) => item.outlet.startsWith("ONE News"))).toBe(true);
    expect(items.some((item) => /ABS-CBN/i.test(item.outlet))).toBe(true);
    expect(items[0]?.dateLabel).toBe("2 Jan 2027");
  });
});

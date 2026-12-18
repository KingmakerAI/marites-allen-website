import { describe, expect, it } from "vitest";
import { GIFTED_DISCLOSURE, INSTAGRAM_POSTS, INSTAGRAM_PRESS, INSTAGRAM_TESTIMONIALS } from "./instagram-voices";

const PERMALINK = /^https:\/\/www\.instagram\.com\/p\/[A-Za-z0-9_-]+\/$/;

describe("instagram voices", () => {
  it("stages 14 testimonials and 8 press clips", () => {
    expect(INSTAGRAM_TESTIMONIALS).toHaveLength(14);
    expect(INSTAGRAM_PRESS).toHaveLength(8);
    expect(INSTAGRAM_POSTS).toHaveLength(22);
  });

  it("keeps every caption verbatim and every permalink exact", () => {
    const ids = INSTAGRAM_POSTS.map((post) => post.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const post of INSTAGRAM_POSTS) {
      expect(post.brands.length).toBeGreaterThan(0);
      expect(post.brands.every((brand) => brand === "Marites Allen" || brand === "FRIGGA")).toBe(true);
      expect(post.permalinks.length).toBeGreaterThan(0);
      for (const href of post.permalinks) expect(href).toMatch(PERMALINK);
      if (post.quote) expect(post.quote.includes("not a rewrite")).toBe(false);
    }
    expect(INSTAGRAM_TESTIMONIALS.every((post) => post.quote && post.quote.length > 0)).toBe(true);
  });

  it("marks only the Infinity Ring post as gifted", () => {
    const gifted = INSTAGRAM_POSTS.filter((post) => post.gifted);
    expect(GIFTED_DISCLOSURE).toBe("Gifted / PR");
    expect(gifted.map((post) => post.id)).toEqual(["DfRKXV9ANuf"]);
    expect(gifted[0]?.brands).toEqual(["FRIGGA"]);
    expect(gifted[0]?.quote).toContain("by Marites Allen by Marites Allen");
    expect(gifted[0]?.permalinks).toEqual(["https://www.instagram.com/p/DfRKXV9ANuf/"]);
  });

  it("labels the captionless BNC interviews and keeps both raincheck clips", () => {
    const bnc = INSTAGRAM_PRESS.find((post) => post.handle === "bnc.ph");
    expect(bnc?.quote).toBeNull();
    expect(bnc?.factualLabel).toBe("BNC Media Interviews");
    expect(bnc?.brands).toEqual(["Marites Allen"]);
    expect(bnc?.permalinks).toEqual([
      "https://www.instagram.com/p/DGvFqF5APcz/",
      "https://www.instagram.com/p/DGuSJNvhKi9/",
      "https://www.instagram.com/p/DFY65qABb6C/"
    ]);
    expect(INSTAGRAM_PRESS.filter((post) => post.handle === "raincheckblog")).toHaveLength(2);
  });
});

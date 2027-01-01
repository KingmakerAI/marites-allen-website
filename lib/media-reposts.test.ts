import { describe, expect, it } from "vitest";
import { assemblePublishedArticles } from "./media-fixes";
import { missingZnews2027Articles } from "./cms/znews-2027";
import { heldSocialRows } from "./held-social";
import {
  originalsMissingFrom,
  repostsForOriginal,
  vietnamRepostLanguages,
  vietnamRepostSummary,
  vietnamReposts,
  repostShots
} from "./media-reposts";
import { existsSync } from "node:fs";
import { join } from "node:path";

describe("vietnam.vn reposts and social posts", () => {
  it("matches every held repost to an original already on the media list", () => {
    const listed = assemblePublishedArticles(missingZnews2027Articles([]));
    const summary = vietnamRepostSummary();
    expect(vietnamReposts()).toHaveLength(150);
    expect(summary.repostCount).toBe(150);
    expect(summary.originalCount).toBe(10);
    expect(summary.languageCount).toBe(16);
    expect(vietnamRepostLanguages()).toEqual([
      "Arabic",
      "Dutch",
      "English",
      "French",
      "German",
      "Hindi",
      "Indonesian",
      "Italian",
      "Japanese",
      "Korean",
      "Malay",
      "Portuguese",
      "Russian",
      "Spanish",
      "Thai",
      "Vietnamese"
    ]);
    expect(listed.some((item) => /vietnam\.vn/i.test(item.externalUrl))).toBe(false);
    expect(originalsMissingFrom(listed.map((item) => item.externalUrl))).toEqual([]);

    const counts = new Map<string, number>();
    for (const repost of vietnamReposts()) {
      counts.set(repost.originalUrl, (counts.get(repost.originalUrl) || 0) + 1);
    }
    expect([...counts.values()].sort((a, b) => b - a)).toEqual([32, 16, 16, 16, 16, 16, 16, 16, 4, 2]);
    expect(repostsForOriginal("https://znews.vn/4-con-giap-pham-thai-tue-nam-2027-post1700718.html")).toHaveLength(32);
    const shots = repostShots();
    expect(Object.keys(shots)).toHaveLength(150);
    for (const repost of vietnamReposts()) {
      const shot = shots[repost.url];
      expect(shot?.thumb).toMatch(/^\/images\/press\/reposts\/thumb\/.+\.webp$/);
      expect(shot?.full).toMatch(/^\/images\/press\/reposts\/full\/.+\.webp$/);
      expect(existsSync(join(process.cwd(), "public", shot!.thumb.replace(/^\//, "")))).toBe(true);
      expect(existsSync(join(process.cwd(), "public", shot!.full.replace(/^\//, "")))).toBe(true);
    }
  });

  it("adds the held social posts without putting vietnam.vn on the article list", () => {
    const listed = assemblePublishedArticles([]);
    const social = listed.filter((item) => item.categoryId === "cat-social");
    expect(heldSocialRows()).toHaveLength(34);
    expect(social).toHaveLength(34);
    expect(social.every((item) => item.year === 2027)).toBe(true);
    expect(listed.some((item) => item.externalUrl.includes("x.com/ABSCBNNews/status/2138663334308462676"))).toBe(true);
    expect(social.some((item) => item.externalUrl.includes("x.com/ABSCBNNews/status/2138663334308462676"))).toBe(false);
    const blackFrames = social.filter((item) =>
      ["held-social-050", "held-social-051", "held-social-052"].includes(item.id)
    );
    expect(blackFrames).toHaveLength(3);
    expect(blackFrames.every((item) => item.imageUrl === "/images/zip/marites-1.webp")).toBe(true);
  });
});

import { describe, expect, it } from "vitest";
import { assemblePublishedArticles } from "./media-fixes";
import { publicationSortValue } from "./media-latest";
import { missingMediaRows, usableMediaImage } from "./missing-media";

describe("missing genuine media articles", () => {
  it("adds the genuine articles and leaves vietnam.vn and the other PR items out", () => {
    const listed = assemblePublishedArticles([]);
    const added = missingMediaRows();
    expect(added).toHaveLength(22);
    expect(added.filter((item) => item.year === 2027)).toHaveLength(21);
    expect(added.filter((item) => item.year === 2022)).toHaveLength(1);

    for (const row of added) {
      expect(listed.some((item) => item.externalUrl === row.url)).toBe(true);
    }

    const year2027 = listed
      .filter((item) => item.year === 2027)
      .sort((a, b) => {
        const left = publicationSortValue({ year: a.year, m: a.month, day: Number((a.displayDate || "").split(" ")[0] || 0), month: a.displayDate });
        const right = publicationSortValue({ year: b.year, m: b.month, day: Number((b.displayDate || "").split(" ")[0] || 0), month: b.displayDate });
        return right - left;
      });
    expect(year2027[0]?.outlet).toBe("DZRJ 810 AM / Radyo Bandido TV");
    expect(year2027[0]?.displayDate).toBe("2 Jan 2027");
    expect(year2027[0]?.categoryId).toBe("cat-tv");
    expect(year2027[0]?.excerpt).toBe(
      "Marites Allen live on Rekta with Jessica David, talking about the Year of the Fire Sheep 2027."
    );
    expect(year2027[0]?.imageUrl).toBe("/images/press/dzrj-rekta-jessica-david-2027.jpg");
    expect(year2027[1]?.outlet).toBe("The Manila Times (Philippines)");
    expect(year2027[1]?.displayDate).toBe("1 Jan 2027");
    expect(year2027.some((item) => item.outlet === "ABS-CBN News (Philippines)" && item.displayDate === "31 Dec 2026")).toBe(true);
    const oneNews = listed.find((item) => item.externalUrl === "https://www.youtube.com/watch?v=w51XDp7egeQ");
    expect(oneNews?.outlet).toBe("ONE News");
    expect(oneNews?.author).toBe("Pauline Verzosa");
    expect(oneNews?.displayDate).toBe("31 Dec 2026");
    expect(oneNews?.year).toBe(2027);
    expect(oneNews?.categoryId).toBe("cat-tv");
    expect(oneNews?.imageUrl).toBe("/images/press/onenews-big-story-2027.jpg");
    expect(listed.some((item) => item.externalUrl.includes("pontianakpost.jawapos.com"))).toBe(true);
    expect(listed.some((item) => item.externalUrl.includes("soha.vn/bac-thay-phong-thuy-du-bao-3-con-giap-may-man-nhat-nam-2027"))).toBe(true);
    expect(listed.some((item) => item.externalUrl.includes("industry.co.id/read/161458/"))).toBe(true);
    expect(listed.filter((item) => item.externalUrl.includes("loi-khuyen-cho-12-con-giap-dau-nam-2027"))).toHaveLength(2);
    expect(listed.find((item) => item.externalUrl.includes("industry.co.id/read/161458/"))?.imageUrl).toBe(
      "/images/press/industry-2027-fire-goat-investor.jpg"
    );

    const lion = listed.find((item) => item.externalUrl.includes("lionheartv.net/2022/11/marites-allen-on-using-chinese-astrology"));
    expect(lion?.year).toBe(2022);
    expect(lion?.displayDate).toBe("29 Nov 2022");

    const iwant = listed.find((item) => item.externalUrl.includes("iwanttfc.com/player/c22bf12a"));
    expect(iwant?.ctaLabel).toBe("Watch");
    expect(iwant?.imageUrl).toContain("fbcdn.net");

    expect(listed.some((item) => item.externalUrl.includes("manilatimes.net/2027/01/01"))).toBe(true);
    expect(listed.some((item) => item.externalUrl.includes("x.com/ABSCBNNews/status/2138663334308462676"))).toBe(true);
    expect(listed.some((item) => /vietnam\.vn/i.test(item.externalUrl))).toBe(false);
    expect(listed.some((item) => /facebook\.com|instagram\.com|x\.com|twitter\.com/i.test(item.externalUrl) && item.id.startsWith("missing-media-"))).toBe(false);
    expect(listed.some((item) => item.externalUrl.includes("asialogue.com"))).toBe(false);
    expect(listed.some((item) => item.externalUrl.includes("msn.com"))).toBe(false);
    expect(listed.filter((item) => item.outlet === "Daily Tribune" && item.year === 2027).map((item) => item.title).sort()).toEqual([
      "Fire Sheep year favors steady growth, says Marites Allen",
      "Fire and accountability",
      "Sara's high-stakes gamble",
      "Slowing down in 2027"
    ]);
  });

  it("drops localhost and the broken Pikiran Rakyat image", () => {
    expect(usableMediaImage("http://localhost:3000/cover.jpg")).toBe("");
    expect(usableMediaImage("https://assets.pikiran-rakyat.com/crop/0x0:0x0/1200x675/photo/2026/12/07/2941850016.jpg")).toBe("");
    expect(usableMediaImage("https://www.lionheartv.net/wp-content/uploads/2022/11/Marites-Allen.jpg")).toContain("lionheartv.net");
  });
});

import { describe, expect, it } from "vitest";
import type { Article } from "./cms/types";
import { extraMediaArticles, forecastYear, forecastYears, pressConferences } from "./forecast-archive";
import { pickLatestStory } from "./media-latest";

describe("forecast years", () => {
  it("lists every year from 2027 down to 2004 with no gaps", () => {
    const years = forecastYears().map((row) => row.year);
    expect(years[0]).toBe(2027);
    expect(years[years.length - 1]).toBe(2004);
    for (let index = 0; index < years.length - 1; index += 1) {
      expect(years[index] - years[index + 1]).toBe(1);
    }
  });

  it("keeps 2004 as a Wood Monkey placeholder", () => {
    const year = forecastYear(2004);
    expect(year?.animal).toBe("Wood Monkey");
    expect(year?.summary).toBe("The information will be up soon.");
    expect(year?.features[0]?.status).toBe("placeholder");
    expect(year?.events[0]?.status).toBe("placeholder");
    expect(year?.features.some((item) => /facebook/i.test(item.title))).toBe(false);
    expect(year?.events.some((item) => /boutique/i.test(item.title))).toBe(false);
  });

  it("puts the November 2004 boutique on the 2005 forecast year", () => {
    const year = forecastYear(2005);
    const boutique = year?.events.find((item) => item.title.startsWith("World of Feng Shui Philippines first boutique"));
    expect(boutique?.date).toBe("2004-11");
    expect(boutique?.status).toBe("live");
    expect(year?.summary).not.toMatch(/luck/i);
  });

  it("dates the Manila Bulletin extravaganza story 15 January 2006", () => {
    const story = forecastYear(2006)?.features.find((item) => item.title === "Lillian Too's First Feng Shui Extravaganza In The Country Set Today");
    expect(story?.date).toBe("2006-01-15");
    expect(story?.url).toBe("https://www.lillian-too.com/news_mbuletinjan06.php");
    expect(forecastYear(2005)?.features.some((item) => item.url === story?.url)).toBe(false);
  });

  it("uses the published Sallan title and stand-in link on the 2007 year", () => {
    const story = forecastYear(2007)?.features.find((item) => item.title === "Marites Allen's World of Feng Shui");
    expect(story?.outlet).toBe("Manila Bulletin");
    expect(story?.date).toBe("2007-01");
    expect(story?.url).toBe("http://edwinsallan.blogspot.com/2009/12/world-of-feng-shui.html");
    expect(forecastYear(2010)?.features.some((item) => item.title.startsWith("Marites Allen's World of Feng Sh"))).toBe(false);
  });

  it("keeps two 2011 stories that share a source link", () => {
    const titles = forecastYear(2011)?.features.map((item) => item.title) || [];
    expect(titles).toContain("Showbiz News Ngayon interview: Kris Aquino's 'spouse star' reading");
    expect(titles).toContain("Kris writes a poem for James");
  });

  it("credits the 26 January 2009 report to The Manila Times", () => {
    const story = forecastYear(2009)?.features.find((item) => item.url === "https://ntucphl.org/2009/01/feng-shui-experts-optimism-in-2009/");
    expect(story?.outlet).toBe("The Manila Times");
    expect(story?.date).toBe("2009-01-26");
    expect(forecastYear(2009)?.summary).toContain("The Manila Times");
    expect(forecastYear(2009)?.summary).not.toMatch(/luck/i);
  });

  it("puts Fire Sheep coverage on 2027 with real links and no placeholder", () => {
    const year = forecastYear(2027);
    const features = year?.features || [];
    expect(features.some((item) => item.url?.includes("radar.ph"))).toBe(true);
    expect(features.some((item) => item.url?.includes("youscoop.tekhx.com"))).toBe(true);
    expect(features.some((item) => item.url?.includes("inews.ph.official"))).toBe(true);
    expect(features.some((item) => item.url?.includes("auswandernmitgoetz.de"))).toBe(true);
    expect(features.some((item) => item.title === "Fire and accountability")).toBe(true);
    expect(features.some((item) => item.url === "https://www.youtube.com/watch?v=jR7bMvPyq6g" && item.status === "live")).toBe(true);
    expect(features.some((item) => item.url === "https://www.youtube.com/watch?v=v_wBzPtDp_o" && item.status === "live")).toBe(true);
    expect(features.some((item) => item.status === "placeholder" || !item.url)).toBe(false);
    expect(features.some((item) => item.url?.includes("destara-ai"))).toBe(false);
    const event = year?.events.find((item) => item.date === "2026-11-27");
    expect(event?.status).toBe("live");
    expect(event?.venue).toContain("Manila House");
    expect(event?.source).toContain("abs-cbn.com");
    const november = pressConferences().find((item) => item.date === "2026-11-27");
    expect(november?.coverage.some((item) => item.title === "Fire and accountability")).toBe(true);
    expect(november?.coverage.some((item) => item.status === "placeholder" || !item.url)).toBe(false);
    expect(features.filter((item) => item.url?.includes("radar.ph"))).toHaveLength(1);
    expect(features.some((item) => item.url?.includes("24hmoney.vn/news/bac-thay-phong-thuy-goi-ten-3-con-giap") && item.date === "2026-12-29")).toBe(true);
    expect(features.filter((item) => item.url?.includes("cafef.vn/bac-thay-phong-thuy-du-bao-3-con-giap-may-man-nhat-nam-2027"))).toHaveLength(1);
    expect(features.filter((item) => item.outlet === "CafeF")).toHaveLength(3);
    expect(features.some((item) => item.url?.includes("fortuneidn.com/finance/shio-yang-akan-kaya-di-2027") && item.date === "2026-12-29")).toBe(true);
    expect(features.some((item) => item.url?.includes("phunumoi.net.vn/bac-thay-phong-thuy-du-bao-3-con-giap") && item.date === "2026-12-29")).toBe(true);
    expect(features.some((item) => item.url?.includes("pontianakpost.jawapos.com") && item.date === "2026-12-28")).toBe(true);
    expect(features.some((item) => item.url?.includes("lifestyle.kompas.com/read/2026/12/19/163943420") && item.date === "2026-12-19")).toBe(true);
    expect(
      features.some(
        (item) =>
          item.url?.includes("manilatimes.net/2027/01/01/entertainment-lifestyle/show-times/practice-patience-build-up-credibility-in-lunar-new-year-says-maritess-allen/2499451") &&
          item.date === "2027-01-01" &&
          item.imageUrl === "/images/press/manila-times-2027-practice-patience.jpg"
      )
    ).toBe(true);
    expect(
      features.some(
        (item) =>
          item.url === "https://x.com/ABSCBNNews/status/2138663334308462676" &&
          item.date === "2026-12-31" &&
          item.type === "tv" &&
          item.imageUrl === "/images/press/abscbn-news-2027-lucky-colors.jpg"
      )
    ).toBe(true);
    expect(features.filter((item) => item.title === "Feng Shui Expert Forecasts the 3 Luckiest Zodiac Signs of 2027")).toHaveLength(2);
  });

  it("appends researched items once and leaves partial copy as the published title", () => {
    const added = extraMediaArticles([]);
    expect(added.some((item) => item.title === "Facebook Page - Marites Allen, the real Feng Shui Queen")).toBe(false);
    expect(added.some((item) => item.title === "FENG SHUI EXPERTS OPTIMISTIC IN 2009")).toBe(false);
    expect(added.filter((item) => item.title === "Marites Allen's World of Feng Shui")).toHaveLength(1);
    const column = added.find((item) => item.id === "early-r04");
    expect(column?.title).toBe("Have you got your own Dzi? (First of two parts)");
    expect(column?.excerpt).toBe(column?.title);
    expect(column?.body).toBe(`<p>${column?.title}</p>`);
    expect(column?.body).not.toMatch(/luck/i);
    expect(column?.year).toBe(2006);
    expect(column?.month).toBe(0);
    const blocked = extraMediaArticles([article(column!.externalUrl, column!.title)]);
    expect(blocked.some((item) => item.id === "early-r04")).toBe(false);
    expect(added.some((item) => item.id === "early-r02")).toBe(true);
    expect(added.some((item) => item.id === "early-r03")).toBe(true);
    expect(added.some((item) => item.id === "early-r12")).toBe(true);
    expect(added.some((item) => item.id === "early-r31")).toBe(true);
    const sameUrl = extraMediaArticles([article("https://www.philstar.com/cebu-business/2011/02/11/655956/feng-shui-expert-bares-positive-projections-cebu-businesses", "Already live")]);
    expect(sameUrl.some((item) => item.id === "early-r31")).toBe(false);
  });
});

function article(url: string, title: string): Article {
  return {
    id: "existing",
    slug: "existing",
    title,
    excerpt: title,
    body: "",
    featuredImageId: null,
    author: "Marites Allen",
    categoryId: "cat-press",
    tags: [],
    outlet: "Existing",
    externalUrl: url,
    ctaLabel: "Read",
    year: 2006,
    month: 1,
    status: "published",
    publishedAt: null,
    seoTitle: title,
    seoDescription: title,
    updatedAt: "2026-11-26T00:00:00.000Z"
  };
}

describe("latest story", () => {
  it("keeps the newest story ahead of a later video", () => {
    const latest = pickLatestStory([
      { year: 2026, m: 11, day: 6, outlet: "Daily Tribune", kind: "story", title: "Fire Sheep year favors steady growth, says Marites Allen" },
      { year: 2026, m: 12, day: 30, outlet: "Pontianak Post", kind: "story", title: "5 Shio yang Diramal Beruntung Berkarier Jadi PNS pada 2027" },
      { year: 2026, m: 11, outlet: "YouTube", kind: "video", title: "A later November upload" },
      { year: 2010, m: 2, outlet: "Sun.Star Cebu", kind: "story", title: "Solid to liquid" }
    ]);
    expect(latest?.title).toBe("5 Shio yang Diramal Beruntung Berkarier Jadi PNS pada 2027");
  });

  it("ranks a January 2027 story ahead of December 2026 coverage filed under 2027", () => {
    const latest = pickLatestStory([
      {
        year: 2027,
        m: 12,
        day: 31,
        month: "31 Dec 2026",
        outlet: "ABS-CBN News (Philippines)",
        kind: "story",
        title: "Lucky colors"
      },
      {
        year: 2027,
        m: 1,
        day: 1,
        month: "1 Jan 2027",
        outlet: "The Manila Times (Philippines)",
        kind: "story",
        title: "Practice patience"
      }
    ]);
    expect(latest?.title).toBe("Practice patience");
  });
});

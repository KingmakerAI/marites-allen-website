import { describe, expect, it } from "vitest";
import type { Article } from "./cms/types";
import { assemblePublishedArticles } from "./media-fixes";

const SALLAN_URL = "http://edwinsallan.blogspot.com/2009/12/world-of-feng-shui.html";

describe("media listings read from stored rows", () => {
  it("hides the Facebook profile, corrects the Sallan row, and still adds the 2010 items", () => {
    const listed = assemblePublishedArticles([
      row({
        id: "blob-2026",
        slug: "fire-sheep-year-favors-steady-growth-says-marites-allen",
        title: "Fire Sheep year favors steady growth, says Marites Allen",
        outlet: "Daily Tribune",
        externalUrl: "https://tribune.net.ph/2026/11/06/fire-sheep-year-favors-steady-growth-says-marites-allen",
        year: 2026,
        month: 11,
        tags: []
      }),
      row({
        id: "blob-facebook-2004",
        slug: "facebook-page-marites-allen-the-real-feng-shui-queen",
        title: "Facebook Page - Marites Allen, the real Feng Shui Queen",
        outlet: "Facebook",
        externalUrl: "https://www.facebook.com/MaritesAllen168/",
        year: 2004,
        month: 1,
        tags: []
      }),
      row({
        id: "blob-sallan-2007",
        slug: "feature-by-edwin-p-sallan",
        title: "feature by Edwin P. Sallan",
        outlet: "Manila Bulletin",
        externalUrl: "",
        year: 2007,
        month: 1,
        tags: ["placeholder"]
      }),
      row({
        id: "blob-doc-84",
        slug: "marites-allens-world-of-feng-sh",
        title: "Marites Allen's World of Feng Sh...",
        outlet: "Manila Standard Today",
        externalUrl: "",
        year: 2009,
        month: 12,
        tags: ["placeholder"]
      }),
      row({
        id: "blob-ntuc-2009",
        slug: "feng-shui-experts-optimism-in-2009",
        title: "Feng Shui experts optimism in 2009 - National Trade Union Center of the Philippines",
        outlet: "NTUC Phl (repost)",
        externalUrl: "https://ntucphl.org/2009/01/feng-shui-experts-optimism-in-2009/",
        year: 2009,
        month: 1,
        tags: []
      })
    ]);

    expect(listed.some((item) => item.title === "Facebook Page - Marites Allen, the real Feng Shui Queen")).toBe(false);
    expect(listed.some((item) => item.externalUrl.includes("MaritesAllen168"))).toBe(false);
    expect(listed.some((item) => item.title === "feature by Edwin P. Sallan")).toBe(false);
    expect(listed.some((item) => item.title === "Marites Allen's World of Feng Sh...")).toBe(false);

    const sallan = listed.filter((item) => item.title === "Marites Allen's World of Feng Shui");
    expect(sallan).toHaveLength(1);
    expect(sallan[0]?.externalUrl).toBe(SALLAN_URL);
    expect(sallan[0]?.outlet).toBe("Manila Bulletin");
    expect(sallan[0]?.year).toBe(2007);
    expect(sallan[0]?.month).toBe(1);
    expect(sallan[0]?.tags.includes("placeholder")).toBe(false);

    const year2010 = listed.filter((item) => item.year === 2010);
    expect(year2010.length).toBeGreaterThan(0);
    expect(year2010.some((item) => item.title === "Solid to liquid")).toBe(true);
    expect(listed.filter((item) => item.id.startsWith("early-"))).toHaveLength(33);

    const tribune = listed.find((item) => item.id === "blob-2026");
    expect(tribune?.title).toBe("Fire Sheep year favors steady growth, says Marites Allen");
    expect(tribune?.excerpt).toBe(tribune?.title);
    expect(tribune?.year).toBe(2027);
    expect(tribune?.month).toBe(11);
    expect(tribune?.displayDate).toBe("6 Nov 2026");

    const radar = listed.find((item) => item.id === "coverage-radar-2027");
    expect(radar?.year).toBe(2027);
    expect(radar?.displayDate).toBe("13 Nov 2026");
    expect(radar?.excerpt).toBe("Kris Aquino's luck finally turning in 2027, says feng shui expert");
    expect(listed.filter((item) => item.externalUrl.includes("radar.ph"))).toHaveLength(1);

    const slowing = listed.find((item) => item.externalUrl.includes("slowing-down-in-2027"));
    expect(slowing?.year).toBe(2027);
    expect(slowing?.displayDate).toBe("12 Dec 2026");
    expect(slowing?.title).toBe("Slowing down in 2027");
    expect(slowing?.excerpt).toBe(slowing?.title);

    const earthVideo = listed.find((item) => item.externalUrl === "https://www.youtube.com/watch?v=jR7bMvPyq6g");
    expect(earthVideo?.year).toBe(2027);
    expect(earthVideo?.displayDate).toBe("17 Oct 2026");
    expect(earthVideo?.excerpt).toBe(earthVideo?.title);
    const kumagcowVideo = listed.find((item) => item.externalUrl === "https://www.youtube.com/watch?v=v_wBzPtDp_o");
    expect(kumagcowVideo?.year).toBe(2027);
    expect(kumagcowVideo?.displayDate).toBe("12 Oct 2026");

    const ntuc = listed.find((item) => item.id === "blob-ntuc-2009");
    expect(ntuc?.outlet).toBe("The Manila Times");
    expect(ntuc?.year).toBe(2009);
    expect(ntuc?.month).toBe(1);

    const story = listed.find((item) => item.id === "preview-abscbn-2027-fire-sheep");
    expect(story?.year).toBe(2027);
    expect(story?.month).toBe(11);
    expect(story?.displayDate).toBe("28 Nov 2026");
    expect(story?.outlet).toBe("ABS-CBN News");
    expect(story?.author).toBe("Gretchen Fullido");
    expect(story?.imageUrl).toContain("od2-image-api.abs-cbn.com");
    expect(assemblePublishedArticles([story!]).filter((item) => item.id === story!.id)).toHaveLength(1);

    const extravaganza = assemblePublishedArticles([
      row({
        id: "blob-doc-216",
        slug: "lillian-too-extravaganza-2005",
        title: "Lillian Too extravaganza",
        outlet: "Manila Bulletin",
        externalUrl: "https://www.lillian-too.com/news_mbuletinjan06.php",
        year: 2005,
        month: 1,
        tags: []
      })
    ]).find((item) => item.id === "blob-doc-216");
    expect(extravaganza?.year).toBe(2006);
    expect(extravaganza?.month).toBe(1);

    const destara = assemblePublishedArticles([
      row({
        id: "blob-destara",
        slug: "manila-times-2026-2",
        title: "Destara AI: a long-planned Destiny App bridging ancient wisdom and modern technology.",
        outlet: "Manila Times",
        externalUrl: "https://www.manilatimes.net",
        year: 2026,
        month: 2,
        tags: []
      })
    ]).find((item) => item.id === "blob-destara");
    expect(destara?.year).toBe(2026);
    expect(destara?.month).toBe(2);
    expect(destara?.displayDate).toBe("17 Feb 2026");
    expect(destara?.excerpt).toBe("Destara AI: A long-planned Destiny App, bridging ancient wisdom and modern technology");
    expect(destara?.externalUrl).toContain("/2026/02/17/supplements/destara-ai-");
    const lateDecember = assemblePublishedArticles([]);
    const money = lateDecember.find((item) => item.externalUrl.includes("24hmoney.vn/news/bac-thay-phong-thuy-goi-ten-3-con-giap"));
    expect(money?.year).toBe(2027);
    expect(money?.displayDate).toBe("29 Dec 2026");
    expect(money?.title).toBe("Feng Shui Expert Names 3 Zodiac Signs Whose Fortunes May Change in 2027");
    expect(money?.outlet).toBe("24HMoney");
    expect(money?.author).toBe("Lương Mỹ Ngân");
    expect(money?.ctaLabel).toBe("Read");
    expect(money?.categoryId).toBe("cat-press");

    const cafefNew = lateDecember.filter((item) => item.externalUrl.includes("188261229173116225"));
    const phunu = lateDecember.filter((item) => item.externalUrl.includes("phunumoi.net.vn/bac-thay-phong-thuy-du-bao-3-con-giap"));
    expect(cafefNew).toHaveLength(1);
    expect(phunu).toHaveLength(1);
    expect(cafefNew[0]?.title).toBe("Feng Shui Expert Forecasts the 3 Luckiest Zodiac Signs of 2027");
    expect(phunu[0]?.title).toBe("Feng Shui Expert Forecasts the 3 Luckiest Zodiac Signs of 2027");
    expect(cafefNew[0]?.author).toBe("Thùy Linh");
    expect(phunu[0]?.author).toBe("Thùy Linh");
    expect(lateDecember.filter((item) => item.outlet === "CafeF" && item.year === 2027)).toHaveLength(3);

    const fortune = lateDecember.find((item) => item.externalUrl.includes("fortuneidn.com/finance/shio-yang-akan-kaya-di-2027"));
    expect(fortune?.displayDate).toBe("29 Dec 2026");
    expect(fortune?.author).toBe("Khansa Medina");
    expect(fortune?.title).toBe("6 Zodiac Signs Set to Become Wealthy in 2027, a Time to Enjoy Abundance");

    const pontianak = lateDecember.find((item) => item.externalUrl.includes("pontianakpost.jawapos.com"));
    expect(pontianak?.displayDate).toBe("28 Dec 2026");
    expect(pontianak?.author).toBe("Khoiril Arif Ya'qob");
    expect(pontianak?.title).toBe("Careers of 5 Zodiac Signs Predicted to Soar in 2027, With Chances of Promotion and New Jobs");

    const kompas = lateDecember.find((item) => item.externalUrl.includes("lifestyle.kompas.com/read/2026/12/19/163943420"));
    expect(kompas?.year).toBe(2027);
    expect(kompas?.displayDate).toBe("19 Dec 2026");
    expect(kompas?.author).toBe("Devi Pattricia");
    expect(kompas?.outlet).toBe("Kompas.com (Indonesia)");
    expect(kompas?.title).toBe("Mengenal Karakter Shio Anjing, Setia, Pemberani, dan Keras Kepala");
    expect(kompas?.excerpt).toBe(kompas?.title);

    const manilaTimes = lateDecember.find((item) =>
      item.externalUrl.includes("manilatimes.net/2027/01/01/entertainment-lifestyle/show-times/practice-patience-build-up-credibility-in-lunar-new-year-says-maritess-allen/2499451")
    );
    expect(manilaTimes?.year).toBe(2027);
    expect(manilaTimes?.displayDate).toBe("1 Jan 2027");
    expect(manilaTimes?.author).toBe("Rhea Manila Santos");
    expect(manilaTimes?.outlet).toBe("The Manila Times (Philippines)");
    expect(manilaTimes?.title).toBe("Practice patience, build up credibility in Lunar New Year says Maritess Allen");
    expect(manilaTimes?.excerpt).toBe(manilaTimes?.title);
    expect(manilaTimes?.ctaLabel).toBe("Read");
    expect(manilaTimes?.categoryId).toBe("cat-press");
    expect(manilaTimes?.imageUrl).toBe("/images/press/manila-times-2027-practice-patience.jpg");

    const luckyColors = lateDecember.find((item) => item.externalUrl === "https://x.com/ABSCBNNews/status/2138663334308462676");
    expect(luckyColors?.year).toBe(2027);
    expect(luckyColors?.displayDate).toBe("31 Dec 2026");
    expect(luckyColors?.author).toBe("Gretchen Fullido");
    expect(luckyColors?.outlet).toBe("ABS-CBN News (Philippines)");
    expect(luckyColors?.title).toBe(
      'PASOK BA ANG FAVORITE COLOR MO? Ibinahagi ni feng shui expert Marites Allen ang outlook niya ng mga "maswerteng" kulay sa 2027.'
    );
    expect(luckyColors?.excerpt).toBe(luckyColors?.title);
    expect(luckyColors?.ctaLabel).toBe("Watch");
    expect(luckyColors?.categoryId).toBe("cat-tv");
    expect(luckyColors?.imageUrl).toBe("/images/press/abscbn-news-2027-lucky-colors.jpg");
    expect(lateDecember.filter((item) => item.outlet === "Daily Tribune" && item.year === 2027).map((item) => item.title).sort()).toEqual([
      "Fire Sheep year favors steady growth, says Marites Allen",
      "Fire and accountability",
      "Sara's high-stakes gamble",
      "Slowing down in 2027"
    ]);

    const destaraCards = assemblePublishedArticles([
      row({
        id: "blob-destara",
        slug: "manila-times-2026-2",
        title: "Destara AI: a long-planned Destiny App bridging ancient wisdom and modern technology.",
        outlet: "Manila Times",
        externalUrl: "https://www.manilatimes.net",
        year: 2026,
        month: 2,
        tags: []
      }),
      row({
        id: "blob-destara-amp",
        slug: "manila-times-2026-2-amp",
        title: "Destara AI: a long-planned Destiny App bridging ancient wisdom and modern technology.",
        outlet: "Manila Times",
        externalUrl: "https://www.manilatimes.net/2026/02/17/supplements/destara-ai-a-long-planned-destiny-app-bridging-ancient-wisdom-and-modern-technology/2278757/amp",
        year: 2026,
        month: 2,
        tags: []
      })
    ]).filter((item) => (item.externalUrl || "").includes("destara-ai-"));
    expect(destaraCards).toHaveLength(1);
    expect(destaraCards[0]?.year).toBe(2026);
    expect(destaraCards[0]?.excerpt).toBe("Destara AI: A long-planned Destiny App, bridging ancient wisdom and modern technology");
  });
});

function row(partial: Pick<Article, "id" | "slug" | "title" | "outlet" | "externalUrl" | "year" | "month" | "tags">): Article {
  return {
    featuredImageId: null,
    author: "Marites Allen",
    categoryId: "cat-press",
    excerpt: partial.title,
    body: `<p>${partial.title}</p>`,
    ctaLabel: partial.externalUrl ? "Read" : "Read",
    status: "published",
    publishedAt: `${partial.year}-${String(partial.month).padStart(2, "0")}-01T00:00:00.000Z`,
    seoTitle: partial.title.slice(0, 70),
    seoDescription: partial.title.slice(0, 180),
    updatedAt: "2026-10-19T17:23:48.811Z",
    ...partial
  };
}

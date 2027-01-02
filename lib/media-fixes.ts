import type { Article } from "@/lib/cms/types";
import { applyCoverageFiling, missingCoverageArticles } from "@/lib/fire-sheep-coverage";
import { extraMediaArticles, normalizeStoryTitle, normalizeStoryUrl } from "@/lib/forecast-archive";
import { missingMediaArticles } from "@/lib/missing-media";
import { missingHeldSocialArticles } from "@/lib/held-social";
import { repairPublicMediaUrl } from "@/lib/legacy-links";

const SALLAN_TITLE = "Marites Allen's World of Feng Shui";
const SALLAN_URL = "http://edwinsallan.blogspot.com/2009/12/world-of-feng-shui.html";
const FACEBOOK_PROFILE = "https://facebook.com/maritesallen168";

/**
 * Read-time corrections for rows already stored in the CMS. This never writes
 * the store: callers pass the published rows they just read and render the copy.
 */
export function applyMediaFixes(stored: Article[]): Article[] {
  const fixed: Article[] = [];
  for (const article of stored) {
    if (isFacebookProfile(article) || isDoc84Duplicate(article)) continue;
    if (isThinSallan(article)) {
      fixed.push(withSallan(article));
      continue;
    }
    if (isNtucOxReport(article)) {
      fixed.push({ ...article, outlet: "The Manila Times", year: 2009, month: 1 });
      continue;
    }
    if (isJanuary2006Extravaganza(article)) {
      fixed.push({ ...article, year: 2006, month: 1 });
      continue;
    }
    fixed.push(applyCoverageFiling(article));
  }
  return fixed.map((article) => ({
    ...article,
    externalUrl: repairPublicMediaUrl(article.externalUrl || "", article.slug)
  }));
}

const ABS_CBN_2027_URL =
  "https://www.abs-cbn.com/lifestyle/people-culture-events/2026/11/28/year-of-the-fire-sheep-feng-shui-queen-marites-allen-reveals-luckiest-zodiac-signs-for-2027-1603";
const ABS_CBN_2027_PHOTO =
  "https://od2-image-api.abs-cbn.com/prod/2026112808110/ddea16ad68095a41c13604f07f7632894ee425545f69325757803d0b70d65242.jpg?w=1200&h=800";
const ABS_CBN_2027_TITLE =
  "Year of the Fire Sheep: Feng Shui Queen Marites Allen reveals luckiest zodiac signs for 2027";

/** In memory only. A preview of this code shows it; nothing here is written to the store. */
export function absCbn2027Story(): Article {
  return {
    id: "preview-abscbn-2027-fire-sheep",
    slug: "preview-abscbn-2027-fire-sheep",
    title: ABS_CBN_2027_TITLE,
    excerpt: ABS_CBN_2027_TITLE,
    body: `<p>${ABS_CBN_2027_TITLE}</p>`,
    featuredImageId: null,
    author: "Gretchen Fullido",
    categoryId: "cat-press",
    tags: [],
    outlet: "ABS-CBN News",
    externalUrl: ABS_CBN_2027_URL,
    ctaLabel: "Read",
    year: 2027,
    month: 11,
    status: "published",
    publishedAt: "2026-11-28T00:00:00.000Z",
    seoTitle: ABS_CBN_2027_TITLE.slice(0, 70),
    seoDescription: ABS_CBN_2027_TITLE.slice(0, 180),
    updatedAt: "2026-11-29T00:00:00.000Z",
    imageUrl: ABS_CBN_2027_PHOTO,
    displayDate: "28 Nov 2026"
  };
}

function appendOnce(listed: Article[], story: Article) {
  const title = normalizeStoryTitle(story.title);
  const url = story.externalUrl ? normalizeStoryUrl(story.externalUrl) : "";
  const already = listed.some((item) => {
    const itemUrl = item.externalUrl ? normalizeStoryUrl(item.externalUrl) : "";
    if (url && itemUrl) return url === itemUrl;
    return normalizeStoryTitle(item.title) === title;
  });
  return already ? listed : [...listed, story];
}

const DESTARA_PATH = "destara-ai-a-long-planned-destiny-app";

/** The column was stored twice (homepage stub and an /amp copy). Keep one. */
function oneDestaraColumn(items: Article[]) {
  let seen = false;
  return items.filter((item) => {
    const url = normalizeStoryUrl(item.externalUrl || "").replace(/\/amp$/, "");
    if (!url.includes(DESTARA_PATH)) return true;
    if (seen) return false;
    seen = true;
    return true;
  });
}

/** Stored rows, corrected, then archive items and Fire Sheep stories that are not already there. */
export function assemblePublishedArticles(stored: Article[]): Article[] {
  const fixed = applyMediaFixes(stored);
  const extras = extraMediaArticles(fixed);
  const withAbs = appendOnce([...fixed, ...extras], absCbn2027Story());
  const withCoverage = missingCoverageArticles(withAbs).reduce(appendOnce, withAbs);
  const withMissing = missingMediaArticles(withCoverage).reduce(appendOnce, withCoverage);
  return oneDestaraColumn(missingHeldSocialArticles(withMissing).reduce(appendOnce, withMissing)).map((article) => ({
    ...article,
    externalUrl: repairPublicMediaUrl(article.externalUrl || "", article.slug)
  }));
}

function isFacebookProfile(article: Article) {
  if (normalizeStoryTitle(article.title) === "facebook page - marites allen, the real feng shui queen") return true;
  return normalizeStoryUrl(article.externalUrl || "") === FACEBOOK_PROFILE;
}

function isThinSallan(article: Article) {
  return normalizeStoryTitle(article.title) === "feature by edwin p. sallan";
}

function isDoc84Duplicate(article: Article) {
  const title = normalizeStoryTitle(article.title);
  const outlet = normalizeStoryTitle(article.outlet);
  return title.startsWith("marites allen's world of feng sh") && !title.endsWith("feng shui") && outlet.includes("manila standard");
}

function isNtucOxReport(article: Article) {
  return normalizeStoryUrl(article.externalUrl || "").includes("ntucphl.org/2009/01/feng-shui-experts-optimism");
}

function isJanuary2006Extravaganza(article: Article) {
  return normalizeStoryUrl(article.externalUrl || "").includes("lillian-too.com/news_mbuletinjan06");
}

function withSallan(article: Article): Article {
  return {
    ...article,
    title: SALLAN_TITLE,
    excerpt: SALLAN_TITLE,
    body: `<p>${SALLAN_TITLE}</p>`,
    outlet: "Manila Bulletin",
    externalUrl: SALLAN_URL,
    ctaLabel: "Read",
    year: 2007,
    month: 1,
    tags: article.tags.filter((tag) => tag !== "placeholder"),
    seoTitle: SALLAN_TITLE.slice(0, 70),
    seoDescription: SALLAN_TITLE.slice(0, 180)
  };
}

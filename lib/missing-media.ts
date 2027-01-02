import rows from "@/data/missing-media-articles.json";
import type { Article } from "@/lib/cms/types";
import { normalizeStoryTitle, normalizeStoryUrl } from "@/lib/forecast-archive";

export type MissingMediaRow = {
  id: string;
  title: string;
  outlet: string;
  author: string;
  url: string;
  imageUrl: string;
  year: number;
  month: number;
  day: number;
  displayDate: string;
  publishedYear: number;
  watch: boolean;
  language: string;
  country: string;
  sourceRow: number;
  summary?: string;
};

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** Site portrait used when a publisher image is missing or fails to load. */
export const MEDIA_FALLBACK_IMAGE = "/images/presscon/2026/01_2026-10-12_SPACES.webp";

const BLOCKED_IMAGE = /localhost|127\.0\.0\.1|pikiran-rakyat\.com\/crop\/0x0:0x0/i;

export function missingMediaRows(): MissingMediaRow[] {
  return rows as MissingMediaRow[];
}

export function usableMediaImage(url: string | undefined) {
  const value = (url || "").trim();
  if (!value || BLOCKED_IMAGE.test(value)) return "";
  return value;
}

function escapeText(value: string) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function publishedAt(row: MissingMediaRow) {
  const month = String(row.month || 1).padStart(2, "0");
  const day = String(row.day || 1).padStart(2, "0");
  return `${row.publishedYear}-${month}-${day}T00:00:00.000Z`;
}

export function missingMediaArticle(row: MissingMediaRow): Article {
  const headline = row.title;
  const imageUrl = usableMediaImage(row.imageUrl);
  return {
    id: row.id,
    slug: row.id,
    title: headline,
    excerpt: row.summary || headline,
    body: `<p>${escapeText(headline)}</p>`,
    featuredImageId: null,
    author: row.author || row.outlet,
    categoryId: row.watch ? "cat-tv" : "cat-press",
    tags: [],
    outlet: row.outlet,
    externalUrl: row.url,
    ctaLabel: row.watch ? "Watch" : "Read",
    year: row.year,
    month: row.month || 1,
    status: "published",
    publishedAt: publishedAt(row),
    seoTitle: headline.slice(0, 70),
    seoDescription: headline.slice(0, 180),
    updatedAt: "2027-01-01T00:00:00.000Z",
    imageUrl: imageUrl || undefined,
    displayDate: row.displayDate || (row.month ? `${MONTHS[row.month - 1]} ${row.publishedYear}` : String(row.year))
  };
}

function canonUrl(url: string) {
  return normalizeStoryUrl(url)
    .replace(/[?&](utm_[^=]+|fbclid|gclid|mc_cid|mc_eid)=[^&]*/gi, "")
    .replace(/\?$/, "")
    .replace(/\/amp$/, "");
}

/** Genuine missing articles that are not already listed. Social posts and vietnam.vn copies stay out. */
export function missingMediaArticles(existing: Article[]): Article[] {
  const urls = new Set(existing.map((item) => (item.externalUrl ? canonUrl(item.externalUrl) : "")).filter(Boolean));
  const titles = new Set(existing.map((item) => normalizeStoryTitle(item.title)));
  return missingMediaRows().flatMap((row) => {
    const url = canonUrl(row.url);
    const title = normalizeStoryTitle(row.title);
    if (url ? urls.has(url) : titles.has(title)) return [];
    urls.add(url);
    if (title) titles.add(title);
    return [missingMediaArticle(row)];
  });
}

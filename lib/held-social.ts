import rows from "@/data/held-social-posts.json";
import type { Article } from "@/lib/cms/types";
import { usableMediaImage } from "@/lib/missing-media";
import { normalizeStoryUrl } from "@/lib/forecast-archive";

export type HeldSocialRow = {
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
};

function escapeText(value: string) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

export function heldSocialRows() {
  return rows as HeldSocialRow[];
}

export function heldSocialArticle(row: HeldSocialRow): Article {
  const headline = row.title;
  const imageUrl = usableMediaImage(row.imageUrl);
  const month = String(row.month || 1).padStart(2, "0");
  const day = String(row.day || 1).padStart(2, "0");
  return {
    id: row.id,
    slug: row.id,
    title: headline,
    excerpt: headline,
    body: `<p>${escapeText(headline)}</p>`,
    featuredImageId: null,
    author: row.author || row.outlet,
    categoryId: "cat-social",
    tags: ["social"],
    outlet: row.outlet,
    externalUrl: row.url,
    ctaLabel: row.watch ? "Watch" : "Read",
    year: row.year,
    month: row.month || 1,
    status: "published",
    publishedAt: `${row.publishedYear}-${month}-${day}T00:00:00.000Z`,
    seoTitle: headline.slice(0, 70),
    seoDescription: headline.slice(0, 180),
    updatedAt: "2027-01-01T00:00:00.000Z",
    imageUrl: imageUrl || undefined,
    displayDate: row.displayDate
  };
}

export function missingHeldSocialArticles(existing: Article[]): Article[] {
  const urls = new Set(existing.map((item) => (item.externalUrl ? normalizeStoryUrl(item.externalUrl) : "")).filter(Boolean));
  return heldSocialRows().flatMap((row) => {
    const url = normalizeStoryUrl(row.url);
    if (url && urls.has(url)) return [];
    if (url) urls.add(url);
    return [heldSocialArticle(row)];
  });
}

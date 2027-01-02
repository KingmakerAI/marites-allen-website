import { publicationSortValue } from "@/lib/media-latest";

export type HomeNewsItem = {
  id: string;
  title: string;
  outlet: string;
  dateLabel: string;
  imageUrl: string;
  href: string;
};

const FALLBACK_IMAGE = "/images/zip/marites-1.webp";

export function newestMediaItems<
  T extends {
    id: string;
    title: string;
    outlet: string;
    year: number;
    month: number;
    displayDate?: string;
    imageUrl?: string;
    author?: string;
    externalUrl?: string;
  }
>(articles: T[], limit = 12): HomeNewsItem[] {
  const ranked = [...articles].sort((a, b) => {
    const left = publicationSortValue({
      year: a.year,
      m: a.month,
      day: Number((a.displayDate || "").split(" ")[0] || 0),
      month: a.displayDate
    });
    const right = publicationSortValue({
      year: b.year,
      m: b.month,
      day: Number((b.displayDate || "").split(" ")[0] || 0),
      month: b.displayDate
    });
    return right - left || a.outlet.localeCompare(b.outlet);
  });

  return ranked.slice(0, limit).map((article) => ({
    id: article.id,
    title: article.title,
    outlet: article.author && article.author !== "Marites Allen" ? `${article.outlet} · ${article.author}` : article.outlet,
    dateLabel: article.displayDate || "",
    imageUrl: article.imageUrl || FALLBACK_IMAGE,
    href: article.externalUrl || "/media"
  }));
}

import config from "@/data/home-appearances.json";
import { publicationSortValue } from "@/lib/media-latest";
import type { CmsEvent } from "@/lib/cms/types";

export type HomeAppearance = {
  id: string;
  title: string;
  outlet: string;
  dateLabel: string;
  imageUrl: string;
  href: string;
  watchLabel: string;
};

const FALLBACK_IMAGE = "/images/zip/marites-1.webp";

type MediaRow = {
  id: string;
  title: string;
  outlet: string;
  author?: string;
  year: number;
  month: number;
  displayDate?: string;
  imageUrl?: string;
  externalUrl?: string;
  categoryId?: string | null;
  ctaLabel?: string;
};

function sortValue(article: MediaRow) {
  return publicationSortValue({
    year: article.year,
    m: article.month,
    day: Number((article.displayDate || "").split(" ")[0] || 0),
    month: article.displayDate
  });
}

function isAppearance(article: MediaRow) {
  return Boolean(article.externalUrl) && (article.categoryId === "cat-tv" || article.ctaLabel === "Watch");
}

export function recentAppearances(articles: MediaRow[], limit = config.limit): HomeAppearance[] {
  const watchable = articles.filter(isAppearance).sort((a, b) => sortValue(b) - sortValue(a) || a.outlet.localeCompare(b.outlet));
  const featured = config.featuredUrls
    .map((url) => watchable.find((article) => article.externalUrl === url))
    .filter((article): article is MediaRow => Boolean(article));
  const rest = watchable.filter((article) => !featured.some((item) => item.id === article.id));
  return [...featured, ...rest].slice(0, limit).map((article) => ({
    id: article.id,
    title: article.title,
    outlet: article.author && article.author !== "Marites Allen" ? `${article.outlet} · ${article.author}` : article.outlet,
    dateLabel: article.displayDate || "",
    imageUrl: article.imageUrl || FALLBACK_IMAGE,
    href: article.externalUrl || "/media",
    watchLabel: article.ctaLabel === "Watch" ? "Watch" : "Open"
  }));
}

export function upcomingHomeEvents(events: CmsEvent[], now = Date.now()) {
  return events
    .filter((event) => {
      const end = new Date(event.endsAt || event.startsAt).getTime();
      return Number.isFinite(end) && end > now;
    })
    .sort((a, b) => new Date(a.startsAt).getTime() - new Date(b.startsAt).getTime())
    .map((event) => ({
      id: event.id,
      title: event.title,
      whenLabel: event.whenLabel,
      whereLabel: event.whereLabel,
      href: event.ctaHref || "/events"
    }));
}

export function appearancesHeading() {
  return config.heading;
}

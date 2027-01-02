import type { MetadataRoute } from "next";
import { listArticles } from "@/lib/cms/repo";
import { getCachedArticles, getCachedEvents, getCachedPublishedPages } from "@/lib/cms/content";
import { znews2027Articles } from "@/lib/cms/znews-2027";
import { forecastYears } from "@/lib/forecast-archive";
import { PUBLIC_ROUTES, SITE_URL } from "@/lib/seo";

const FORECAST_YEARS = ["2024", "2025", "2026", "2027"];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const lastModified = new Date();
  const [articles, events, extraPages, stored] = await Promise.all([
    getCachedArticles(),
    getCachedEvents(),
    getCachedPublishedPages(),
    listArticles({ status: "published" })
  ]);
  const publicArticleSlugs = new Set([
    ...stored.map((article) => article.slug),
    ...znews2027Articles().map((article) => article.slug)
  ]);

  return [
    ...PUBLIC_ROUTES.map((route) => ({
      url: route.path === "/" ? SITE_URL : `${SITE_URL}${route.path}`,
      lastModified,
      changeFrequency: route.changeFrequency,
      priority: route.priority
    })),
    ...FORECAST_YEARS.map((year) => ({
      url: `${SITE_URL}/forecast?year=${year}`,
      lastModified,
      changeFrequency: "yearly" as const,
      priority: year === "2027" ? 0.8 : 0.5
    })),
    {
      url: `${SITE_URL}/annual-forecast`,
      lastModified,
      changeFrequency: "yearly" as const,
      priority: 0.7
    },
    ...forecastYears().map((row) => ({
      url: `${SITE_URL}/annual-forecast/${row.year}`,
      lastModified,
      changeFrequency: "yearly" as const,
      priority: row.year === 2027 ? 0.8 : 0.5
    })),
    ...articles.filter((article) => publicArticleSlugs.has(article.slug)).map((article) => ({
      url: `${SITE_URL}/articles/${article.slug}`,
      lastModified: article.updatedAt ? new Date(article.updatedAt) : lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.6
    })),
    ...events
      .filter((event) => {
        const end = new Date(event.endsAt || event.startsAt).getTime();
        const fallback = Number.isFinite(end) ? end : new Date(event.startsAt).getTime() + 3 * 60 * 60 * 1000;
        return Date.now() < fallback;
      })
      .map((event) => ({
        url: `${SITE_URL}/events#${event.slug}`,
        lastModified,
        changeFrequency: "weekly" as const,
        priority: 0.7
      })),
    ...extraPages.map((page) => ({
      url: `${SITE_URL}/${page.slug}`,
      lastModified: page.updatedAt ? new Date(page.updatedAt) : lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.5
    }))
  ];
}

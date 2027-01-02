/** Old maritesallen.com paths that now 404, and the working page each one should open. */
export const LEGACY_PATH_REDIRECTS: { source: string; destination: string }[] = [
  { source: "/marites-allen-show", destination: "/media" },
  { source: "/marites-allen-show/", destination: "/media" },
  {
    source: "/presss/mark-your-calendars-the-supermoon-season-of-2025",
    destination: "/articles/marites-allen-blog-2025-10"
  },
  {
    source: "/presss/mark-your-calendars-the-supermoon-season-of-2025/",
    destination: "/articles/marites-allen-blog-2025-10"
  },
  {
    source: "/presss/how-to-make-the-most-of-new-lunar-year",
    destination: "/articles/daily-tribune-2025-2"
  },
  {
    source: "/presss/how-to-make-the-most-of-new-lunar-year/",
    destination: "/articles/daily-tribune-2025-2"
  },
  {
    source: "/presss/chinese-new-year-feng-shui-expert-advises-beauty-queens-to-be-like-a-snake",
    destination: "/articles/inquirer-net-2025-1"
  },
  {
    source: "/presss/chinese-new-year-feng-shui-expert-advises-beauty-queens-to-be-like-a-snake/",
    destination: "/articles/inquirer-net-2025-1"
  },
  {
    source: "/presss/meet-feng-shui-master-ms-marites-allen-bandila",
    destination: "/media"
  },
  {
    source: "/presss/meet-feng-shui-master-ms-marites-allen-bandila/",
    destination: "/media"
  },
  {
    source: "/presss/the-year-of-the-rat-good-and-bad-2",
    destination: "/media"
  },
  {
    source: "/presss/the-year-of-the-rat-good-and-bad-2/",
    destination: "/media"
  },
  {
    source: "/presss/have-you-got-your-own-dzi",
    destination: "/media"
  },
  {
    source: "/presss/have-you-got-your-own-dzi/",
    destination: "/media"
  }
];

const SHOW_ARTICLE_BY_SLUG: Record<string, string> = {
  "marites-allen-live-2026-1": "/articles/marites-allen-live-2026-1",
  "marites-allen-live-2025-12": "/articles/marites-allen-live-2025-12"
};

function pathOf(url: string) {
  try {
    const parsed = new URL(url, "https://www.maritesallen.com");
    if (!/(^|\.)maritesallen\.com$/i.test(parsed.hostname) && parsed.hostname !== "www.maritesallen.com") {
      if (!url.startsWith("/")) return "";
    }
    return parsed.pathname.replace(/\/+$/, "") || "/";
  } catch {
    return url.startsWith("/") ? url.replace(/\/+$/, "") || "/" : "";
  }
}

/** Point a stored media URL at a page that currently returns 200. */
export function repairPublicMediaUrl(url: string, slug = "") {
  const path = pathOf(url);
  if (!path) return url;
  if (path === "/marites-allen-show") {
    return SHOW_ARTICLE_BY_SLUG[slug] || "/media";
  }
  const match = LEGACY_PATH_REDIRECTS.find((row) => row.source.replace(/\/+$/, "") === path);
  return match ? match.destination : url;
}

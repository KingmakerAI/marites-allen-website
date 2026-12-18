export const RESERVED_PAGE_SLUGS = new Set([
  "about",
  "annual-forecast",
  "admin",
  "adminportal",
  "api",
  "apple-icon",
  "articles",
  "book",
  "booking-experience",
  "destara",
  "events",
  "favicon.ico",
  "forecast",
  "frigga",
  "home",
  "icon",
  "instagram",
  "media",
  "opengraph-image",
  "press-kit",
  "presskit",
  "downloads",
  "privacy",
  "projects",
  "robots.txt",
  "signup",
  "sitemap.xml",
  "terms",
  "cookies"
]);

export function isReservedPageSlug(slug: string) {
  return RESERVED_PAGE_SLUGS.has(slug.trim().toLowerCase());
}

import type { Metadata } from "next";
import { JsonLd } from "@/components/json-ld";
import { getCachedArticles, getCachedEvents, getCachedFaqs, getCachedHome, getCachedPageCopy, getCachedPricing, getCachedServices, getCachedSettings, getCachedTestimonials } from "@/lib/cms/content";
import { newestMediaItems } from "@/lib/home-latest-news";
import { appearancesHeading, recentAppearances, upcomingHomeEvents } from "@/lib/home-appearances";
import { homeBooks2027 } from "@/lib/home-books";
import { presentHeroHeading } from "@/lib/public-copy";
import { mapServicesForHome } from "@/lib/cms/map-services";
import { HOME_SERVICES } from "@/lib/site-data";
import { breadcrumbJsonLd, faqJsonLd, pageMetadata, SITE_NAME, SITE_TAGLINE } from "@/lib/seo";
import HomeClient from "./home-client";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getCachedSettings();
  return pageMetadata({
    title: settings.seoDefaults.title || `${SITE_NAME} | ${SITE_TAGLINE}`,
    description:
      settings.seoDefaults.description ||
      "Book private Feng Shui consultations with Marites Allen — BaZi destiny readings, home & business audits, Destara AI, 2026 Fire Horse forecasts, and Frigga Charmed Life charms.",
    path: "/",
    ogTitle: settings.seoDefaults.title || `${SITE_NAME} | ${SITE_TAGLINE}`,
    ogDescription:
      settings.seoDefaults.description ||
      "Feng Shui guidance for your home, work and the year ahead, from the Philippines Feng Shui Queen.",
    image: settings.seoDefaults.ogImage || undefined
  });
}

export default async function HomePage() {
  const [faqs, testimonials, sections, pageCopy, services, pricing, articles, events] = await Promise.all([
    getCachedFaqs(),
    getCachedTestimonials(),
    getCachedHome(),
    getCachedPageCopy(),
    getCachedServices(),
    getCachedPricing(),
    getCachedArticles(),
    getCachedEvents()
  ]);
  const heroSection = sections.find((s) => s.blockType === "hero" && s.enabled);
  const statsSection = sections.find((s) => s.blockType === "stats" && s.enabled);
  const servicesSection = sections.find((s) => s.blockType === "services" && s.enabled);
  const closingSection = sections.find((s) => s.blockType === "closing" && s.enabled);
  const jsonItems = (servicesSection?.payload.items as typeof HOME_SERVICES | undefined) || HOME_SERVICES;
  const items = servicesSection ? mapServicesForHome(services, pricing, jsonItems) : [];
  const heroPayload = (heroSection?.payload || {}) as Record<string, string>;

  return (
    <>
      <JsonLd
        data={faqJsonLd(faqs.map((f) => ({ q: f.question, a: f.answer })))}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" }
        ])}
      />
      <HomeClient
        faqs={faqs.map((f) => ({ q: f.question, a: f.answer }))}
        services={items}
        testimonials={testimonials}
        hero={{
          heading: presentHeroHeading(heroPayload.heading),
          subheading: heroPayload.subheading || "",
          highlight: heroPayload.highlight,
          ctaLabel: heroPayload.ctaLabel || "Book Consultation",
          ctaHref: heroPayload.ctaHref || "/book",
          rating: heroPayload.rating || "4.9 · 1,200+ verified reviews",
          imageUrl: "/images/presscon/2026/01_2026-10-12_SPACES.webp",
          imageAlt: "Marites Allen at the 12 October 2026 press conference, SPACES, World Plaza, BGC"
        }}
        stats={(statsSection?.payload.items as Array<{ value: string; label: string }>) || undefined}
        closing={
          closingSection
            ? {
                heading: String(closingSection.payload.heading || ""),
                body: String(closingSection.payload.body || ""),
                ctaLabel: String(closingSection.payload.ctaLabel || ""),
                ctaHref: String(closingSection.payload.ctaHref || "/book")
              }
            : undefined
        }
        extras={pageCopy.home}
        showServices={Boolean(servicesSection)}
        latestNews={newestMediaItems(articles, 6)}
        appearances={recentAppearances(articles)}
        upcomingEvents={upcomingHomeEvents(events)}
        appearancesHeading={appearancesHeading()}
        books={homeBooks2027()}
      />
    </>
  );
}

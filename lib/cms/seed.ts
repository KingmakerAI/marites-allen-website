import "server-only";
import {
  BOOK_CATEGORIES,
  BOOK_SERVICES,
  EXP_SERVICES
} from "../booking-data";
import {
  FAQ_DATA,
  FRIGGA_SOCIAL_LINKS,
  HOME_SERVICES,
  SOCIAL_LINKS,
  TESTIMONIALS
} from "../site-data";
import { hashPassword, newId, nowIso, slugify } from "./crypto";
import { mergePageCopy } from "./page-copy-defaults";
import { repairDeep } from "./repair-text";
import { allowEphemeralWrites, endEphemeralWrites, mutateStore, mutateStoreIfChanged, readStore } from "./store";
import { ensureOwnerAccounts } from "./auth";
import type { Article, CmsEvent, CmsPage, SiteSettings } from "./types";
import { znews2027Articles, znewsSheepImage } from "./znews-2027";
import { ABOUT_PORTRAIT, HERO_PORTRAIT, MEET_PORTRAIT, RETIRED_ABOUT_PORTRAIT, isBannedPortrait } from "../portraits";

const PRESS: Array<Pick<Article, "outlet" | "excerpt" | "ctaLabel" | "externalUrl" | "year" | "month">> = [
  { year: 2026, month: 2, outlet: "Manila Times", excerpt: "Destara AI: a long-planned Destiny App bridging ancient wisdom and modern technology.", ctaLabel: "Read article", externalUrl: "https://www.manilatimes.net" },
  { year: 2026, month: 1, outlet: "Manila Bulletin", excerpt: "Discover your luck: the Feng Shui Queen's 2026 animal sign forecast.", ctaLabel: "Read article", externalUrl: "https://mb.com.ph/2026/01/28/romance-and-opportunity-in-2026-feng-shui-insights-from-marites-allen" },
  { year: 2026, month: 1, outlet: "Marites Allen Live", excerpt: "What the Fire Horse 2026 will change in everyone's life.", ctaLabel: "Watch", externalUrl: "https://maritesallen.com/marites-allen-show/" },
  { year: 2025, month: 12, outlet: "Marites Allen Live", excerpt: "Preparing for 2026: what the Fire Horse brings.", ctaLabel: "Watch", externalUrl: "https://maritesallen.com/marites-allen-show/" },
  { year: 2025, month: 10, outlet: "Marites Allen (blog)", excerpt: "Mark your calendars: the Supermoon season of 2025.", ctaLabel: "Read post", externalUrl: "https://maritesallen.com/presss/mark-your-calendars-the-supermoon-season-of-2025/" },
  { year: 2025, month: 2, outlet: "Daily Tribune", excerpt: "How to make the most of the new lunar year.", ctaLabel: "Read article", externalUrl: "https://maritesallen.com/presss/how-to-make-the-most-of-new-lunar-year/" },
  { year: 2025, month: 1, outlet: "Inquirer.net", excerpt: "Feng shui expert advises beauty queens to be 'like a snake' this Chinese New Year.", ctaLabel: "Read article", externalUrl: "https://maritesallen.com/presss/chinese-new-year-feng-shui-expert-advises-beauty-queens-to-be-like-a-snake/" },
  { year: 2025, month: 1, outlet: "NewsWatch Interviews", excerpt: "Feng Shui expert Marites Allen on the Year of the Wooden Snake.", ctaLabel: "Watch", externalUrl: "https://www.youtube.com/watch?v=r27QpjNfhfk" },
  { year: 2023, month: 12, outlet: "The Daily Tribune", excerpt: "How the feng shui expert lives life to the full.", ctaLabel: "Read feature", externalUrl: "https://tribune.net.ph/2023/12/17/marites-allenhow-the-feng-shui-expertlives-life-to-the-full" },
  { year: 2023, month: 1, outlet: "Boy Abunda · The Interviewer", excerpt: "Marites Allen, Philippine Feng Shui Queen.", ctaLabel: "Watch", externalUrl: "https://www.youtube.com/watch?v=mswSQ7Utz1s" },
  { year: 2022, month: 2, outlet: "Metro.Style", excerpt: "Metro chats with Marites Allen.", ctaLabel: "Read interview", externalUrl: "https://maritesallen.com" },
  { year: 2022, month: 1, outlet: "Tatler Asia", excerpt: "Filipina Feng Shui Master Marites Allen's guide to a harmonious home.", ctaLabel: "Read feature", externalUrl: "https://www.tatlerasia.com" },
  { year: 2021, month: 6, outlet: "Marites Allen", excerpt: "Journey to Feng Shui.", ctaLabel: "Watch", externalUrl: "https://www.youtube.com/watch?v=kfPKazF19jw" },
  { year: 2021, month: 3, outlet: "Absolutely Magazines", excerpt: "Everything you need to know about Feng Shui, from the expert.", ctaLabel: "Read interview", externalUrl: "https://maritesallen.com" },
  { year: 2020, month: 1, outlet: "ABS-CBN · The Bottomline", excerpt: "Predictions for each Chinese zodiac sign.", ctaLabel: "Watch", externalUrl: "https://www.youtube.com/watch?v=xfLMTQCr3og" },
  { year: 2017, month: 11, outlet: "Media Conference · Marco Polo", excerpt: "Why 2018 is a prosperous year.", ctaLabel: "Watch", externalUrl: "https://www.youtube.com/watch?v=4RPYGf1oY_4" }
];

const EVENTS: CmsEvent[] = [
  {
    id: "meet-greet-cleansing",
    title: "Exclusive In Person Meet & Greet — Catch Up & Cleansing Ritual",
    slug: "meet-greet-cleansing-ritual",
    eyebrow: "In person · Pre-booked",
    summary:
      "Be ready for Ghost Month. Protection today brings peace, luck and clarity tomorrow. Strictly for confirmed attendees only.",
    whenLabel: "Saturday, 8 August 2026 · 2:00–5:00 PM",
    whereLabel: "Acceler8 Rockwell, 5th Floor, Phinma Plaza, Rockwell Center, Makati",
    startsAt: "2026-08-08T14:00:00+08:00",
    endsAt: "2026-08-08T17:00:00+08:00",
    venue: "Acceler8 Rockwell",
    liveUrl: "",
    ctaHref: "https://wa.me/639209509390",
    ctaLabel: "Enquire on WhatsApp",
    imageUrl: "/images/events/meet-greet-cleansing-ritual.webp",
    tagline: "Protect your space · Attract positive energy · Create harmony",
    status: "published",
    sortOrder: 1
  },
  {
    id: "ghost-month-live",
    title: "Ghost Month 2026: Tips, Insights & Reminders",
    slug: "ghost-month-2026-live",
    eyebrow: "Facebook Live",
    summary:
      "Join Marites Allen for common sense, tradition, and Feng Shui guidance for a safe, harmonious and prosperous season.",
    whenLabel: "Saturday, 1 August 2026 · 3:00 PM (PH Time)",
    whereLabel: "Facebook Live",
    startsAt: "2026-08-01T15:00:00+08:00",
    endsAt: "2026-08-01T17:00:00+08:00",
    venue: "Facebook Live",
    liveUrl: "https://www.facebook.com/MaritesAllen168/",
    ctaHref: "https://www.facebook.com/MaritesAllen168/",
    ctaLabel: "Watch on Facebook",
    imageUrl: "/images/events/ghost-month-2026-live.webp",
    tagline: "Be informed. Be prepared. Be protected.",
    status: "published",
    sortOrder: 2
  }
];

const DEFAULT_PAGES: CmsPage[] = [];

const DEFAULT_SETTINGS: SiteSettings = {
  general: { siteName: "Marites Allen", tagline: "The Feng Shui Queen", logoUrl: "/images/brand/marites-allen-logo.png" },
  contact: {
    email: "hello@maritesallen.com",
    emailSecondary: "hello@maritesallen.com",
    phone: "+63 920 950 9390",
    phoneSecondary: "",
    whatsapp: "639209509390"
  },
  social: SOCIAL_LINKS.map((s) => ({ id: s.id, label: s.label, handle: s.handle, href: s.href })),
  friggaSocial: FRIGGA_SOCIAL_LINKS.map((s) => ({ id: s.id, label: s.label, handle: s.handle, href: s.href })),
  seoDefaults: {
    title: "Marites Allen | The Feng Shui Queen",
    description:
      "Private Feng Shui consultations, BaZi destiny readings, Destara AI, annual forecasts, and Frigga charms.",
    ogImage: "/opengraph-image"
  },
  business: { bookingUrl: "/book", currency: "USD", comingSoonLabel: "Book Consultation", bookCtaLabel: "Book Consultation" }
};

const LIVE_HOME_SECTIONS = [
  {
    id: "home-hero",
    blockType: "hero",
    enabled: true,
    sortOrder: 1,
    payload: {
      heading: "Transform your luck, home & destiny",
      subheading:
        "Private consultations with the Philippines' Feng Shui Queen, the first Filipina Master in Feng Shui, who has advised business leaders and families from Manila to London.",
      highlight: "the Philippines' Feng Shui Queen",
      ctaLabel: "Book Consultation",
      ctaHref: "/book",
      rating: "4.9 · 1,200+ verified reviews",
      imageUrl: "/images/presscon/2026/01_2026-10-12_SPACES.webp",
      imageAlt: "Marites Allen stands in a red lace dress with her hands on her hips and a composed expression."
    }
  },
  {
    id: "home-stats",
    blockType: "stats",
    enabled: true,
    sortOrder: 2,
    payload: {
      items: [
        { value: "30+", label: "Years" },
        { value: "100+", label: "Countries" },
        { value: "10K+", label: "Companies" },
        { value: "1M+", label: "Clients" }
      ]
    }
  },
  {
    id: "home-services",
    blockType: "services",
    enabled: true,
    sortOrder: 3,
    payload: { items: HOME_SERVICES }
  },
  {
    id: "home-closing",
    blockType: "closing",
    enabled: true,
    sortOrder: 4,
    payload: {
      heading: "Ready to align with your best year yet?",
      body: "Join over a million people who have turned to Marites Allen for clarity, prosperity and peace of mind.",
      ctaLabel: "Book Consultation",
      ctaHref: "/book"
    }
  }
];

const COMING_SOON_LABELS = new Set([
  "Coming Soon",
  "Coming soon",
  "Book Consultation · Coming Soon →",
  "Book · Coming Soon",
  "View Coming Soon →",
  "Consultation · Coming Soon →",
  "Book Today",
  "Book today"
]);

async function ensureLiveDefaults() {
  await mutateStoreIfChanged((store) => {
    let changed = false;
    const before = JSON.stringify(store);
    const repaired = repairDeep(store);
    if (JSON.stringify(repaired) !== before) {
      Object.assign(store, repaired);
      changed = true;
    }
    for (const row of store.testimonials) {
      if (typeof row.consentOnFile !== "boolean") {
        row.consentOnFile = false;
        changed = true;
      }
    }
    if (store.pageCopy && !store.pageCopyDraft) {
      store.pageCopyDraft = structuredClone(store.pageCopy);
      changed = true;
    }
    if (!store.homeSections) {
      store.homeSections = [];
      changed = true;
    }
    for (const section of LIVE_HOME_SECTIONS) {
      if (!store.homeSections.some((row) => row.id === section.id)) {
        store.homeSections.push(section);
        changed = true;
      }
    }
    for (const section of store.homeSections) {
      const payload = section.payload as Record<string, unknown> | undefined;
      if (!payload) continue;
      if (typeof payload.imageUrl === "string" && isBannedPortrait(payload.imageUrl)) {
        payload.imageUrl = HERO_PORTRAIT.src;
        if (!payload.imageAlt) payload.imageAlt = HERO_PORTRAIT.alt;
        changed = true;
      }
      if (typeof payload.ctaLabel !== "string") continue;
      if (COMING_SOON_LABELS.has(payload.ctaLabel)) {
        payload.ctaLabel = "Book Consultation";
        if (!payload.ctaHref) payload.ctaHref = "/book";
        changed = true;
      }
    }
    if (store.settings) {
      if (!store.settings.business.comingSoonLabel || COMING_SOON_LABELS.has(store.settings.business.comingSoonLabel)) {
        store.settings.business.comingSoonLabel = "Book Consultation";
        changed = true;
      }
      if (!store.settings.business.bookCtaLabel || COMING_SOON_LABELS.has(store.settings.business.bookCtaLabel)) {
        store.settings.business.bookCtaLabel = "Book Consultation";
        changed = true;
      }
      if (!store.settings.business.bookingUrl) {
        store.settings.business.bookingUrl = "/book";
        changed = true;
      }
      if (!store.settings.general.logoUrl) {
        store.settings.general.logoUrl = "/images/brand/marites-allen-logo.png";
        changed = true;
      }
    }
    const rewriteBannedCopy = (copy: typeof store.pageCopy | typeof store.pageCopyDraft) => {
      if (!copy) return false;
      let rewritten = false;
      if (
        copy.about?.imageUrl &&
        (isBannedPortrait(copy.about.imageUrl) ||
          copy.about.imageUrl === RETIRED_ABOUT_PORTRAIT ||
          (copy.about.imageUrl === ABOUT_PORTRAIT.src && /christmas tree/i.test(copy.about.imageAlt || "")))
      ) {
        copy.about.imageUrl = ABOUT_PORTRAIT.src;
        copy.about.imageAlt = ABOUT_PORTRAIT.alt;
        rewritten = true;
      }
      if (copy.home?.aboutImageUrl && isBannedPortrait(copy.home.aboutImageUrl)) {
        copy.home.aboutImageUrl = MEET_PORTRAIT.src;
        rewritten = true;
      }
      return rewritten;
    };
    if (rewriteBannedCopy(store.pageCopy)) changed = true;
    if (rewriteBannedCopy(store.pageCopyDraft)) changed = true;
    if (store.articles) {
      for (const article of store.articles) {
        if (article.imageUrl && isBannedPortrait(article.imageUrl)) {
          article.imageUrl = HERO_PORTRAIT.src;
          changed = true;
        }
      }
    }

    if (!store.pageCopy) {
      store.pageCopy = mergePageCopy(null);
      changed = true;
    } else {
      const home = store.pageCopy.home;
      if (home) {
        if (!home.comingKicker || /coming soon/i.test(home.comingKicker)) {
          home.comingKicker = "Book today";
          changed = true;
        }
        if (!home.comingHeading || /on the way|coming soon/i.test(home.comingHeading)) {
          home.comingHeading = "Send your consultation enquiry";
          changed = true;
        }
        if (!home.comingBody || /will open|shortly|finish the experience|payment/i.test(home.comingBody)) {
          home.comingBody =
            "Tell us what you need and the team will follow up by email or WhatsApp.";
          changed = true;
        }
        if (!home.comingCta || COMING_SOON_LABELS.has(home.comingCta)) {
          home.comingCta = "Book Consultation";
          changed = true;
        }
      }
      const book = store.pageCopy.book;
      if (book) {
        if (!book.kicker || /coming soon/i.test(book.kicker)) {
          book.kicker = "Book today";
          changed = true;
        }
        if (
          !book.intro ||
          /being prepared|coming soon|payment|for your needs/i.test(book.intro)
        ) {
          book.intro =
            "Tell us what you're looking for and our team will help you find the right consultation.";
          changed = true;
        }
        if (
          !book.introSecondary ||
          /payment|submit your enquiry below|confirm the next steps/i.test(book.introSecondary)
        ) {
          book.introSecondary =
            "We'll review your enquiry and contact you by email or WhatsApp regarding availability and next steps.";
          changed = true;
        }
        if (!book.title || /coming soon/i.test(book.title) || book.title === "Book Consultation") {
          book.title = "Book a Consultation";
          changed = true;
        }
        if (!book.seoTitle || /coming soon/i.test(book.seoTitle)) {
          book.seoTitle = "Book a Consultation";
          changed = true;
        }
        if (!book.seoDescription || /coming soon|being prepared|payment/i.test(book.seoDescription)) {
          book.seoDescription =
            "Submit a consultation enquiry with Marites Allen. Our team will review your request and contact you by email or WhatsApp.";
          changed = true;
        }
        if (!book.submitLabel || /send (consultation )?enquiry/i.test(book.submitLabel)) {
          book.submitLabel = "Submit Consultation Enquiry →";
          changed = true;
        }
        if (
          !book.submitHint ||
          /once you submit your enquiry, our team will be notified/i.test(book.submitHint)
        ) {
          book.submitHint =
            "Your enquiry will be sent securely to our team. We'll contact you by email or WhatsApp regarding availability and next steps.";
          changed = true;
        }
        if (!book.preferTalkHeading || /prefer to talk now/i.test(book.preferTalkHeading)) {
          book.preferTalkHeading = "Prefer to speak with us directly?";
          changed = true;
        }
        if (!book.whatsappLabel || /whatsapp enquire/i.test(book.whatsappLabel)) {
          book.whatsappLabel = "WhatsApp Enquiry →";
          changed = true;
        }
        if (!book.emailLabel) {
          book.emailLabel = "Email Our Team →";
          changed = true;
        }
      }
    }
    const destara = store.pageCopy?.destara;
    if (destara?.availability && /available on iOS/i.test(destara.availability)) {
      destara.availability =
        "Use Destara on the web at destara.app and on Android on Google Play. iOS: coming soon.";
      changed = true;
    }
    const platforms = destara?.facts?.find((fact) => fact.label === "Platforms");
    if (platforms && /iOS, Android/i.test(platforms.value)) {
      platforms.value = "Web and Android. iOS coming soon.";
      changed = true;
    }
    const launchFact = destara?.facts?.find((fact) => fact.label === "Launch");
    if (launchFact) {
      launchFact.label = "First released";
      changed = true;
    }
    const stripWwwFrigga = (url: string) =>
      url.replace(/^https?:\/\/www\.(frigga(?:\.com\.ph|\.co\.uk|-usa\.com))/i, "https://$1");
    const rewriteFriggaUrls = (copy: typeof store.pageCopy | typeof store.pageCopyDraft) => {
      if (!copy) return false;
      let touched = false;
      const home = copy.home;
      if (home?.friggaBrowse) {
        for (const row of home.friggaBrowse) {
          if (row.url && /www\.frigga/i.test(row.url)) {
            row.url = stripWwwFrigga(row.url);
            touched = true;
          }
        }
      }
      if (home?.friggaRegions) {
        for (const row of home.friggaRegions) {
          if (row.url && /www\.frigga/i.test(row.url)) {
            row.url = stripWwwFrigga(row.url);
            touched = true;
          }
        }
      }
      const friggaCopy = copy.frigga;
      if (friggaCopy?.shops) {
        for (const row of friggaCopy.shops) {
          if (row.url && /www\.frigga/i.test(row.url)) {
            row.url = stripWwwFrigga(row.url);
            touched = true;
          }
        }
      }
      if (friggaCopy?.shopUrl && /www\.frigga/i.test(friggaCopy.shopUrl)) {
        friggaCopy.shopUrl = stripWwwFrigga(friggaCopy.shopUrl);
        touched = true;
      }
      return touched;
    };
    if (rewriteFriggaUrls(store.pageCopy)) changed = true;
    if (rewriteFriggaUrls(store.pageCopyDraft)) changed = true;
    const mediaPage = store.pageCopy?.mediaPage;
    if (mediaPage?.seoDescription && /Forbes|ANC/i.test(mediaPage.seoDescription)) {
      mediaPage.seoDescription =
        "Press coverage, TV interviews, and media features featuring Marites Allen — Manila Bulletin, Philippine Star, GMA, ABS-CBN, and more.";
      changed = true;
    }
    if (store.pageCopyDraft) {
      const draftDestara = store.pageCopyDraft.destara;
      const draftLaunch = draftDestara?.facts?.find((fact) => fact.label === "Launch");
      if (draftLaunch) {
        draftLaunch.label = "First released";
        changed = true;
      }
      const draftMedia = store.pageCopyDraft.mediaPage;
      if (draftMedia?.seoDescription && /Forbes|ANC/i.test(draftMedia.seoDescription)) {
        draftMedia.seoDescription =
          "Press coverage, TV interviews, and media features featuring Marites Allen — Manila Bulletin, Philippine Star, GMA, ABS-CBN, and more.";
        changed = true;
      }
    }
    if (store.settings?.contact?.email && /frigga/i.test(store.settings.contact.email)) {
      store.settings.contact.email = "hello@maritesallen.com";
      changed = true;
    }
    if (store.settings?.contact?.emailSecondary && /frigga/i.test(store.settings.contact.emailSecondary)) {
      store.settings.contact.emailSecondary = "hello@maritesallen.com";
      changed = true;
    }
    if (store.settings?.contact?.phoneSecondary) {
      store.settings.contact.phoneSecondary = "";
      changed = true;
    }
    const staleEventsIntro =
      "Live sessions and private gatherings for Ghost Month preparation, cleansing, and guidance.";
    const nextEventsIntro =
      "Welcome the Year of the Fire Sheep 2027: forecasts, press events and the Chinese New Year Countdown at Manila House, 5 February 2027.";
    if (store.pageCopy?.eventsPage?.intro === staleEventsIntro) {
      store.pageCopy.eventsPage.intro = nextEventsIntro;
      changed = true;
    }
    if (store.pageCopyDraft?.eventsPage?.intro === staleEventsIntro) {
      store.pageCopyDraft.eventsPage.intro = nextEventsIntro;
      changed = true;
    }
    for (const item of store.navigation || []) {
      if (item.href === "/book" && COMING_SOON_LABELS.has(item.label)) {
        item.label = "Book Consultation";
        changed = true;
      }
      if (item.href && /www\.frigga/i.test(item.href)) {
        item.href = stripWwwFrigga(item.href);
        changed = true;
      }
    }
    for (const row of store.settings?.social || []) {
      if (row.href && /www\.frigga(?:\.com\.ph|\.co\.uk|-usa\.com)/i.test(row.href)) {
        row.href = stripWwwFrigga(row.href);
        changed = true;
      }
    }
    for (const event of store.events || []) {
      if (event.imageUrl?.endsWith(".png") && event.imageUrl.includes("/images/events/")) {
        event.imageUrl = event.imageUrl.replace(/\.png$/i, ".webp");
        changed = true;
      }
    }
    const FORECAST_2027_STAMP = "forecast-2027-v2-2026-10-16";
    store.bootstrap = store.bootstrap || {};
    if (store.bootstrap.forecast2027 !== FORECAST_2027_STAMP) {
      const defaults = mergePageCopy(null).forecast;
      const y2027 = defaults.years.find((row) => row.year === "2027");
      const applyForecast = (copy: NonNullable<typeof store.pageCopy>) => {
        if (!y2027) return;
        copy.forecast.defaultYear = "2027";
        copy.forecast.zodiacs = structuredClone(defaults.zodiacs);
        copy.forecast.stars = structuredClone(defaults.stars);
        const idx = copy.forecast.years.findIndex((row) => row.year === "2027");
        if (idx >= 0) copy.forecast.years[idx] = structuredClone(y2027);
        else copy.forecast.years.unshift(structuredClone(y2027));
      };
      if (store.pageCopy) applyForecast(store.pageCopy);
      if (store.pageCopyDraft) applyForecast(store.pageCopyDraft);
      store.bootstrap.forecast2027 = FORECAST_2027_STAMP;
      changed = true;
    }

    // I4 / C0 — four Oct 2026 press stories as Draft until the owner publishes.
    const PRESS_DRAFTS_2026_10 = [
      {
        id: "article-manila-times-2026-10-fire-sheep",
        slug: "manila-times-2026-10-fire-sheep",
        title:
          "Marites Allen reveals fearless 2027 Fire Sheep forecast, pioneering Destiny Is in Your Stars platform",
        excerpt:
          "Marites Allen reveals fearless 2027 Fire Sheep forecast, pioneering Destiny Is in Your Stars platform",
        outlet: "Manila Times",
        externalUrl:
          "https://www.manilatimes.net/2026/10/14/entertainment-lifestyle/marites-allen-reveals-fearless-2027-fire-sheep-forecast-pioneering-destiny-is-in-your-stars-platform/2445260"
      },
      {
        id: "article-newswav-2026-10-fire-sheep",
        slug: "newswav-2026-10-fire-sheep",
        title: "Marites Allen reveals fearless 2027 Fire Sheep forecast (Newswav)",
        excerpt: "Marites Allen reveals fearless 2027 Fire Sheep forecast, pioneering Destiny Is in Your Stars platform",
        outlet: "Newswav",
        externalUrl:
          "https://newswav.com/article/marites-allen-reveals-fearless-2027-fire-sheep-forecast-pioneering-destiny-A2610_4x6zZf"
      },
      {
        id: "article-kumagcow-2026-10-fire-sheep",
        slug: "kumagcow-2026-10-fire-sheep",
        title: "Marites Allen shows essentials for the Year of the Fire Sheep 2027",
        excerpt: "Marites Allen shows essentials for the Year of the Fire Sheep 2027",
        outlet: "Kumagcow",
        externalUrl: "https://www.kumagcow.com/2026/10/marites-allen-shows-essentials-for-year.html"
      },
      {
        id: "article-rezirb-2026-10-fire-sheep",
        slug: "rezirb-2026-10-fire-sheep",
        title: "A glimpse into the Year of the Fire Sheep 2027 from Feng Shui expert Marites Allen",
        excerpt: "A glimpse into the Year of the Fire Sheep 2027 from Feng Shui expert Marites Allen",
        outlet: "ReZirb",
        externalUrl:
          "https://www.rezirb.com/2026/10/a-glimpse-into-the-year-of-the-fire-sheep-2027-from-feng-shui-expert-marites-allen/"
      }
    ] as const;
    if (!store.articles) store.articles = [];
    for (const draft of PRESS_DRAFTS_2026_10) {
      if (store.articles.some((a) => a.id === draft.id || a.slug === draft.slug)) continue;
      store.articles.push({
        id: draft.id,
        slug: draft.slug,
        title: draft.title,
        excerpt: draft.excerpt,
        body: `<p>${draft.excerpt}</p>`,
        featuredImageId: null,
        author: "Marites Allen",
        categoryId: "cat-press",
        tags: ["2027", "Fire Sheep"],
        outlet: draft.outlet,
        externalUrl: draft.externalUrl,
        ctaLabel: "Read",
        year: 2026,
        month: 10,
        status: "draft",
        publishedAt: null,
        seoTitle: `${draft.outlet} — Marites Allen`,
        seoDescription: draft.excerpt,
        updatedAt: nowIso()
      });
      changed = true;
    }

    // C7 — register 2027 book covers in the Photos library (web versions under public/).
    const BOOK_COVERS_2027 = [
      {
        id: "media-cover-almanac-2027",
        filename: "almanac.webp",
        path: "/images/books/2027/almanac.webp",
        altText: "Marites Allen 2027 Feng Shui Almanac cover"
      },
      {
        id: "media-cover-planner-2027",
        filename: "planner.webp",
        path: "/images/books/2027/planner.webp",
        altText: "Marites Allen 2027 Feng Shui Planner cover"
      },
      ...(["rat", "ox", "tiger", "rabbit", "dragon", "snake", "horse", "sheep", "monkey", "rooster", "dog", "boar"] as const).map(
        (sign) => ({
          id: `media-cover-${sign}-2027`,
          filename: `${sign}.webp`,
          path: `/images/books/2027/${sign}.webp`,
          altText: `Marites Allen 2027 Horoscope Guide cover, ${sign.charAt(0).toUpperCase()}${sign.slice(1)}`
        })
      )
    ];
    if (!store.media) store.media = [];
    for (const cover of BOOK_COVERS_2027) {
      if (store.media.some((m) => m.id === cover.id || m.path === cover.path)) continue;
      store.media.push({
        id: cover.id,
        filename: cover.filename,
        path: cover.path,
        mimeType: "image/webp",
        size: 0,
        width: 1200,
        height: null,
        altText: cover.altText,
        createdAt: nowIso()
      });
      changed = true;
    }

    // December 2026 ZNews bilingual features. Insert once; later admin edits stay.
    if (!store.media) store.media = [];
    const sheepImage = znewsSheepImage();
    if (!store.media.some((item) => item.id === sheepImage.id || item.path === sheepImage.path)) {
      store.media.push(sheepImage);
      changed = true;
    }
    if (!store.articles) store.articles = [];
    for (const article of znews2027Articles()) {
      if (store.articles.some((row) => row.id === article.id || row.slug === article.slug)) continue;
      store.articles.unshift(article);
      changed = true;
    }

    return changed;
  });
}

async function seedNow() {
  allowEphemeralWrites();
  try {
    await seedBody();
  } finally {
    endEphemeralWrites();
  }
}

let seeded: Promise<void> | null = null;

export function ensureSeeded() {
  if (process.env.CMS_JSON_PATH) return seedNow();
  if (!seeded) {
    seeded = seedNow().catch((err) => {
      seeded = null;
      throw err;
    });
  }
  return seeded;
}

async function seedBody() {
  const existing = await readStore();
  if (!(existing.adminUsers.length && existing.articles.length && existing.settings)) {
    await mutateStore((store) => {
      if (!store.adminUsers.length && process.env.ADMIN_PASSWORD) {
        store.adminUsers.push({
          id: newId(),
          email: (process.env.ADMIN_EMAIL || "admin@maritesallen.com").toLowerCase(),
          passwordHash: hashPassword(process.env.ADMIN_PASSWORD),
          role: "owner",
          createdAt: nowIso(),
          lastLoginAt: null
        });
      }

      if (!store.categories.length) {
        store.categories = [
          { id: "cat-press", name: "Press", slug: "press", description: "News and magazine coverage" },
          { id: "cat-tv", name: "Television", slug: "television", description: "Broadcast interviews" },
          { id: "cat-blog", name: "Owned media", slug: "owned-media", description: "Marites Allen posts and lives" }
        ];
      }

      if (!store.articles.length) {
        store.articles = PRESS.map((item) => {
          const slug = slugify(`${item.outlet}-${item.year}-${item.month}`);
          return {
            // Stable ids so Edit links still work when each server seeds its own scratch copy.
            id: `article-${slug}`,
            slug,
            title: item.excerpt,
            excerpt: item.excerpt,
            body: `<p>${item.excerpt}</p>`,
            featuredImageId: null,
            author: "Marites Allen",
            categoryId: item.ctaLabel === "Watch" ? "cat-tv" : "cat-press",
            tags: [],
            outlet: item.outlet,
            externalUrl: item.externalUrl,
            ctaLabel: item.ctaLabel,
            year: item.year,
            month: item.month,
            status: "published" as const,
            publishedAt: `${item.year}-${String(item.month).padStart(2, "0")}-01T00:00:00.000Z`,
            seoTitle: item.outlet,
            seoDescription: item.excerpt,
            updatedAt: nowIso()
          };
        });
      }

      if (!store.pages.length) store.pages = DEFAULT_PAGES;
      // Old seed created block pages for /home and /about; the real pages are designed site pages.
      store.pages = store.pages.filter((page) => page.id !== "page-home" && page.id !== "page-about");
      if (!store.events.length) store.events = EVENTS;

      if (!store.services.length) {
        store.services = BOOK_SERVICES.map((s, i) => ({
          id: s.id,
          name: s.title,
          slug: slugify(s.title),
          categoryLabel: BOOK_CATEGORIES[s.cat] || "",
          description: s.shortDesc,
          idealFor: s.idealFor,
          duration: "",
          ctaText: s.cta,
          bookingUrl: "/book",
          flags: s.flags,
          imageId: null,
          active: true,
          featured: i < 3,
          sortOrder: i + 1
        }));
      }

      if (!store.pricing.length) {
        store.pricing = EXP_SERVICES.map((s, i) => ({
          id: `price-${s.id}`,
          serviceId: s.id,
          price: s.priceNum,
          currency: "USD",
          promoPrice: null,
          note: s.tagline,
          active: true,
          sortOrder: i + 1
        }));
      }

      if (!store.testimonials.length) {
        store.testimonials = TESTIMONIALS.map((t, i) => ({
          id: `t-${i}`,
          name: t.name,
          role: t.role,
          text: t.text,
          initial: t.initial,
          featured: true,
          consentOnFile: false,
          sortOrder: i + 1
        }));
      }

      if (!store.faqs.length) {
        store.faqs = FAQ_DATA.map((f, i) => ({
          id: `faq-${i}`,
          question: f.q,
          answer: f.a,
          showOnHome: true,
          sortOrder: i + 1
        }));
      }

      if (!store.navigation.length) {
        const header = [
          ["About", "/about", false],
          ["Destara AI", "/destara", false],
          ["Frigga", "https://frigga.com.ph", true],
          ["Projects", "/projects", false],
          ["Events", "/events", false],
          ["Media", "/media", false],
          ["Book Consultation", "/book", false]
        ] as const;
        store.navigation = [
          ...header.map(([label, href, external], i) => ({
            id: `nav-h-${i}`,
            label,
            href,
            external,
            parentId: null,
            enabled: true,
            sortOrder: i + 1,
            location: "header" as const
          })),
          ...[
            ["About", "/about"],
            ["Projects", "/projects"],
            ["Events", "/events"],
            ["Annual Forecast", "/forecast"],
            ["Destara AI", "/destara"],
            ["Media", "/media"],
            ["Book Consultation", "/book"]
          ].map(([label, href], i) => ({
            id: `nav-f-${i}`,
            label,
            href,
            external: false,
            parentId: null,
            enabled: true,
            sortOrder: i + 1,
            location: "footer" as const
          }))
        ];
      }

      if (!store.settings) store.settings = DEFAULT_SETTINGS;
    });
  }
  await ensureLiveDefaults();
  await ensureOwnerAccounts();
}

import type { CmsEvent } from "@/lib/cms/types";
import { CEBU_MEDIA_EVENT } from "@/lib/events/cebu-nustar-2026";

const DETAILS = "Details to follow";

export const CNY_EXTRAVAGANZA_2027: CmsEvent = {
  id: "cny-2027-extravaganza",
  title: "Chinese New Year 2027 face to face extravaganza",
  slug: "cny-2027-extravaganza",
  eyebrow: "Face to face",
  summary: "Marites Allen meets guests in person for the Year of the Fire Sheep 2027. Time and venue: details to follow.",
  whenLabel: "17 January 2027. Time: details to follow",
  whereLabel: DETAILS,
  startsAt: "2027-01-17T00:00:00+08:00",
  endsAt: "2027-01-17T23:59:00+08:00",
  venue: DETAILS,
  liveUrl: "",
  ctaHref: "/book",
  ctaLabel: "Enquire",
  imageUrl: "/images/zip/marites-1.webp",
  tagline: "Year of the Fire Sheep 2027",
  status: "published",
  sortOrder: 0
};

export const CNY_COUNTDOWN_2027: CmsEvent = {
  id: "cny-2027-countdown",
  title: "Chinese New Year Countdown 2027",
  slug: "cny-2027-countdown",
  eyebrow: "Countdown",
  summary:
    "Chinese New Year countdown at Manila House Private Members Club, Bonifacio Global City. Time: details to follow.",
  whenLabel: "5 February 2027. Time: details to follow",
  whereLabel: "Manila House Private Members Club, Bonifacio Global City",
  startsAt: "2027-02-05T00:00:00+08:00",
  endsAt: "2027-02-05T23:59:00+08:00",
  venue: "Manila House Private Members Club, Bonifacio Global City",
  liveUrl: "",
  ctaHref: "/book",
  ctaLabel: "Enquire",
  imageUrl: "/images/zip/marites-3.webp",
  tagline: "Welcome the Year of the Fire Sheep",
  status: "published",
  sortOrder: 1
};

export const PUBLIC_2027_EVENTS: CmsEvent[] = [CNY_EXTRAVAGANZA_2027, CNY_COUNTDOWN_2027];

export function mergePublic2027Events(events: CmsEvent[]) {
  const extra = PUBLIC_2027_EVENTS.filter(
    (code) => !events.some((event) => event.id === code.id || event.slug === code.slug)
  );
  return extra.length ? [...extra, ...events] : events;
}

export type PastEventCard = {
  id: string;
  title: string;
  whenLabel: string;
  whereLabel?: string;
  href?: string;
};

export function cebuPressconPastEvent(): PastEventCard {
  return {
    id: CEBU_MEDIA_EVENT.id,
    title: "Cebu press conference, 10 December 2026",
    whenLabel: CEBU_MEDIA_EVENT.whenLabel,
    whereLabel: CEBU_MEDIA_EVENT.whereLabel
  };
}

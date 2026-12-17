import type { CmsEvent } from "@/lib/cms/types";

export type EventBodyBlock =
  | { type: "p"; text: string }
  | { type: "list"; heading?: string; items: string[] }
  | { type: "link"; text: string; href: string };

export type CodeEventPresentation = {
  imageWidth: number;
  imageHeight: number;
  imageAlt: string;
  body: EventBodyBlock[];
};

export const CEBU_CLIENT_EVENT: CmsEvent = {
  id: "cebu-nustar-december-2026",
  title: "Cebu, see you soon! Meet Marites Allen at The Mall at NUSTAR",
  slug: "cebu-nustar-december-2026",
  eyebrow: "Cebu",
  summary:
    "Marites Allen is coming to Cebu. Join her at Handurawan, The Mall at NUSTAR, Cebu, to hear what the Year of the Fire Sheep holds for you in 2027.",
  whenLabel: "10 and 11 December 2026",
  whereLabel: "Handurawan, The Mall at NUSTAR, Cebu",
  startsAt: "2026-12-10T13:00:00+08:00",
  endsAt: "2026-12-11T18:00:00+08:00",
  venue: "Handurawan, The Mall at NUSTAR, Cebu",
  liveUrl: "",
  ctaHref: "",
  ctaLabel: "",
  imageUrl: "/events/cebu-client-invite-2026.jpg",
  tagline: "Your luck in 2027, Year of the Fire Sheep",
  status: "published",
  sortOrder: 1
};

export const CEBU_MEDIA_EVENT: CmsEvent = {
  id: "cebu-nustar-media-gathering-december-2026",
  title: "2027 Year of the Fire Sheep Prognosis: An Exclusive Media Gathering in Cebu",
  slug: "cebu-nustar-media-gathering-december-2026",
  eyebrow: "Media gathering",
  summary:
    "NUSTAR The Mall Cebu and Handurawan proudly present Marites Allen and her 2027 Year of the Fire Sheep Prognosis, an exclusive media gathering covering the Horoscope Guides, Almanac and Feng Shui Planner.",
  whenLabel: "Thursday, 10 December 2026, 3:00 to 4:00 PM",
  whereLabel: "The Mall at NUSTAR, Cebu",
  startsAt: "2026-12-10T15:00:00+08:00",
  endsAt: "2026-12-10T16:00:00+08:00",
  venue: "The Mall at NUSTAR, Cebu",
  liveUrl: "",
  ctaHref: "",
  ctaLabel: "",
  imageUrl: "/events/cebu-media-invite-2026.jpg",
  tagline: "",
  status: "published",
  sortOrder: 2
};

export const CEBU_EVENTS: CmsEvent[] = [CEBU_CLIENT_EVENT, CEBU_MEDIA_EVENT];

export const CODE_EVENT_PRESENTATION: Record<string, CodeEventPresentation> = {
  [CEBU_CLIENT_EVENT.id]: {
    imageWidth: 1500,
    imageHeight: 1875,
    imageAlt:
      "Invitation to meet Marites Allen at Handurawan, The Mall at NUSTAR, Cebu, on 10 and 11 December 2026.",
    body: [
      {
        type: "p",
        text: "Marites Allen is coming to Cebu. Join her at Handurawan, The Mall at NUSTAR, Cebu, to hear what the Year of the Fire Sheep holds for you in 2027."
      },
      {
        type: "list",
        heading: "Meet-up hours",
        items: [
          "10 December 2026: 1:00 to 2:00 PM and 6:00 to 8:00 PM",
          "11 December 2026: 1:00 to 6:00 PM"
        ]
      },
      {
        type: "list",
        heading: "Private 2027 Destiny Readings",
        items: ["10 December: 8:00 to 10:00 PM", "11 December: 10:00 AM to 1:00 PM"]
      },
      { type: "p", text: "Limited 2027 Feng Shui guides and lucky charms will be available." },
      {
        type: "list",
        heading: "Pre-register by text",
        items: ["Kathy: 0948 631 1259", "Emilyn: 0920 950 9390"]
      },
      {
        type: "link",
        text: "See the event post on Facebook",
        href: "https://www.facebook.com/share/p/1e1DmDGWdK/?mibextid=wwXIfr"
      }
    ]
  },
  [CEBU_MEDIA_EVENT.id]: {
    imageWidth: 1500,
    imageHeight: 2666,
    imageAlt:
      "Invitation to the 2027 Year of the Fire Sheep Prognosis media gathering with Marites Allen at The Mall at NUSTAR, Cebu, on 10 December 2026.",
    body: [
      {
        type: "p",
        text: "NUSTAR The Mall Cebu and Handurawan proudly present Marites Allen and her 2027 Year of the Fire Sheep Prognosis, an exclusive media gathering covering the Horoscope Guides, Almanac and Feng Shui Planner."
      },
      {
        type: "list",
        items: [
          "Date: Thursday, 10 December 2026",
          "Time: 3:00 to 4:00 PM",
          "Venue: The Mall at NUSTAR, Cebu",
          "Media RSVP: Dexter Alazas, 0927 059 5171 (venue contact)"
        ]
      }
    ]
  }
};

/**
 * Read-time only. A stored row with the same id or slug is left untouched.
 * Missing rows are placed after the highest existing sortOrder, client meet-up
 * then media gathering, so the pair stays together and other events keep their order.
 */
export function mergeCebuEvents(events: CmsEvent[]) {
  const extra = CEBU_EVENTS.filter(
    (code) => !events.some((event) => event.id === code.id || event.slug === code.slug)
  );
  if (!extra.length) return events;
  const maxSort = events.reduce((max, event) => {
    const sort = Number.isFinite(event.sortOrder) ? event.sortOrder : 0;
    return Math.max(max, sort);
  }, -1);
  let next = maxSort + 1;
  return [...events, ...extra.map((event) => ({ ...event, sortOrder: next++ }))];
}

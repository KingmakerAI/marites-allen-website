import fs from "fs";
import os from "os";
import path from "path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { CEBU_CLIENT_EVENT, CEBU_MEDIA_EVENT, CODE_EVENT_PRESENTATION, mergeCebuEvents } from "./cebu-nustar-2026";
import type { CmsEvent } from "@/lib/cms/types";

function stub(id: string, sortOrder: number): CmsEvent {
  return { ...CEBU_CLIENT_EVENT, id, slug: id, title: id, sortOrder };
}

function sortedIds(events: CmsEvent[]) {
  return mergeCebuEvents(events)
    .slice()
    .sort((a, b) => a.sortOrder - b.sortOrder)
    .map((event) => event.id);
}

describe("cebu nustar december 2026 events", () => {
  it("adds both entries when the CMS has no matching row", () => {
    const merged = mergeCebuEvents([]);
    expect(merged.map((event) => event.id)).toEqual([CEBU_CLIENT_EVENT.id, CEBU_MEDIA_EVENT.id]);
    expect(merged.map((event) => event.sortOrder)).toEqual([0, 1]);
  });

  it("places the pair after existing events, client meet-up first, without reordering them", () => {
    const existing = [stub("later-live", 10), stub("early-live", 1), stub("mid-live", 2)];
    expect(sortedIds(existing)).toEqual([
      "early-live",
      "mid-live",
      "later-live",
      CEBU_CLIENT_EVENT.id,
      CEBU_MEDIA_EVENT.id
    ]);
    const placed = mergeCebuEvents(existing).slice().sort((a, b) => a.sortOrder - b.sortOrder);
    const client = placed.find((event) => event.id === CEBU_CLIENT_EVENT.id);
    const media = placed.find((event) => event.id === CEBU_MEDIA_EVENT.id);
    expect(client?.sortOrder).toBe(11);
    expect(media?.sortOrder).toBe(12);
  });

  it("leaves a stored row with the same id or slug untouched", () => {
    const stored: CmsEvent = { ...CEBU_CLIENT_EVENT, title: "Stored title", sortOrder: 4 };
    const merged = mergeCebuEvents([stored]);
    expect(merged.filter((event) => event.id === CEBU_CLIENT_EVENT.id)).toHaveLength(1);
    expect(merged[0].title).toBe("Stored title");
    expect(merged[0].sortOrder).toBe(4);
    expect(merged[1].id).toBe(CEBU_MEDIA_EVENT.id);
    expect(merged[1].sortOrder).toBe(5);
  });

  it("matches the approved copy", () => {
    const client = CODE_EVENT_PRESENTATION[CEBU_CLIENT_EVENT.id];
    const media = CODE_EVENT_PRESENTATION[CEBU_MEDIA_EVENT.id];
    expect(CEBU_CLIENT_EVENT.title).toBe("Cebu, see you soon! Meet Marites Allen at The Mall at NUSTAR");
    expect(CEBU_CLIENT_EVENT.tagline).toBe("Your 2027 outlook, Year of the Fire Sheep");
    expect(client.imageAlt).toBe(
      "Invitation to meet Marites Allen at Handurawan, The Mall at NUSTAR, Cebu, on 10 and 11 December 2026."
    );
    expect(client.body).toEqual([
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
      { type: "p", text: "Limited 2027 Feng Shui guides and charms will be available." },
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
    ]);
    expect(CEBU_MEDIA_EVENT.title).toBe(
      "2027 Year of the Fire Sheep Prognosis: An Exclusive Media Gathering in Cebu"
    );
    expect(media.imageAlt).toBe(
      "Invitation to the 2027 Year of the Fire Sheep Prognosis media gathering with Marites Allen at The Mall at NUSTAR, Cebu, on 10 December 2026."
    );
    expect(media.body).toEqual([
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
    ]);
  });
});

describe("cebu events in the CMS read path", () => {
  let dir: string;

  beforeEach(() => {
    dir = fs.mkdtempSync(path.join(os.tmpdir(), "ma-cebu-"));
    process.env.CMS_JSON_PATH = path.join(dir, "cms.json");
  });

  afterEach(() => {
    fs.rmSync(dir, { recursive: true, force: true });
    delete process.env.CMS_JSON_PATH;
  });

  it("keeps live events in order and appends the client meet-up then the media gathering", async () => {
    const { listEvents, saveEvent } = await import("../cms/repo");
    const { FIRE_SHEEP_VIP_EVENT } = await import("./fire-sheep-vip");
    await saveEvent(stub("early-live", 1));
    await saveEvent(stub("mid-live", 2));
    await saveEvent(stub("later-live", 10));
    const ids = (await listEvents(true)).map((event) => event.id);
    expect(ids).toEqual([
      "cny-2027-extravaganza",
      FIRE_SHEEP_VIP_EVENT.id,
      "cny-2027-countdown",
      "early-live",
      "mid-live",
      "later-live",
      CEBU_CLIENT_EVENT.id,
      CEBU_MEDIA_EVENT.id
    ]);
  });
});

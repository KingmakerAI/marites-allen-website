import { describe, expect, it } from "vitest";
import { assemblePublishedArticles } from "./media-fixes";
import { recentAppearances, upcomingHomeEvents } from "./home-appearances";
import { homeBooks2027 } from "./home-books";
import { PUBLIC_2027_EVENTS } from "./events/public-2027-events";

describe("homepage appearances and books", () => {
  it("lists recent watch appearances from media data, including ONE News", () => {
    const items = recentAppearances(assemblePublishedArticles([]));
    expect(items.length).toBeGreaterThan(0);
    expect(items.length).toBeLessThanOrEqual(6);
    expect(items.some((item) => item.href === "https://www.youtube.com/watch?v=w51XDp7egeQ")).toBe(true);
    expect(items.some((item) => item.href === "https://www.youtube.com/watch?v=MrLw_IRTuOE")).toBe(true);
    expect(items.every((item) => item.href.startsWith("http"))).toBe(true);
  });

  it("lists the confirmed 2027 events and no invented venues", () => {
    const events = upcomingHomeEvents(PUBLIC_2027_EVENTS, Date.parse("2027-01-02T12:00:00+08:00"));
    expect(events.map((event) => event.id)).toEqual(["cny-2027-extravaganza", "cny-2027-countdown"]);
    expect(events[0]?.whereLabel).toBe("Details to follow");
    expect(events[1]?.whereLabel).toContain("Manila House");
  });

  it("uses Horoscope Guide wording and verified Frigga product links", () => {
    const copy = homeBooks2027();
    expect(copy.guides.name).toContain("Horoscope Guide");
    expect(copy.intro).toContain("Sheep");
    expect(copy.intro).not.toMatch(/Goat|discount|Forecast Guide/i);
    expect(copy.books[0]?.buy[0]?.href).toBe("https://frigga.com.ph/products/marites-allen-feng-shui-almanac-2027");
    expect(copy.guides.signs).toHaveLength(12);
    expect(copy.guides.signs.every((sign) => sign.href.startsWith("https://frigga.com.ph/products/"))).toBe(true);
  });
});

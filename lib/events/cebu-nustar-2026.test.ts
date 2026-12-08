import { describe, expect, it } from "vitest";
import { CEBU_CLIENT_EVENT, CEBU_MEDIA_EVENT, CODE_EVENT_PRESENTATION, mergeCebuEvents } from "./cebu-nustar-2026";
import type { CmsEvent } from "@/lib/cms/types";

describe("cebu nustar december 2026 events", () => {
  it("adds both entries when the CMS has no matching row", () => {
    expect(mergeCebuEvents([]).map((event) => event.id)).toEqual([CEBU_CLIENT_EVENT.id, CEBU_MEDIA_EVENT.id]);
  });

  it("leaves a stored row with the same id or slug untouched", () => {
    const stored: CmsEvent = { ...CEBU_CLIENT_EVENT, title: "Stored title" };
    const merged = mergeCebuEvents([stored]);
    expect(merged.filter((event) => event.id === CEBU_CLIENT_EVENT.id)).toHaveLength(1);
    expect(merged[0].title).toBe("Stored title");
  });

  it("has presentation copy and alt text for both", () => {
    for (const event of [CEBU_CLIENT_EVENT, CEBU_MEDIA_EVENT]) {
      expect(CODE_EVENT_PRESENTATION[event.id].imageAlt.length).toBeGreaterThan(20);
      expect(CODE_EVENT_PRESENTATION[event.id].body.length).toBeGreaterThan(0);
    }
  });
});

import { describe, expect, it } from "vitest";
import { cebuPressconPastEvent, mergePublic2027Events, PUBLIC_2027_EVENTS } from "./public-2027-events";

describe("2027 public events", () => {
  it("adds the January extravaganza and February countdown without inventing a venue for 17 January", () => {
    const merged = mergePublic2027Events([]);
    expect(merged.map((event) => event.id)).toEqual(PUBLIC_2027_EVENTS.map((event) => event.id));
    expect(merged[0]?.whereLabel).toMatch(/details to follow/i);
    expect(merged[1]?.whereLabel).toMatch(/Manila House Private Members Club/);
    expect(cebuPressconPastEvent().whenLabel).toMatch(/10 December 2026/);
  });
});

import { describe, expect, it } from "vitest";
import { LEGACY_PATH_REDIRECTS, repairPublicMediaUrl } from "./legacy-links";

describe("legacy media links", () => {
  it("maps each broken internal path to a working page", () => {
    const sources = LEGACY_PATH_REDIRECTS.map((row) => row.source);
    expect(sources).toContain("/marites-allen-show/");
    expect(sources.filter((source) => source.startsWith("/presss/")).length).toBeGreaterThanOrEqual(5);
    expect(repairPublicMediaUrl("https://maritesallen.com/presss/have-you-got-your-own-dzi/")).toBe("/media");
    expect(repairPublicMediaUrl("https://maritesallen.com/marites-allen-show/", "marites-allen-live-2026-1")).toBe(
      "/articles/marites-allen-live-2026-1"
    );
    expect(repairPublicMediaUrl("https://maritesallen.com/presss/how-to-make-the-most-of-new-lunar-year/")).toBe(
      "/articles/daily-tribune-2025-2"
    );
  });
});

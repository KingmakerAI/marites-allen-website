import { describe, expect, it } from "vitest";
import { pressconGroups, pressconPhotos } from "./presscon";
import {
  ABOUT_PORTRAIT,
  HERO_PORTRAIT,
  MEET_PORTRAIT,
  isBannedPortrait,
  safeAboutPortraitUrl,
  safePortraitUrl
} from "./portraits";

describe("press conference photos", () => {
  it("groups the 60 photos by date, newest first", () => {
    const photos = pressconPhotos();
    const groups = pressconGroups();
    expect(photos).toHaveLength(60);
    expect(groups.map((group) => group.date)).toEqual(["2026-12-10", "2026-11-27", "2026-10-12"]);
    expect(groups[0]?.title).toBe("Cebu media gathering, 10 Dec 2026, Handurawan, The Mall at NUSTAR");
    expect(groups[0]?.photos).toHaveLength(11);
    expect(groups[0]?.photos.every((photo) => photo.credit?.startsWith("Photo:"))).toBe(true);
    expect(groups[1]?.title).toBe("27 Nov 2026, Manila House");
    expect(groups[2]?.title).toBe("12 Oct 2026, SPACES");
    expect(groups.reduce((count, group) => count + group.photos.length, 0)).toBe(60);
  });
});

describe("retired studio portraits", () => {
  it("never returns the banned files", () => {
    expect(isBannedPortrait("/images/zip/marites-1.webp")).toBe(true);
    expect(isBannedPortrait("/images/zip/marites-2.webp")).toBe(true);
    expect(safePortraitUrl("/images/zip/marites-1.webp", HERO_PORTRAIT.src)).toBe(HERO_PORTRAIT.src);
    expect(safePortraitUrl("/images/zip/marites-2.webp", MEET_PORTRAIT.src)).toBe(MEET_PORTRAIT.src);
    expect(safePortraitUrl("", ABOUT_PORTRAIT.src)).toBe(ABOUT_PORTRAIT.src);
    expect(safePortraitUrl("/images/presscon/2026/01_2026-10-12_SPACES.webp", HERO_PORTRAIT.src)).toBe(
      HERO_PORTRAIT.src
    );
    expect(safeAboutPortraitUrl("/images/presscon/2026/30_2026-11-27_ManilaHouse.webp")).toBe(ABOUT_PORTRAIT.src);
    expect(safeAboutPortraitUrl("/images/presscon/2026/16_2026-11-27_ManilaHouse.webp")).toBe(ABOUT_PORTRAIT.src);
    expect(ABOUT_PORTRAIT.src).toBe("/images/presscon/2026/45_2026-11-27_ManilaHouse.webp");
  });
});

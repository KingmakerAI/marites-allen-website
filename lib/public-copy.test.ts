import { describe, expect, it } from "vitest";
import { DESTARA_BADGE_NEW, HERO_NEW, presentHeroHeading, rewritePublicText } from "./public-copy";

describe("public copy", () => {
  it("replaces the luck headline and the Destara beta badge", () => {
    expect(presentHeroHeading("Transform your luck, home & destiny")).toBe(HERO_NEW);
    expect(rewritePublicText("Beta testing now")).toBe(DESTARA_BADGE_NEW);
    expect(rewritePublicText("Year of the Goat")).toBe("Year of the Sheep");
    expect(HERO_NEW).not.toMatch(/luck|cure|guarantee|—|–/);
  });
});

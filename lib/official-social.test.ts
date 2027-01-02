import { describe, expect, it } from "vitest";
import { officialSocialLinks, withOfficialSocial } from "./official-social";

describe("official social links", () => {
  it("lists the five verified accounts and replaces stale stored URLs", () => {
    const links = officialSocialLinks();
    expect(links.map((item) => item.id)).toEqual(["instagram", "facebook", "tiktok", "youtube", "linkedin"]);
    expect(links.find((item) => item.id === "youtube")?.href).toBe("https://www.youtube.com/@maritesallen5966");
    expect(links.find((item) => item.id === "linkedin")?.href).toBe("https://www.linkedin.com/in/marites-allen-1b8a731b");
    const merged = withOfficialSocial([
      { id: "youtube", label: "YouTube", handle: "@MaritesAllen", href: "https://www.youtube.com/@MaritesAllen" },
      { id: "x", label: "X", handle: "@MaritesAllen", href: "https://x.com/MaritesAllen" }
    ]);
    expect(merged.find((item) => item.id === "youtube")?.href).toBe("https://www.youtube.com/@maritesallen5966");
    expect(merged.some((item) => item.id === "x")).toBe(true);
  });
});

import { describe, expect, it } from "vitest";
import {
  ANIMAL_SIGNS,
  DESTARA_URL,
  december2026Section,
  december2026Signs,
  parseDecember2026Signs
} from "./december-2026-signs";

const ORDER = ["Rat", "Ox", "Tiger", "Rabbit", "Dragon", "Snake", "Horse", "Sheep", "Monkey", "Rooster", "Dog", "Boar"];

const APPROVED_LINKS = [
  { label: "Peace & Harmony Pendant", url: "https://frigga.com.ph/products/peace-harmony-pendant" },
  { label: "RAT Horoscope Guide 2027", url: "https://frigga.com.ph/products/rat-horoscope-guide-2027" },
  { label: "Victory & Success Pendant", url: "https://frigga.com.ph/products/victory-banner-pendant" },
  { label: "OX Horoscope Guide 2027", url: "https://frigga.com.ph/products/ox-horoscope-guide-2027" },
  { label: "Affirmation Shawl", url: "https://frigga.com.ph/products/affirmation-shawl-1" },
  { label: "TIGER Horoscope Guide 2027", url: "https://frigga.com.ph/products/tiger-horoscope-guide-2027" },
  { label: "Protection Ring", url: "https://frigga.com.ph/products/protection-ring" },
  { label: "RABBIT Horoscope Guide 2027", url: "https://frigga.com.ph/products/rabbit-horoscope-guide-2027" },
  { label: "Bangle 8 w/ Cut (v2) w/ Hum Ruyi Mantra", url: "https://frigga.com.ph/products/bangle-8-with-cut-r-gold" },
  { label: "DRAGON Horoscope Guide 2027", url: "https://frigga.com.ph/products/dragon-horoscope-guide-2027" },
  { label: "9 Mantra Shawl", url: "https://frigga.com.ph/products/9-mantra-shawl-1" },
  { label: "SNAKE Horoscope Guide 2027", url: "https://frigga.com.ph/products/snake-horoscope-guide-2027" },
  { label: "Medicine Buddha Medallion V2", url: "https://frigga.com.ph/products/medicine-buddha-medallion-v2" },
  { label: "HORSE Horoscope Guide 2027", url: "https://frigga.com.ph/products/horse-horoscope-guide-2027" },
  { label: "Infinity Ring Forever Love & Wealth - Gold", url: "https://frigga.com.ph/products/infinity-ring-forever-love-wealth-gold" },
  { label: "SHEEP Horoscope Guide 2027", url: "https://frigga.com.ph/products/sheep-horoscope-guide-2027" },
  { label: "Evil Eye Bangle with Ultimate Mantra Protection", url: "https://frigga.com.ph/products/evil-eye-bangle-with-ultimate-mantra-protection" },
  { label: "MONKEY Horoscope Guide 2027", url: "https://frigga.com.ph/products/monkey-horoscope-guide-2027" },
  { label: "Harmony Luxe Scarf", url: "https://frigga.com.ph/products/9-mantra-silk-scarf" },
  { label: "ROOSTER Horoscope Guide 2027", url: "https://frigga.com.ph/products/rooster-horoscope-guide-2027" },
  { label: "Prosperity Abacus Ring", url: "https://frigga.com.ph/products/abacus-ring-1" },
  { label: "DOG Horoscope Guide 2027", url: "https://frigga.com.ph/products/dog-horoscope-guide-2027" },
  { label: "Forever Wealth Bangle with 8 Mantras", url: "https://frigga.com.ph/products/forever-wealth-bangle-with-8-mantras" },
  { label: "BOAR Horoscope Guide 2027", url: "https://frigga.com.ph/products/boar-horoscope-guide-2027" }
];

type EditableSection = {
  eyebrow: string;
  title: string;
  intro: string[];
  closing: string[];
  signs: Array<Record<string, unknown>>;
};

function editableSection(): EditableSection {
  return structuredClone(december2026Section()) as unknown as EditableSection;
}

describe("December 2026 twelve animal signs", () => {
  it("lists all twelve signs in zodiac order", () => {
    const signs = december2026Signs();
    expect(signs).toHaveLength(12);
    expect(signs.map((sign) => sign.sign)).toEqual(ORDER);
    expect(ANIMAL_SIGNS).toEqual(ORDER);
  });

  it("uses Sheep and Boar, never Goat or Pig", () => {
    const names = december2026Signs().map((sign) => sign.sign);
    expect(names[7]).toBe("Sheep");
    expect(names[11]).toBe("Boar");
    expect(names.join(" ")).not.toMatch(/\bGoat\b|\bPig\b/);
    expect(december2026Signs().map((sign) => sign.slug)).toEqual([
      "rat",
      "ox",
      "tiger",
      "rabbit",
      "dragon",
      "snake",
      "horse",
      "sheep",
      "monkey",
      "rooster",
      "dog",
      "boar"
    ]);
  });

  it("keeps the approved copy, star lines, and all 24 FRIGGA PH product links", () => {
    const section = december2026Section();
    expect(section.title).toBe("December 2026 Monthly Horoscope — 12 Animal Signs");
    expect(section.eyebrow).toBe("December 2026");
    expect(section.intro[0]).toContain("Dec 7, 2026 – Jan 5, 2027");
    expect(section.intro[1]).toContain("Apple App Store coming soon");
    expect(section.intro.join(" ")).not.toMatch(/app store is live/i);
    expect(section.closing).toHaveLength(3);

    const links = APPROVED_LINKS;
    expect(links).toHaveLength(24);
    expect(new Set(links.map((link) => link.url)).size).toBe(24);

    section.signs.forEach((sign, index) => {
      const expected = links.slice(index * 2, index * 2 + 2);
      expect(sign.slug).toBe(sign.sign.toLowerCase());
      expect(sign.birthYears).toMatch(/^\d{4}(?:, \d{4})+$/);
      expect(sign.starCombo).toMatch(/\bStar\b/);
      expect(sign.forecast.length).toBeGreaterThan(0);
      expect(sign.forecast.every((paragraph) => paragraph.trim().length > 0 && !paragraph.includes("]("))).toBe(true);
      expect(sign.tip).toEqual(expect.any(String));
      expect(sign.tip).not.toMatch(/\]\(https?:/);
      expect(sign.artwork).toBeNull();
      expect(sign.friggaLinks).toEqual(expected);
      expect(sign.tip).toContain(expected[0]?.label);
      expect(sign.tip).toContain(expected[1]?.label);
      expect(sign.destaraUrl).toBe(DESTARA_URL);
      expect(sign.destaraUrl).toBe("https://destara.app");
      expect(sign.destaraLabel).toBe("Open Destara");
      expect(sign.destaraLabel).not.toMatch(/app\s*store/i);
    });

    const rat = section.signs[0];
    expect(rat?.starCombo).toBe("North · Year Star 6 (Heaven Luck) & Month Star 3 (Quarrelsome Star)");
    expect(rat?.forecast[0]).toMatch(/^Tensions may rise this month/);
    const sheep = section.signs[7];
    expect(sheep?.sign).toBe("Sheep");
    expect(sheep?.friggaLinks[1]?.label).toBe("SHEEP Horoscope Guide 2027");
    const boar = section.signs[11];
    expect(boar?.sign).toBe("Boar");
    expect(boar?.starCombo).toContain("Sum of 10");
    expect(boar?.friggaLinks[0]?.url).toBe("https://frigga.com.ph/products/forever-wealth-bangle-with-8-mantras");
  });

  it("rejects Goat, a short list, and a broken forecast", () => {
    const goat = editableSection();
    goat.signs[7] = { ...goat.signs[7], sign: "Goat", slug: "goat" };
    expect(() => parseDecember2026Signs(goat)).toThrow(/Sheep/);

    const pig = editableSection();
    pig.signs[11] = { ...pig.signs[11], sign: "Pig", slug: "pig" };
    expect(() => parseDecember2026Signs(pig)).toThrow(/Boar/);

    const short = editableSection();
    short.signs = short.signs.slice(0, 11);
    expect(() => parseDecember2026Signs(short)).toThrow(/expected 12 signs/);

    const emptyForecast = editableSection();
    emptyForecast.signs[0] = { ...emptyForecast.signs[0], forecast: [] };
    expect(() => parseDecember2026Signs(emptyForecast)).toThrow(/forecast/);

    const swapped = editableSection();
    const rat = swapped.signs[0];
    swapped.signs[0] = swapped.signs[1];
    swapped.signs[1] = rat;
    expect(() => parseDecember2026Signs(swapped)).toThrow(/must be Rat/);
  });

  it("accepts an art card and rejects a card or label that breaks the slot", () => {
    const withArt = editableSection();
    withArt.signs[0] = {
      ...withArt.signs[0],
      artwork: { src: "/images/december-2026/rat.webp", alt: "Rat art card for December 2026" }
    };
    expect(parseDecember2026Signs(withArt).signs[0]?.artwork).toEqual({
      src: "/images/december-2026/rat.webp",
      alt: "Rat art card for December 2026"
    });

    const remote = editableSection();
    remote.signs[1] = {
      ...remote.signs[1],
      artwork: { src: "https://example.com/ox.webp", alt: "Ox art card" }
    };
    expect(parseDecember2026Signs(remote).signs[1]?.artwork?.src).toBe("https://example.com/ox.webp");

    const missingAlt = editableSection();
    missingAlt.signs[0] = { ...missingAlt.signs[0], artwork: { src: "/images/december-2026/rat.webp" } };
    expect(() => parseDecember2026Signs(missingAlt)).toThrow(/alt/);

    const appStore = editableSection();
    appStore.signs[3] = { ...appStore.signs[3], destaraLabel: "Download on the App Store" };
    expect(() => parseDecember2026Signs(appStore)).toThrow(/App Store/);
  });
});

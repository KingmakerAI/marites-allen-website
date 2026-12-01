import { describe, expect, it } from "vitest";
import {
  ANIMAL_SIGNS,
  DESTARA_URL,
  FRIGGA_URL,
  december2026Section,
  december2026Signs,
  parseDecember2026Signs
} from "./december-2026-signs";

const ORDER = ["Rat", "Ox", "Tiger", "Rabbit", "Dragon", "Snake", "Horse", "Sheep", "Monkey", "Rooster", "Dog", "Boar"];

type EditableSection = {
  eyebrow: string;
  title: string;
  intro: string;
  signs: Array<Record<string, unknown>>;
};

function editableSection(): EditableSection {
  return structuredClone(december2026Section()) as EditableSection;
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

  it("keeps a valid record shape with staging placeholders and the approved links", () => {
    const section = december2026Section();
    expect(section.title).toBe("December 2026 Monthly Horoscope — 12 Animal Signs");
    expect(section.eyebrow).toBe("December 2026");
    expect(section.intro.length).toBeGreaterThan(0);

    for (const sign of section.signs) {
      expect(sign.slug).toBe(sign.sign.toLowerCase());
      expect(sign.forecast.length).toBeGreaterThan(0);
      expect(sign.forecast.every((paragraph) => paragraph.trim().length > 0)).toBe(true);
      expect(sign.forecast[0]).toBe(
        `Awaiting Goddess-approved December 2026 website forecast copy for ${sign.sign}.`
      );
      expect(sign.forecast.join(" ")).not.toMatch(/\b(luck|lucky|auspicious|wealth star|star \d)\b/i);
      expect(sign.tip).toBe("Awaiting approved tip.");
      expect(sign.starCombo).toBe("Awaiting approved star combination.");
      expect(sign.artwork).toBeNull();
      expect(sign.friggaUrl).toBe(FRIGGA_URL);
      expect(sign.friggaUrl).toBe("https://www.frigga.com.ph");
      expect(sign.friggaLabel).toBe("Visit FRIGGA PH");
      expect(sign.destaraUrl).toBe(DESTARA_URL);
      expect(sign.destaraUrl).toBe("https://destara.app");
      expect(sign.destaraLabel).toBe("Open Destara");
      expect(`${sign.friggaLabel} ${sign.destaraLabel}`).not.toMatch(/app\s*store/i);
    }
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

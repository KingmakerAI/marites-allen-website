const HERO_OLD = "Transform your luck, home & destiny";
export const HERO_NEW = "Feng Shui guidance for your home, work and the year ahead";
export const DESTARA_BADGE_NEW = "Live on destara.app and Google Play. App Store coming soon.";

const PHRASE_REPLACEMENTS: Array<[RegExp, string]> = [
  [/Transform your luck, home & destiny/gi, HERO_NEW],
  [/Transform your luck, home and destiny/gi, HERO_NEW],
  [/Beta testing now/gi, DESTARA_BADGE_NEW],
  [/\bYear of the Goat\b/g, "Year of the Sheep"],
  [/\byear of the Goat\b/g, "year of the Sheep"],
  [/\bGoat\b/g, "Sheep"],
  [/Lucky directions, colors & dates/gi, "Favourable directions, colours and dates"],
  [/Cure & placement recommendations/gi, "Placement recommendations"],
  [/Tailored Feng Shui cures and recommendations/gi, "Tailored Feng Shui recommendations"],
  [/Recommended cures and enhancers/gi, "Recommended placements and enhancers"],
  [/metal cures/gi, "metal pieces"],
  [/peace-and-harmony cures/gi, "peace and harmony adjustments"],
  [/Each collection targets a specific area of luck/gi, "Each collection is chosen for a specific area of life"],
  [/lucky fashion/gi, "fashion"],
  [/Shop your lucky items for the year/gi, "Shop Frigga pieces for the year"],
  [/Know what the day favors for luck, timing and decisions\./gi, "Know what the day favours for timing and decisions."],
  [/Office, premises, launch timing and business luck\./gi, "Office, premises, launch timing and business decisions."],
  [/social luck this year/gi, "social connections this year"],
  [/your lucky sectors/gi, "your favourable sectors"],
  [/consolidate luck and build steady, protected abundance/gi, "consolidate gains and build steady progress"],
  [/protect your energy/gi, "steady your energy"],
  [/your lucky months, colors and directions/gi, "your favourable months, colours and directions"],
  [/Limited 2027 Feng Shui guides and lucky charms will be available\./gi, "Limited 2027 Feng Shui guides and charms will be available."],
  [/Your luck in 2027, Year of the Fire Sheep/gi, "Your 2027 outlook, Year of the Fire Sheep"],
  [/^Protection$/g, "Safekeeping"],
  [/Shields, rhino and elephant charms to deflect harm\./gi, "Shields, rhino and elephant charms for daily wear."],
  [/Wu Lou, Medicine Buddha and metal cures\./gi, "Wu Lou, Medicine Buddha and metal pieces."],
  [/Each collection targets a specific area of luck, chosen to match your chart and the year's energies\./gi, "Each collection is chosen for a specific area of life, to match your chart and the year ahead."]
];

/** Site-authored wording only. Quoted press headlines are left unchanged by callers. */
export function rewritePublicText(value: string) {
  let next = value;
  for (const [pattern, replacement] of PHRASE_REPLACEMENTS) {
    next = next.replace(pattern, replacement);
  }
  return next;
}

export function rewritePublicValue<T>(value: T): T {
  if (typeof value === "string") return rewritePublicText(value) as T;
  if (Array.isArray(value)) return value.map((item) => rewritePublicValue(item)) as T;
  if (value && typeof value === "object") {
    const next: Record<string, unknown> = {};
    for (const [key, item] of Object.entries(value as Record<string, unknown>)) {
      next[key] = rewritePublicValue(item);
    }
    return next as T;
  }
  return value;
}

export function presentHeroHeading(heading: string | undefined) {
  const current = (heading || "").trim();
  if (!current || current === HERO_OLD || /transform your luck/i.test(current)) return HERO_NEW;
  return rewritePublicText(current);
}

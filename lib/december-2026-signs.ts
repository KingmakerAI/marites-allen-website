import raw from "@/data/december-2026-signs.json";

export const ANIMAL_SIGNS = [
  "Rat",
  "Ox",
  "Tiger",
  "Rabbit",
  "Dragon",
  "Snake",
  "Horse",
  "Sheep",
  "Monkey",
  "Rooster",
  "Dog",
  "Boar"
] as const;

export type AnimalSignName = (typeof ANIMAL_SIGNS)[number];

export const DESTARA_URL = "https://destara.app";
export const FRIGGA_PRODUCT_HOST = "frigga.com.ph";

export type SignArtwork = {
  src: string;
  alt: string;
};

export type FriggaProductLink = {
  label: string;
  url: string;
};

export type December2026Sign = {
  sign: AnimalSignName;
  slug: string;
  birthYears: string;
  starCombo?: string;
  artwork: SignArtwork | null;
  forecast: string[];
  tip?: string;
  friggaLinks: FriggaProductLink[];
  destaraUrl: string;
  destaraLabel: string;
};

export type December2026Section = {
  eyebrow: string;
  title: string;
  intro: string[];
  closing: string[];
  signs: December2026Sign[];
};

const FORBIDDEN_SIGN = /\b(Goat|Pig)\b/;
const APP_STORE_CLAIM = /app\s*store/i;

function fail(message: string): never {
  throw new Error(`December 2026 signs: ${message}`);
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function requiredString(value: unknown, label: string) {
  if (typeof value !== "string" || value.trim() === "") fail(`${label} must be a non-empty string.`);
  return value.trim();
}

function optionalString(value: unknown, label: string) {
  if (value == null || value === "") return undefined;
  if (typeof value !== "string") fail(`${label} must be a string when present.`);
  const trimmed = value.trim();
  return trimmed === "" ? undefined : trimmed;
}

function parseArtwork(value: unknown, sign: string): SignArtwork | null {
  if (value == null) return null;
  if (!isRecord(value)) fail(`${sign} artwork must be an object with src and alt, or null.`);
  const src = requiredString(value.src, `${sign} artwork src`);
  const alt = requiredString(value.alt, `${sign} artwork alt`);
  if (!src.startsWith("/") && !src.startsWith("https://")) {
    fail(`${sign} artwork src must be a site path or an https URL.`);
  }
  return { src, alt };
}

function isFriggaProductUrl(value: string) {
  try {
    const url = new URL(value);
    return (
      url.protocol === "https:" &&
      url.hostname === FRIGGA_PRODUCT_HOST &&
      url.pathname.startsWith("/products/") &&
      url.pathname.length > "/products/".length
    );
  } catch {
    return false;
  }
}

function parseParagraphs(value: unknown, label: string) {
  if (!Array.isArray(value) || value.length === 0) fail(`${label} must be an array of paragraphs.`);
  return value.map((paragraph, index) => requiredString(paragraph, `${label} paragraph ${index + 1}`));
}

function parseFriggaLinks(value: unknown, sign: string): FriggaProductLink[] {
  if (!Array.isArray(value) || value.length !== 2) fail(`${sign} must include exactly two FRIGGA PH product links.`);
  return value.map((item, index) => {
    if (!isRecord(item)) fail(`${sign} product link ${index + 1} must be an object.`);
    const label = requiredString(item.label, `${sign} product link ${index + 1} label`);
    const url = requiredString(item.url, `${sign} product link ${index + 1} url`);
    if (APP_STORE_CLAIM.test(label)) fail(`${sign} product labels must not claim the Apple App Store is live.`);
    if (!isFriggaProductUrl(url)) fail(`${sign} product link ${index + 1} must be an https://frigga.com.ph/products/ URL.`);
    return { label, url };
  });
}

function parseSign(value: unknown, index: number): December2026Sign {
  if (!isRecord(value)) fail(`sign ${index + 1} must be an object.`);
  const expected = ANIMAL_SIGNS[index];
  if (!expected) fail(`sign ${index + 1} is outside the twelve-sign order.`);
  const sign = requiredString(value.sign, `sign ${index + 1} name`);
  if (FORBIDDEN_SIGN.test(sign)) fail(`use Sheep and Boar, never Goat or Pig (received ${sign}).`);
  if (sign !== expected) fail(`sign ${index + 1} must be ${expected}, received ${sign}.`);
  const slug = requiredString(value.slug, `${sign} slug`);
  if (slug !== expected.toLowerCase()) fail(`${sign} slug must be ${expected.toLowerCase()}.`);
  const forecast = parseParagraphs(value.forecast, `${sign} forecast`);
  const destaraLabel = requiredString(value.destaraLabel, `${sign} destaraLabel`);
  if (APP_STORE_CLAIM.test(destaraLabel)) fail(`${sign} labels must not claim the Apple App Store is live.`);
  const destaraUrl = requiredString(value.destaraUrl, `${sign} destaraUrl`);
  if (destaraUrl !== DESTARA_URL) fail(`${sign} destaraUrl must be ${DESTARA_URL}.`);
  return {
    sign: expected,
    slug,
    birthYears: requiredString(value.birthYears, `${sign} birthYears`),
    starCombo: optionalString(value.starCombo, `${sign} starCombo`),
    artwork: parseArtwork(value.artwork, sign),
    forecast,
    tip: optionalString(value.tip, `${sign} tip`),
    friggaLinks: parseFriggaLinks(value.friggaLinks, sign),
    destaraUrl,
    destaraLabel
  };
}

export function parseDecember2026Signs(input: unknown): December2026Section {
  if (!isRecord(input)) fail("file must be an object.");
  const eyebrow = requiredString(input.eyebrow, "eyebrow");
  const title = requiredString(input.title, "title");
  const intro = parseParagraphs(input.intro, "intro");
  const closing = Array.isArray(input.closing) ? parseParagraphs(input.closing, "closing") : [];
  if (!Array.isArray(input.signs)) fail("signs must be an array.");
  if (input.signs.length !== ANIMAL_SIGNS.length) {
    fail(`expected ${ANIMAL_SIGNS.length} signs, received ${input.signs.length}.`);
  }
  const signs = input.signs.map((item, index) => parseSign(item, index));
  return { eyebrow, title, intro, closing, signs };
}

const section = parseDecember2026Signs(raw);

export function december2026Section() {
  return section;
}

export function december2026Signs() {
  return section.signs;
}

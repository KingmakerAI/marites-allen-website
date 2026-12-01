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

export const FRIGGA_URL = "https://www.frigga.com.ph";
export const DESTARA_URL = "https://destara.app";

export type SignArtwork = {
  src: string;
  alt: string;
};

export type December2026Sign = {
  sign: AnimalSignName;
  slug: string;
  starCombo?: string;
  artwork: SignArtwork | null;
  forecast: string[];
  tip?: string;
  friggaUrl: string;
  friggaLabel: string;
  destaraUrl: string;
  destaraLabel: string;
};

export type December2026Section = {
  eyebrow: string;
  title: string;
  intro: string;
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

function parseSign(value: unknown, index: number): December2026Sign {
  if (!isRecord(value)) fail(`sign ${index + 1} must be an object.`);
  const expected = ANIMAL_SIGNS[index];
  if (!expected) fail(`sign ${index + 1} is outside the twelve-sign order.`);
  const sign = requiredString(value.sign, `sign ${index + 1} name`);
  if (FORBIDDEN_SIGN.test(sign)) fail(`use Sheep and Boar, never Goat or Pig (received ${sign}).`);
  if (sign !== expected) fail(`sign ${index + 1} must be ${expected}, received ${sign}.`);
  const slug = requiredString(value.slug, `${sign} slug`);
  if (slug !== expected.toLowerCase()) fail(`${sign} slug must be ${expected.toLowerCase()}.`);
  if (!Array.isArray(value.forecast) || value.forecast.length === 0) {
    fail(`${sign} forecast must be an array of paragraphs.`);
  }
  const forecast = value.forecast.map((paragraph, paragraphIndex) =>
    requiredString(paragraph, `${sign} forecast paragraph ${paragraphIndex + 1}`)
  );
  const friggaLabel = requiredString(value.friggaLabel, `${sign} friggaLabel`);
  const destaraLabel = requiredString(value.destaraLabel, `${sign} destaraLabel`);
  if (APP_STORE_CLAIM.test(`${friggaLabel} ${destaraLabel}`)) {
    fail(`${sign} labels must not claim the Apple App Store is live.`);
  }
  const friggaUrl = requiredString(value.friggaUrl, `${sign} friggaUrl`);
  const destaraUrl = requiredString(value.destaraUrl, `${sign} destaraUrl`);
  if (friggaUrl !== FRIGGA_URL) fail(`${sign} friggaUrl must be ${FRIGGA_URL}.`);
  if (destaraUrl !== DESTARA_URL) fail(`${sign} destaraUrl must be ${DESTARA_URL}.`);
  return {
    sign: expected,
    slug,
    starCombo: optionalString(value.starCombo, `${sign} starCombo`),
    artwork: parseArtwork(value.artwork, sign),
    forecast,
    tip: optionalString(value.tip, `${sign} tip`),
    friggaUrl,
    friggaLabel,
    destaraUrl,
    destaraLabel
  };
}

export function parseDecember2026Signs(input: unknown): December2026Section {
  if (!isRecord(input)) fail("file must be an object.");
  const eyebrow = requiredString(input.eyebrow, "eyebrow");
  const title = requiredString(input.title, "title");
  const intro = requiredString(input.intro, "intro");
  if (!Array.isArray(input.signs)) fail("signs must be an array.");
  if (input.signs.length !== ANIMAL_SIGNS.length) {
    fail(`expected ${ANIMAL_SIGNS.length} signs, received ${input.signs.length}.`);
  }
  const signs = input.signs.map((item, index) => parseSign(item, index));
  return { eyebrow, title, intro, signs };
}

const section = parseDecember2026Signs(raw);

export function december2026Section() {
  return section;
}

export function december2026Signs() {
  return section.signs;
}

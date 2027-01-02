/** Press-conference portraits that replace the retired studio files. */
export const HERO_PORTRAIT = {
  src: "/images/presscon/2026/01_2026-10-12_SPACES.webp",
  alt: "Marites Allen stands in a red lace dress with her hands on her hips and a composed expression."
} as const;

export const MEET_PORTRAIT = {
  src: "/images/presscon/2026/45_2026-11-27_ManilaHouse.webp",
  alt: "Marites Allen smiles by the gold Christmas tree with her hands in front of her."
} as const;

export const ABOUT_PORTRAIT = {
  src: "/images/presscon/2026/16_2026-11-27_ManilaHouse.webp",
  alt: "Marites Allen smiles while speaking into a microphone in front of The 60-Year Return screen.",
  objectPosition: "28% 18%"
} as const;

/** Previous About portrait, replaced after review. */
export const RETIRED_ABOUT_PORTRAIT = "/images/presscon/2026/30_2026-11-27_ManilaHouse.webp";

const BANNED_PORTRAIT = /\/images\/zip\/marites-[12]\.webp(?:$|[?#])/i;

export function isBannedPortrait(url?: string | null) {
  return Boolean(url && BANNED_PORTRAIT.test(url.trim()));
}

/** Keep a saved CMS URL unless it still points at a retired studio portrait. */
export function safePortraitUrl(url: string | undefined | null, fallback: string) {
  const value = (url || "").trim();
  if (!value || isBannedPortrait(value)) return fallback;
  return value;
}

/** About uses the press-conference portrait, including when CMS still stores the earlier choice. */
export function safeAboutPortraitUrl(url: string | undefined | null) {
  const value = safePortraitUrl(url, ABOUT_PORTRAIT.src);
  if (value === RETIRED_ABOUT_PORTRAIT || value.endsWith(RETIRED_ABOUT_PORTRAIT)) return ABOUT_PORTRAIT.src;
  return value;
}

import { SOCIAL_LINKS } from "@/lib/site-data";

const OFFICIAL_IDS = ["instagram", "facebook", "tiktok", "youtube", "linkedin"] as const;

export type OfficialSocial = {
  id: (typeof OFFICIAL_IDS)[number];
  label: string;
  handle: string;
  href: string;
};

export function officialSocialLinks(): OfficialSocial[] {
  return OFFICIAL_IDS.map((id) => {
    const row = SOCIAL_LINKS.find((item) => item.id === id);
    if (!row) throw new Error(`Missing official social link: ${id}`);
    return { id, label: row.label, handle: row.handle, href: row.href };
  });
}

/** Keep stored CMS rows, but serve the verified official URLs for the five public accounts. */
export function withOfficialSocial<T extends { id: string; label: string; handle: string; href: string }>(rows: T[] | undefined): T[] {
  const official = officialSocialLinks();
  const extras = (rows || []).filter((row) => !OFFICIAL_IDS.includes(row.id as (typeof OFFICIAL_IDS)[number]));
  return [...official, ...extras] as T[];
}

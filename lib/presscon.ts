import photos from "@/data/presscon-2026.json";

export type PressconPhoto = {
  file: string;
  thumb: string;
  date: string;
  venue: string;
  event: string;
  alt: string;
  credit?: string;
};

export type PressconGroup = {
  date: string;
  id: string;
  title: string;
  photos: PressconPhoto[];
};

const GROUP_TITLES: Record<string, string> = {
  "2026-12-10": "Cebu media gathering, 10 Dec 2026, Handurawan, The Mall at NUSTAR",
  "2026-11-27": "27 Nov 2026, Manila House",
  "2026-10-12": "12 Oct 2026, SPACES"
};

export function pressconPhotos(): PressconPhoto[] {
  return photos as PressconPhoto[];
}

export function pressconGroups(): PressconGroup[] {
  const byDate = new Map<string, PressconPhoto[]>();
  for (const photo of pressconPhotos()) {
    const list = byDate.get(photo.date) || [];
    list.push(photo);
    byDate.set(photo.date, list);
  }
  return [...byDate.entries()]
    .sort((a, b) => b[0].localeCompare(a[0]))
    .map(([date, items]) => ({
      date,
      id: `presscon-${date}`,
      title: GROUP_TITLES[date] || items[0]?.event || date,
      photos: items
    }));
}

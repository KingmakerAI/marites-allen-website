export type DatedStory = {
  year: number;
  m: number;
  day?: number;
  month?: string;
  outlet: string;
  kind?: string;
};

const SHORT_MONTHS: Record<string, number> = {
  Jan: 1,
  Feb: 2,
  Mar: 3,
  Apr: 4,
  May: 5,
  Jun: 6,
  Jul: 7,
  Aug: 8,
  Sep: 9,
  Oct: 10,
  Nov: 11,
  Dec: 12
};

/** Sort key from the publication label when it includes a year, otherwise the filing year and month. */
export function publicationSortValue(item: { year: number; m: number; day?: number; month?: string }) {
  const label = item.month || "";
  const withDay = label.match(/^(\d{1,2})\s+([A-Za-z]{3})\s+(\d{4})$/);
  if (withDay) {
    const month = SHORT_MONTHS[withDay[2]] || 0;
    return Number(withDay[3]) * 10000 + month * 100 + Number(withDay[1]);
  }
  const monthYear = label.match(/^([A-Za-z]{3})\s+(\d{4})$/);
  if (monthYear) {
    const month = SHORT_MONTHS[monthYear[1]] || item.m || 0;
    return Number(monthYear[2]) * 10000 + month * 100;
  }
  return item.year * 10000 + (item.m || 0) * 100 + (item.day || 0);
}

/** Newest press or television story. Video-library rows do not take the Latest slot. */
export function pickLatestStory<T extends DatedStory>(items: T[]): T | null {
  const stories = items.filter((item) => item.kind !== "video");
  return (
    [...stories].sort(
      (a, b) => publicationSortValue(b) - publicationSortValue(a) || a.outlet.localeCompare(b.outlet)
    )[0] || null
  );
}

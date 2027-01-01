import data from "@/data/vietnam-reposts.json";
import { normalizeStoryUrl } from "@/lib/forecast-archive";

export type VietnamRepost = {
  url: string;
  title: string;
  language: string;
  originalUrl: string;
  slug: string;
};

type RepostFile = {
  originals: string[];
  reposts: VietnamRepost[];
  languages: string[];
  languageCounts: Record<string, number>;
};

const file = data as RepostFile;

export function vietnamReposts() {
  return file.reposts;
}

export function vietnamRepostLanguages() {
  return file.languages;
}

export function vietnamRepostSummary() {
  return {
    repostCount: file.reposts.length,
    languageCount: file.languages.length,
    languages: file.languages,
    originalCount: new Set(file.reposts.map((item) => item.originalUrl)).size
  };
}

function postId(url: string) {
  const match = normalizeStoryUrl(url).match(/post(\d+)/);
  return match ? match[1] : "";
}

export function repostsForOriginal(url: string) {
  const id = postId(url);
  if (!id) return [];
  return file.reposts.filter((item) => postId(item.originalUrl) === id);
}

export function originalsMissingFrom(urls: string[]) {
  const present = new Set(urls.map(postId).filter(Boolean));
  return file.originals.filter((url) => !present.has(postId(url)));
}

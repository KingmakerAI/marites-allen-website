import type { Article } from "@/lib/cms/types";
import { normalizeStoryTitle, normalizeStoryUrl } from "@/lib/forecast-archive";

/**
 * Year of the Fire Sheep coverage. The Media card title is the story title,
 * which is stored from the short summary, so `title` is the source headline
 * and the summary is set to that same headline.
 * Dates are the publication dates taken from the source pages.
 */
export type CoverageRow = {
  id: string;
  outlet: string;
  author: string;
  title: string;
  url: string;
  /** Publication date, YYYY-MM-DD. */
  iso: string;
  /** Filing year on /media. 2026 is the Fire Horse year; 2027 is Fire Sheep. */
  year: number;
  watch?: boolean;
  /** Also list under the 27 November 2026 press conference. */
  nov27?: boolean;
  /** Local press photo shown on the Media card. */
  imageUrl?: string;
};

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export const DESTARA_URL =
  "https://www.manilatimes.net/2026/02/17/supplements/destara-ai-a-long-planned-destiny-app-bridging-ancient-wisdom-and-modern-technology/2278757";
export const DESTARA_TITLE = "Destara AI: A long-planned Destiny App, bridging ancient wisdom and modern technology";

export const ABS_CBN_URL =
  "https://www.abs-cbn.com/lifestyle/people-culture-events/2026/11/28/year-of-the-fire-sheep-feng-shui-queen-marites-allen-reveals-luckiest-zodiac-signs-for-2027-1603";

const EARTH_VIDEO = "https://www.youtube.com/watch?v=jR7bMvPyq6g";
const KUMAGCOW_VIDEO = "https://www.youtube.com/watch?v=v_wBzPtDp_o";
const ROMANIA_VIDEO = "https://www.facebook.com/MaritesAllen168/videos/1134585128907662";

/** Placeholders in the forecast archive whose links are now known. */
export const FORECAST_LINK_FIXES: { title: string; url: string; date?: string }[] = [
  {
    title: "2027 Year of the Fire Sheep Forecast by Feng Shui Queen Marites Allen",
    url: EARTH_VIDEO,
    date: "2026-10-17"
  },
  {
    title: "YEAR OF THE FIRE SHEEP by MARITES ALLEN Press Conference",
    url: KUMAGCOW_VIDEO,
    date: "2026-10-12"
  },
  {
    title: "Hello from Romania folks! Attending our annual International Feng Shui convention",
    url: ROMANIA_VIDEO
  }
];

/** Fuller publication dates for stories already in the archive. */
const ARCHIVE_DATES: Record<string, string> = {
  "https://www.earthlingorgeous.com/2026/10/2027-year-of-the-fire-sheep.html": "2026-10-17",
  "https://www.raindeocampo.com/2026/10/15/2027-feng-shui-outlook-what-the-year-of-the-fire-sheep-means-for-your-career-love-and-finances/":
    "2026-10-15",
  "https://www.gmanetwork.com/lifestyle/news/28224/marites-allen-shares-feng-shui-forecast-for-2027-what-the-12-animal-signs-can-expect/photo":
    "2026-10-17",
  "https://www.kumagcow.com/2026/10/marites-allen-shows-essentials-for-year.html": "2026-10-13",
  "https://manilastandard.net/lifestyle/314816206/fire-sheep-to-shake-things-up.html": "2026-11-09",
  [EARTH_VIDEO]: "2026-10-17",
  [KUMAGCOW_VIDEO]: "2026-10-12"
};

export function displayDateFromIso(iso: string) {
  const [year, month, day] = iso.split("-");
  const name = MONTHS[Number(month) - 1] || month || "";
  if (!year) return iso;
  if (!day) return `${name} ${year}`;
  return `${Number(day)} ${name} ${year}`;
}

export function monthFromIso(iso: string) {
  return Number(iso.split("-")[1]) || 1;
}

function row(
  partial: Omit<CoverageRow, "year"> & { year?: number }
): CoverageRow {
  return { year: 2027, ...partial };
}

export const FIRE_SHEEP_COVERAGE: CoverageRow[] = [
  row({
    id: "coverage-earthlingorgeous-video-2027",
    outlet: "YouTube (Earthlingorgeous)",
    author: "Earth Rullan",
    title: "2027 Year of the Fire Sheep Forecast by Feng Shui Queen Marites Allen",
    url: EARTH_VIDEO,
    iso: "2026-10-17",
    watch: true
  }),
  row({
    id: "coverage-kumagcow-video-2027",
    outlet: "Kumagcow (YouTube)",
    author: "kumagcow",
    title: "YEAR OF THE FIRE SHEEP by MARITES ALLEN Press Conference",
    url: KUMAGCOW_VIDEO,
    iso: "2026-10-12",
    watch: true
  }),
  row({
    id: "coverage-earthlingorgeous-2027",
    outlet: "Earthlingorgeous",
    author: "Earth Rullan",
    title: "2027 Year Of The Fire Sheep: Which Chinese Zodiac Signs Could Attract Wealth, Love And Success",
    url: "https://www.earthlingorgeous.com/2026/10/2027-year-of-the-fire-sheep.html",
    iso: "2026-10-17"
  }),
  row({
    id: "coverage-erica-yub-2027",
    outlet: "Erica Yub",
    author: "Erica Yub",
    title:
      "What the Year of the Fire Sheep 2027 Could Bring: Marites Allen Reveals Feng Shui Forecasts, Lucky Directions and DESTARA",
    url: "https://www.ericayub.com/2026/10/what-year-of-fire-sheep-2027-could.html",
    iso: "2026-10"
  }),
  row({
    id: "coverage-gma-2027",
    outlet: "GMA Network",
    author: "Nherz Almo",
    title: "Marites Allen shares Feng Shui forecast for 2027: What the 12 animal signs can expect",
    url: "https://www.gmanetwork.com/lifestyle/news/28224/marites-allen-shares-feng-shui-forecast-for-2027-what-the-12-animal-signs-can-expect/photo",
    iso: "2026-10-17"
  }),
  row({
    id: "coverage-kumagcow-2027",
    outlet: "Kumagcow",
    author: "John Bueno",
    title: "Marites Allen shows essentials for the Year of the Fire Sheep 2027",
    url: "https://www.kumagcow.com/2026/10/marites-allen-shows-essentials-for-year.html",
    iso: "2026-10-13"
  }),
  row({
    id: "coverage-rezirb-2027",
    outlet: "ReZirb",
    author: "",
    title: "A glimpse into the Year of the Fire Sheep 2027 from Feng Shui expert Marites Allen",
    url: "https://www.rezirb.com/2026/10/a-glimpse-into-the-year-of-the-fire-sheep-2027-from-feng-shui-expert-marites-allen/",
    iso: "2026-10-13"
  }),
  row({
    id: "coverage-manila-times-2027",
    outlet: "Manila Times",
    author: "",
    title: "Marites Allen reveals fearless 2027 Fire Sheep forecast, pioneering Destiny Is in Your Stars platform",
    url: "https://www.manilatimes.net/2026/10/14/entertainment-lifestyle/marites-allen-reveals-fearless-2027-fire-sheep-forecast-pioneering-destiny-is-in-your-stars-platform/2445260",
    iso: "2026-10-14"
  }),
  row({
    id: "coverage-newswav-2027",
    outlet: "Newswav",
    author: "",
    title: "Marites Allen reveals fearless 2027 Fire Sheep forecast (Newswav)",
    url: "https://newswav.com/article/marites-allen-reveals-fearless-2027-fire-sheep-forecast-pioneering-destiny-A2610_4x6zZf",
    iso: "2026-10-14"
  }),
  row({
    id: "coverage-raincheck-2027",
    outlet: "Raincheckblog",
    author: "Rain de Ocampo",
    title: "2027 Feng Shui Outlook: What the Year of the Fire Sheep Means for Your Career, Love and Finances",
    url: "https://www.raindeocampo.com/2026/10/15/2027-feng-shui-outlook-what-the-year-of-the-fire-sheep-means-for-your-career-love-and-finances/",
    iso: "2026-10-15"
  }),
  row({
    id: "coverage-whereiseduy-2027",
    outlet: "Where is Ed Uy?",
    author: "Ed Uy",
    title: "Is 2027 Your Lucky Year? Marites Allen Reveals What the Year of the Fire Sheep Has in Store",
    url: "https://www.whereiseduy.com/is-2027-your-lucky-year-marites-allen-reveals-what-the-year-of-the-fire-sheep-has-in-store/",
    iso: "2026-10-16"
  }),
  row({
    id: "coverage-philstar-celebs-2027",
    outlet: "The Philippine Star",
    author: "Jerry Donato",
    title: "Love, luck or money? What celebs ask feng shui master Marites Allen",
    url: "https://www.philstar.com/entertainment/2026/10/18/2563917/love-luck-or-money-what-celebs-ask-feng-shui-master-marites-allen",
    iso: "2026-10-18"
  }),
  row({
    id: "coverage-lipsticks-2027",
    outlet: "Lipsticks x Lenses",
    author: "Katsy Faustino",
    title: "Beyond the Zodiac: Marites Allen Shares Her 2027 Fire Sheep Outlook and a New Era of Feng Shui Guidance",
    url: "https://www.lipsticksxlenses.com/lifestyle/beyond-the-zodiac-marites-allen-shares-her-2027-fire-sheep-outlook-and-a-new-era-of-feng-shui-guidance/",
    iso: "2026-10-21"
  }),
  row({
    id: "coverage-tribune-steady-2027",
    outlet: "Daily Tribune",
    author: "",
    title: "Fire Sheep year favors steady growth, says Marites Allen",
    url: "https://tribune.net.ph/2026/11/06/fire-sheep-year-favors-steady-growth-says-marites-allen",
    iso: "2026-11-06"
  }),
  row({
    id: "coverage-philstar-direction-2027",
    outlet: "The Philippine Star",
    author: "C. Mendez Legaspi",
    title: "Clear direction, strong relationships mark Year of the Fire Sheep",
    url: "https://www.philstar.com/lifestyle/arts-and-culture/2026/11/08/2568736/clear-direction-strong-relationships-mark-year-fire-sheep",
    iso: "2026-11-08"
  }),
  row({
    id: "coverage-philstar-signs-2027",
    outlet: "The Philippine Star",
    author: "C. Mendez Legaspi",
    title: "What's in store for the 12 signs in the Year of the Fire Sheep",
    url: "https://www.philstar.com/lifestyle/on-the-radar/2026/11/08/2568776/whats-store-12-signs-year-fire-sheep",
    iso: "2026-11-08"
  }),
  row({
    id: "coverage-manila-standard-2027",
    outlet: "Manila Standard",
    author: "Angelica Villanueva",
    title: "Fire Sheep to shake things up?",
    url: "https://manilastandard.net/lifestyle/314816206/fire-sheep-to-shake-things-up.html",
    iso: "2026-11-09"
  }),
  row({
    id: "coverage-radar-2027",
    outlet: "radar.ph",
    author: "Rafael Asonza",
    title: "Kris Aquino's luck finally turning in 2027, says feng shui expert",
    url: "https://radar.ph/kris-aquinos-luck-finally-turning-in-2027-says-feng-shui-expert/",
    iso: "2026-11-13"
  }),
  row({
    id: "coverage-tfc-2027",
    outlet: "TFC",
    author: "Rose Eclarinal",
    title: "Marites Allen: From Masbate to Feng Shui Queen & AI Forecast 2027 (Juan Conversations with Rose Eclarinal)",
    url: "https://www.facebook.com/reel/1493247772767093/",
    iso: "2026-11-21",
    watch: true
  }),
  row({
    id: "preview-abscbn-2027-fire-sheep",
    outlet: "ABS-CBN News",
    author: "Gretchen Fullido",
    title: "Year of the Fire Sheep: Feng Shui Queen Marites Allen reveals luckiest zodiac signs for 2027",
    url: ABS_CBN_URL,
    iso: "2026-11-28",
    nov27: true
  }),
  row({
    id: "coverage-youscoop-2027",
    outlet: "YouScoop",
    author: "YouScoop Desk",
    title: "Marites Allen names the luckiest zodiac signs for 2027 – the Year of the Fire Sheep",
    url: "https://youscoop.tekhx.com/news/marites-allen-names-the-luckiest-zodiac-signs-for-2027-the-year-of-the-fire-shee-29e9ea",
    iso: "2026-12-01",
    nov27: true
  }),
  row({
    id: "coverage-tribune-fire-2027",
    outlet: "Daily Tribune",
    author: "Dinah S. Ventura",
    title: "Fire and accountability",
    url: "https://tribune.net.ph/2026/12/01/fire-and-accountability",
    iso: "2026-12-02",
    nov27: true
  }),
  row({
    id: "coverage-znews-lucky-2027",
    outlet: "ZNews",
    author: "Kha Thanh",
    title: "3 con giáp may mắn nhất 2027",
    url: "https://znews.vn/3-con-giap-may-man-nhat-2027-post1700570.html",
    iso: "2026-12-02",
    nov27: true
  }),
  row({
    id: "coverage-mashable-2027",
    outlet: "Mashable Indonesia",
    author: "Isman Fadil",
    title: "3 Shio Paling Hoki di Tahun 2027: Siap-Siap Naik Jabatan hingga Menikah",
    url: "https://id.mashable.com/culture/38487/3-shio-paling-hoki-di-tahun-2027-siap-siap-naik-jabatan-hingga-menikah",
    iso: "2026-12-03",
    nov27: true
  }),
  row({
    id: "coverage-znews-careful-2027",
    outlet: "ZNews",
    author: "Mai An",
    title: "4 con giáp nên cẩn trọng năm 2027",
    url: "https://znews.vn/4-con-giap-nen-can-trong-nam-2027-post1700718.html",
    iso: "2026-12-03",
    nov27: true
  }),
  row({
    id: "coverage-tribune-sara-2027",
    outlet: "Daily Tribune",
    author: "DT",
    title: "Sara's high-stakes gamble",
    url: "https://tribune.net.ph/2026/12/06/saras-high-stakes-gamble",
    iso: "2026-12-06",
    nov27: true
  }),
  row({
    id: "coverage-thanhnien-2027",
    outlet: "Thanh Niên Việt",
    author: "Gia Linh",
    title: "Chuyên gia phong thủy nêu 4 con giáp cần thận trọng năm 2027",
    url: "https://thanhnienviet.vn/chuyen-gia-phong-thuy-neu-4-con-giap-can-than-trong-nhat-trong-nam-dinh-mui-2027-209261206163708224.htm",
    iso: "2026-12-06",
    nov27: true
  }),
  row({
    id: "coverage-cafef-lucky-2027",
    outlet: "CafeF",
    author: "Gia Linh",
    title: "Chuyên gia phong thủy nêu 3 con giáp may mắn và thành công nhất trong năm Đinh Mùi 2027",
    url: "https://cafef.vn/chuyen-gia-phong-thuy-neu-3-con-giap-may-man-va-thanh-cong-nhat-trong-nam-dinh-mui-2027-188261206220811436.chn",
    iso: "2026-12-07",
    nov27: true
  }),
  row({
    id: "coverage-cafef-careful-2027",
    outlet: "CafeF",
    author: "Gia Linh",
    title: "Chuyên gia phong thủy nêu 4 con giáp cần thận trọng nhất trong năm Đinh Mùi 2027",
    url: "https://cafef.vn/chuyen-gia-phong-thuy-neu-4-con-giap-can-than-trong-nhat-trong-nam-dinh-mui-2027-188261207203749511.chn",
    iso: "2026-12-07",
    nov27: true
  }),
  row({
    id: "coverage-pikiran-2027",
    outlet: "Pikiran Rakyat Sumedang Raya",
    author: "Mubyar Dicka Ghaniar",
    title: "Ramalan 12 Shio Tahun 2027: Babi di Posisi Teratas, Kerbau Diprediksi Paling Menantang",
    url: "https://sumedangraya.pikiran-rakyat.com/gaya-hidup/pr-33110599802/ramalan-12-shio-tahun-2027-babi-di-posisi-teratas-kerbau-diprediksi-paling-menantang",
    iso: "2026-12-07",
    nov27: true
  }),
  row({
    id: "coverage-znews-wealth-2027",
    outlet: "ZNews",
    author: "Kha Thanh",
    title: "3 con giáp tài vận nở rộ năm 2027",
    url: "https://znews.vn/3-con-giap-tai-van-no-ro-nam-2027-post1702488.html",
    iso: "2026-12-10",
    nov27: true
  }),
  row({
    id: "coverage-znews-money-2027",
    outlet: "ZNews",
    author: "Kha Thanh",
    title: "3 con giáp nên thận trọng tiền bạc năm Đinh Mùi 2027",
    url: "https://znews.vn/3-con-giap-nen-than-trong-tien-bac-nam-dinh-mui-2027-post1702724.html",
    iso: "2026-12-11",
    nov27: true
  }),
  row({
    id: "coverage-tribune-slowing-2027",
    outlet: "Daily Tribune",
    author: "Dinah S. Ventura",
    title: "Slowing down in 2027",
    url: "https://tribune.net.ph/2026/12/11/slowing-down-in-2027",
    iso: "2026-12-12",
    nov27: true
  }),
  row({
    id: "coverage-giadinh-2027",
    outlet: "Gia đình và Xã hội",
    author: "Bách Hợp",
    title: "Chuyên gia phong thủy gọi tên 3 con giáp có vận may rực rỡ nhất năm 2027",
    url: "https://giadinh.suckhoedoisong.vn/chuyen-gia-phong-thuy-goi-ten-3-con-giap-co-van-may-ruc-ro-nhat-nam-2027-172261211103446358.htm",
    iso: "2026-12-12",
    nov27: true
  }),
  row({
    id: "coverage-goetz-2027",
    outlet: "Auswandern mit Goetz",
    author: "Goetz Kohlberg",
    title: "Feng-Shui-Expertin gibt Ausblick auf das Jahr der Feuer-Schaf 2027",
    url: "https://www.auswandernmitgoetz.de/nachrichten/artikel/feng-shui-expertin-gibt-ausblick-auf-das-jahr-der-feuer-schaf-2027-2026-12-11/",
    iso: "2026-12-12",
    nov27: true
  }),
  row({
    id: "coverage-inewsph-2027",
    outlet: "Inewsph",
    author: "",
    title: "HANDURAWAN AND THE MALL AT NUSTAR CEBU HOST MARITES ALLEN FOR AN EXCLUSIVE 2027 FIRE SHEEP PROGNOSIS",
    url: "https://www.facebook.com/inews.ph.official/posts/handurawan-and-the-mall-at-nustar-cebu-host-marites-allen-for-an-exclusive-2027-/1483089387254849/",
    iso: "2026-12-13"
  }),
  row({
    id: "coverage-24hmoney-2027",
    outlet: "24HMoney",
    author: "Lương Mỹ Ngân",
    title: "Feng Shui Expert Names 3 Zodiac Signs Whose Fortunes May Change in 2027",
    url: "https://24hmoney.vn/news/bac-thay-phong-thuy-goi-ten-3-con-giap-de-doi-van-nam-2027-nguoi-thang-tien-nguoi-don-loc-lon-c32a2876133.html",
    iso: "2026-12-29"
  }),
  row({
    id: "coverage-cafef-2027-dec29",
    outlet: "CafeF",
    author: "Thùy Linh",
    title: "Feng Shui Expert Forecasts the 3 Luckiest Zodiac Signs of 2027",
    url: "https://cafef.vn/bac-thay-phong-thuy-du-bao-3-con-giap-may-man-nhat-nam-2027-duoc-than-tai-uu-ai-de-gap-quy-nhan-cuoc-doi-188261229173116225.chn",
    iso: "2026-12-29"
  }),
  row({
    id: "coverage-fortune-indonesia-2027",
    outlet: "FORTUNE Indonesia",
    author: "Khansa Medina",
    title: "6 Zodiac Signs Set to Become Wealthy in 2027, a Time to Enjoy Abundance",
    url: "https://www.fortuneidn.com/finance/shio-yang-akan-kaya-di-2027-d7w02-00-yyq45-74sl92",
    iso: "2026-12-29"
  }),
  row({
    id: "coverage-phunumoi-2027",
    outlet: "Phụ Nữ Mới",
    author: "Thùy Linh",
    title: "Feng Shui Expert Forecasts the 3 Luckiest Zodiac Signs of 2027",
    url: "https://phunumoi.net.vn/bac-thay-phong-thuy-du-bao-3-con-giap-may-man-nhat-nam-2027-duoc-than-tai-uu-ai-de-gap-quy-nhan-cuoc-doi-d392510.html",
    iso: "2026-12-29"
  }),
  row({
    id: "coverage-pontianak-post-2027",
    outlet: "Pontianak Post",
    author: "Khoiril Arif Ya'qob",
    title: "Careers of 5 Zodiac Signs Predicted to Soar in 2027, With Chances of Promotion and New Jobs",
    url: "https://pontianakpost.jawapos.com/zodiak/2612280025/karier-5-shio-ini-diramal-melesat-pada-2027-ada-peluang-promosi-dan-pekerjaan-baru",
    iso: "2026-12-28"
  }),
  row({
    id: "coverage-kompas-2027",
    outlet: "Kompas.com (Indonesia)",
    author: "Devi Pattricia",
    title: "Mengenal Karakter Shio Anjing, Setia, Pemberani, dan Keras Kepala",
    url: "https://lifestyle.kompas.com/read/2026/12/19/163943420/mengenal-karakter-shio-anjing-setia-pemberani-dan-keras-kepala",
    iso: "2026-12-19"
  }),
  row({
    id: "coverage-manila-times-lunar-2027",
    outlet: "The Manila Times (Philippines)",
    author: "Rhea Manila Santos",
    title: "Practice patience, build up credibility in Lunar New Year says Maritess Allen",
    url: "https://www.manilatimes.net/2027/01/01/entertainment-lifestyle/show-times/practice-patience-build-up-credibility-in-lunar-new-year-says-maritess-allen/2499451",
    iso: "2027-01-01",
    imageUrl: "/images/press/manila-times-2027-practice-patience.jpg"
  }),
  row({
    id: "coverage-abscbn-lucky-colors-2027",
    outlet: "ABS-CBN News (Philippines)",
    author: "Gretchen Fullido",
    title:
      'PASOK BA ANG FAVORITE COLOR MO? Ibinahagi ni feng shui expert Marites Allen ang outlook niya ng mga "maswerteng" kulay sa 2027.',
    url: "https://x.com/ABSCBNNews/status/2138663334308462676",
    iso: "2026-12-31",
    watch: true,
    imageUrl: "/images/press/abscbn-news-2027-lucky-colors.jpg"
  }),
  row({
    id: "coverage-destara-2026",
    outlet: "The Manila Times",
    author: "Marites Allen",
    title: DESTARA_TITLE,
    url: DESTARA_URL,
    iso: "2026-02-17",
    year: 2026
  })
];

function canonUrl(url: string) {
  return normalizeStoryUrl(url).replace(/\/amp$/, "");
}

const byUrl = new Map(FIRE_SHEEP_COVERAGE.map((item) => [canonUrl(item.url), item]));

function escapeText(value: string) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

export function coverageArticle(item: CoverageRow): Article {
  const headline = item.title;
  return {
    id: item.id,
    slug: item.id,
    title: headline,
    excerpt: headline,
    body: `<p>${escapeText(headline)}</p>`,
    featuredImageId: null,
    author: item.author || "Marites Allen",
    categoryId: item.watch ? "cat-tv" : "cat-press",
    tags: [],
    outlet: item.outlet,
    externalUrl: item.url,
    ctaLabel: item.watch ? "Watch" : "Read",
    year: item.year,
    month: monthFromIso(item.iso),
    status: "published",
    publishedAt: item.iso.length === 7 ? `${item.iso}-01T00:00:00.000Z` : `${item.iso}T00:00:00.000Z`,
    seoTitle: headline.slice(0, 70),
    seoDescription: headline.slice(0, 180),
    updatedAt: "2026-12-17T00:00:00.000Z",
    displayDate: displayDateFromIso(item.iso),
    imageUrl: item.imageUrl
  };
}

function isDestaraStub(article: Article) {
  const url = normalizeStoryUrl(article.externalUrl || "");
  if (url === "https://manilatimes.net" || url === "https://manilatimes.net/") return true;
  return normalizeStoryTitle(article.title).startsWith("destara ai: a long-planned destiny app");
}

function fireSheepTitle(title: string) {
  return /fire sheep|\b2027\b/i.test(title) && !/feng shui forecast by marites allen/i.test(title);
}

/** File a stored row under the Fire Sheep year, or correct the Destara column, without writing the store. */
export function applyCoverageFiling(article: Article): Article {
  const known = byUrl.get(canonUrl(article.externalUrl || ""));
  if (known) {
    const headline = known.id === "coverage-destara-2026" ? known.title : article.title || known.title;
    return {
      ...article,
      title: headline,
      excerpt: headline,
      year: known.year,
      month: monthFromIso(known.iso),
      displayDate: displayDateFromIso(known.iso),
      externalUrl: known.url,
      imageUrl: known.imageUrl || article.imageUrl
    };
  }
  if (isDestaraStub(article)) {
    return {
      ...coverageArticle(FIRE_SHEEP_COVERAGE.find((item) => item.id === "coverage-destara-2026")!),
      id: article.id,
      slug: article.slug
    };
  }
  if (article.year === 2026 && article.month >= 10 && fireSheepTitle(article.title)) {
    const headline = article.title;
    return {
      ...article,
      title: headline,
      excerpt: headline,
      year: 2027,
      displayDate: article.displayDate || `${MONTHS[article.month - 1] || ""} 2026`.trim()
    };
  }
  return article;
}

export function missingCoverageArticles(existing: Article[]): Article[] {
  const urls = new Set(existing.map((item) => (item.externalUrl ? normalizeStoryUrl(item.externalUrl) : "")).filter(Boolean));
  const titles = new Set(existing.map((item) => normalizeStoryTitle(item.title)));
  return FIRE_SHEEP_COVERAGE.filter((item) => item.year === 2027).flatMap((item) => {
    const url = normalizeStoryUrl(item.url);
    const title = normalizeStoryTitle(item.title);
    // Same headline on two outlets is still two stories when the links differ.
    if (url ? urls.has(url) : titles.has(title)) return [];
    urls.add(url);
    titles.add(title);
    return [coverageArticle(item)];
  });
}

type ArchiveFeature = {
  title: string;
  outlet: string | null;
  date: string;
  url: string | null;
  type: string;
  status: string;
  onSiteAlready?: boolean;
  linkCheck?: string;
  note?: string | null;
  sources?: string[];
  imageUrl?: string;
};

type ArchiveShape = {
  generatedAt?: string;
  otherMedia?: Array<{
    title: string;
    outlet: string;
    date: string;
    url: string | null;
    status?: string;
    note?: string | null;
    linkCheck?: string;
  }>;
  years: Array<{
    year: number;
    events: Array<{ title: string; date: string; venue: string | null; source: string | null; status: string; note?: string }>;
    features: ArchiveFeature[];
  }>;
  pressCons: Array<{
    date: string;
    title: string;
    venue: string | null;
    status: string;
    note?: string;
    coverage: ArchiveFeature[];
  }>;
};

function featureFromRow(item: CoverageRow): ArchiveFeature {
  return {
    title: item.title,
    outlet: item.outlet,
    date: item.iso,
    url: item.url,
    type: item.watch ? "video" : "article",
    status: "live",
    onSiteAlready: false,
    linkCheck: "200",
    note: null,
    sources: ["web"],
    ...(item.imageUrl ? { imageUrl: item.imageUrl } : {})
  };
}

function touchFeature(item: ArchiveFeature) {
  const fix = FORECAST_LINK_FIXES.find((row) => row.title === item.title);
  if (fix) {
    item.url = fix.url;
    item.status = "live";
    item.linkCheck = "200";
    item.note = null;
    if (fix.date) item.date = fix.date;
  }
  if (item.url) {
    const dated = ARCHIVE_DATES[item.url] || ARCHIVE_DATES[item.url.replace(/\/+$/, "")];
    if (dated) item.date = dated;
  }
}

/** Add Fire Sheep coverage to a forecast-archive object. Safe to run more than once. */
export function applyFireSheepToArchive<T extends ArchiveShape>(archive: T): T {
  archive.generatedAt = "2026-12-17 (Asia/Manila)";
  const year = archive.years.find((item) => item.year === 2027);
  if (!year) return archive;
  const event = year.events.find((item) => item.date === "2026-11-27");
  if (event) {
    event.title = "Year of the Fire Sheep press conference";
    event.venue = "Manila House, Bonifacio Global City";
    event.source = ABS_CBN_URL;
    event.status = "live";
    delete event.note;
  }
  year.features = year.features.filter((item) => item.title !== "Coverage from the 27 November 2026 press conference");
  for (const feature of year.features) touchFeature(feature);
  for (const press of archive.pressCons) {
    for (const feature of press.coverage || []) touchFeature(feature);
  }
  const seen = new Set(year.features.map((item) => (item.url ? normalizeStoryUrl(item.url) : "")));
  for (const item of FIRE_SHEEP_COVERAGE) {
    if (item.year !== 2027) continue;
    const url = normalizeStoryUrl(item.url);
    if (seen.has(url)) continue;
    seen.add(url);
    year.features.push(featureFromRow(item));
  }
  for (const item of archive.otherMedia || []) {
    const url = item.url || "";
    if (url.includes("destara-ai-a-long-planned-destiny-app") || item.title.toLowerCase().startsWith("destara ai: a long-planned")) {
      item.title = DESTARA_TITLE;
      item.outlet = "The Manila Times";
      item.url = DESTARA_URL;
      item.date = "2026-02-17";
      item.status = "live";
      item.note = null;
      item.linkCheck = "200";
    }
  }
  const november = archive.pressCons.find((item) => item.date === "2026-11-27");
  if (november) {
    november.title = "Year of the Fire Sheep press conference";
    november.venue = "Manila House, Bonifacio Global City";
    november.status = "live";
    delete november.note;
    november.coverage = FIRE_SHEEP_COVERAGE.filter((item) => item.nov27).map(featureFromRow);
  }
  return archive;
}

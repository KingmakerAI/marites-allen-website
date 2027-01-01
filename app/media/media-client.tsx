"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState, type CSSProperties } from "react";
import { createPortal } from "react-dom";
import { submitSignupAction } from "@/app/signup/actions";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { cms } from "@/lib/cms/cms-attr";
import type { CopyVideo } from "@/lib/cms/copy-lines";
import { emailOk } from "@/lib/site-data";
import { UndatedMediaList } from "@/components/year-videos";
import type { YearVideo } from "@/lib/ma-videos";
import { publicationSortValue } from "@/lib/media-latest";
const MEDIA_FALLBACK_IMAGE = "/images/zip/marites-1.webp";

export type PressItem = {
  year: number;
  m: number;
  day?: number;
  month: string;
  outlet: string;
  quote: string;
  cta: string;
  url: string;
  category: string;
  categorySlug: string;
  slug: string;
  placeholder?: boolean;
  kind?: "story" | "video";
  youtubeId?: string | null;
  imageUrl?: string;
  reposts?: { url: string; title: string; language: string; thumb?: string; full?: string }[];
};

function chipStyle(active: boolean): CSSProperties {
  return {
    fontSize: 13,
    fontWeight: 700,
    color: active ? "#143d31" : "#1a4d3e",
    background: active ? "#e6c680" : "#fffdf8",
    border: active ? "1.5px solid #e6c680" : "1.5px solid rgba(20,61,49,0.15)",
    borderRadius: 99,
    padding: "7px 15px"
  };
}

function PressImage({ src }: { src: string }) {
  const [current, setCurrent] = useState(src);
  const [hidden, setHidden] = useState(false);
  if (hidden) return null;
  return (
    // Publisher CDN photo. next/image would proxy a host we do not control.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={current}
      alt=""
      width={160}
      height={106}
      loading="lazy"
      decoding="async"
      onError={() => {
        if (current !== MEDIA_FALLBACK_IMAGE) setCurrent(MEDIA_FALLBACK_IMAGE);
        else setHidden(true);
      }}
      style={{ width: 160, height: 106, objectFit: "cover", borderRadius: 10, flex: "0 0 auto", background: "#efe6d4" }}
    />
  );
}

function PressCard({ item }: { item: PressItem }) {
  if (item.placeholder || !item.url) {
    return (
      <article className="paper-card">
        <p className="eyebrow" style={{ fontSize: 11, margin: 0 }}>
          {item.month} {item.year}
        </p>
        <h3 className="font-display">{item.quote}</h3>
        <p style={{ margin: "0 0 10px", fontSize: 14 }}>{item.outlet}</p>
        <p style={{ margin: 0, fontSize: 14, fontWeight: 700 }}>The information will be up soon.</p>
      </article>
    );
  }
  const external = /^https?:/i.test(item.url);
  const style = {
    display: "flex",
    flexWrap: "wrap" as const,
    gap: 14,
    alignItems: item.imageUrl ? "center" : "baseline",
    background: "#fffdf8",
    border: "1px solid rgba(20,61,49,0.1)",
    borderRadius: 14,
    padding: "16px 20px",
    boxShadow: "0 8px 22px -18px rgba(20,60,45,0.3)",
    color: "inherit",
    textDecoration: "none"
  };
  const body = (
    <>
      {item.imageUrl ? <PressImage src={item.imageUrl} /> : null}
      <span style={{ fontSize: 12, fontWeight: 700, color: "var(--gold-ink)", minWidth: item.month.length > 6 ? 108 : 56, whiteSpace: "nowrap" }}>
        {item.month}
      </span>
      <span style={{ flex: "1 1 340px", minWidth: 220 }}>
        {item.category ? (
          <span
            style={{
              display: "inline-block",
              marginBottom: 6,
              fontSize: 10,
              fontWeight: 700,
              letterSpacing: 0.8,
              textTransform: "uppercase",
              color: "#143d31",
              background: "rgba(230,198,128,0.45)",
              borderRadius: 99,
              padding: "3px 8px"
            }}
          >
            {item.category}
          </span>
        ) : null}
        <span
          className="font-display"
          style={{
            display: "block",
            fontWeight: 600,
            fontSize: 16.5,
            color: "#143d31",
            lineHeight: 1.35
          }}
        >
          {item.quote}
        </span>
        <span style={{ display: "block", fontSize: 13, color: "#6b7268", marginTop: 4 }}>{item.outlet}</span>
      </span>
      <span style={{ fontSize: 12.5, fontWeight: 700, color: "var(--gold-ink)", whiteSpace: "nowrap" }}>{item.cta} →</span>
    </>
  );
  const story = external ? (
    <a href={item.url} target="_blank" rel="noopener noreferrer" style={style}>
      {body}
    </a>
  ) : (
    <Link href={item.url} style={style}>
      {body}
    </Link>
  );
  if (!item.reposts?.length) return story;
  return (
    <article style={{ display: "grid", gap: 6 }}>
      {story}
      <RepostList reposts={item.reposts} />
    </article>
  );
}

function RepostList({
  reposts
}: {
  reposts: { url: string; title: string; language: string; thumb?: string; full?: string }[];
}) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<(typeof reposts)[number] | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!active) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActive(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active]);

  return (
    <div style={{ padding: "0 8px 4px" }}>
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        style={{
          background: "transparent",
          border: 0,
          minHeight: 44,
          padding: "8px 0",
          color: "#3d5348",
          fontSize: 13,
          fontWeight: 700,
          cursor: "pointer"
        }}
      >
        Also reported by · Reposted {reposts.length} {reposts.length === 1 ? "time" : "times"}
      </button>
      {open ? (
        <ul
          style={{
            listStyle: "none",
            margin: "8px 0 0",
            padding: 0,
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(132px, 1fr))",
            gap: 10
          }}
        >
          {reposts.map((repost) => (
            <li key={repost.url}>
              <button
                type="button"
                onClick={() => setActive(repost)}
                style={{
                  display: "grid",
                  gap: 6,
                  width: "100%",
                  padding: 0,
                  border: 0,
                  background: "transparent",
                  textAlign: "left",
                  cursor: "pointer",
                  color: "#143d31"
                }}
              >
                {repost.thumb ? (
                  // Local press screenshot. Kept as a plain image so the grid can lazy-load only after expand.
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={repost.thumb}
                    alt=""
                    width={400}
                    height={281}
                    loading="lazy"
                    decoding="async"
                    style={{
                      width: "100%",
                      height: "auto",
                      aspectRatio: "400 / 281",
                      objectFit: "cover",
                      objectPosition: "top",
                      borderRadius: 8,
                      border: "1px solid rgba(20,61,49,0.12)",
                      background: "#efe6d4"
                    }}
                  />
                ) : null}
                <span style={{ fontSize: 12, fontWeight: 700 }}>{repost.language}</span>
              </button>
            </li>
          ))}
        </ul>
      ) : null}
      {mounted && active
        ? createPortal(
            <div
              role="dialog"
              aria-modal="true"
              aria-label={`${active.language} vietnam.vn screenshot`}
              onClick={() => setActive(null)}
              style={{
                position: "fixed",
                inset: 0,
                zIndex: 80,
                background: "rgba(12, 28, 22, 0.72)",
                display: "grid",
                placeItems: "center",
                padding: 16
              }}
            >
              <div
                onClick={(event) => event.stopPropagation()}
                style={{
                  width: "min(960px, 100%)",
                  maxHeight: "92vh",
                  overflow: "auto",
                  background: "#fffdf8",
                  borderRadius: 14,
                  padding: 14,
                  display: "grid",
                  gap: 10
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", gap: 12, alignItems: "center" }}>
                  <p style={{ margin: 0, fontSize: 14, fontWeight: 700, color: "#143d31" }}>
                    {active.language}: {active.title}
                  </p>
                  <button
                    type="button"
                    onClick={() => setActive(null)}
                    style={{
                      minHeight: 44,
                      minWidth: 44,
                      border: "1px solid rgba(20,61,49,0.2)",
                      borderRadius: 99,
                      background: "#fff",
                      color: "#143d31",
                      fontWeight: 700,
                      cursor: "pointer"
                    }}
                  >
                    Close
                  </button>
                </div>
                {active.full ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={active.full}
                    alt={`${active.language} screenshot of the vietnam.vn repost`}
                    width={1280}
                    height={900}
                    style={{ width: "100%", height: "auto", borderRadius: 8 }}
                  />
                ) : null}
                <a href={active.url} target="_blank" rel="noopener noreferrer" style={{ color: "#143d31", fontWeight: 700 }}>
                  Open the live vietnam.vn page
                </a>
              </div>
            </div>,
            document.body
          )
        : null}
    </div>
  );
}

function videoWhen(item: PressItem) {
  if (/\d{4}/.test(item.month)) return item.month;
  return item.month ? `${item.month} ${item.year}` : "";
}

function VideoThumb({ item }: { item: PressItem }) {
  const [play, setPlay] = useState(false);
  if (!item.youtubeId) return <PressCard item={item} />;
  if (play) {
    return (
      <div className="archive-item" style={{ padding: 0, overflow: "hidden" }}>
        <iframe
          title={item.quote}
          src={`https://www.youtube-nocookie.com/embed/${item.youtubeId}?rel=0`}
          allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          loading="lazy"
          style={{ display: "block", width: "100%", aspectRatio: "16 / 9", border: 0 }}
        />
        <p style={{ margin: 0, padding: "12px 16px", fontSize: 14, color: "#3d4a41" }}>
          <strong style={{ display: "block", color: "#143d31" }}>{item.quote}</strong>
          <span style={{ color: "#5f6b60" }}>
            {item.outlet}
            {videoWhen(item) ? ` · ${videoWhen(item)}` : ""}
          </span>
        </p>
      </div>
    );
  }
  return (
    <button
      type="button"
      onClick={() => setPlay(true)}
      style={{
        display: "block",
        width: "100%",
        textAlign: "left",
        padding: 0,
        border: "1px solid rgba(20,61,49,0.1)",
        borderRadius: 14,
        background: "#fffdf8",
        boxShadow: "0 10px 24px -20px rgba(20,60,45,0.35)",
        cursor: "pointer",
        overflow: "hidden"
      }}
    >
      <span style={{ display: "block", position: "relative", aspectRatio: "16 / 9", background: "#143d31" }}>
        <Image
          src={`https://i.ytimg.com/vi/${item.youtubeId}/hqdefault.jpg`}
          alt=""
          width={480}
          height={270}
          sizes="(max-width: 800px) 100vw, 800px"
          unoptimized
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
        <span
          aria-hidden
          style={{
            position: "absolute",
            left: "50%",
            top: "50%",
            transform: "translate(-50%, -50%)",
            width: 56,
            height: 56,
            borderRadius: "50%",
            background: "rgba(246,241,231,0.94)",
            color: "#143d31",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 22
          }}
        >
          ▶
        </span>
      </span>
      <span style={{ display: "block", padding: "12px 16px" }}>
        <strong style={{ display: "block", color: "#143d31", fontSize: 15, lineHeight: 1.35 }}>{item.quote}</strong>
        <span style={{ display: "block", marginTop: 4, color: "#5f6b60", fontSize: 13 }}>
          {item.outlet}
          {videoWhen(item) ? ` · ${videoWhen(item)}` : ""}
        </span>
      </span>
    </button>
  );
}

const YEAR_PAGE_SIZE = 24;

function YearDirectory({
  group
}: {
  group: { year: string; id: string; items: PressItem[]; label: string };
}) {
  const [open, setOpen] = useState(false);
  const [limit, setLimit] = useState(YEAR_PAGE_SIZE);
  const videos = group.items.filter((item) => item.kind === "video");
  const shown = new Set((open ? videos : videos.slice(0, 12)).map((item) => item.slug));
  const visible = group.items.filter((item) => item.kind !== "video" || shown.has(item.slug));
  const paged = visible.slice(0, limit);
  return (
    <div id={group.id} style={{ paddingTop: 24, scrollMarginTop: 150 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 16 }}>
        <h3 className="font-display" style={{ fontWeight: 700, fontSize: "clamp(26px,3.2vw,34px)", color: "var(--gold-ink)", margin: 0 }}>
          {group.year}
        </h3>
        <div style={{ flex: 1, height: 1, background: "rgba(20,61,49,0.15)" }} />
        <span style={{ fontSize: 12, color: "#8a8a80", whiteSpace: "nowrap" }}>{group.label}</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {paged.length ? (
          paged.map((item) =>
            item.kind === "video" && item.youtubeId ? (
              <VideoThumb key={item.slug} item={item} />
            ) : (
              <PressCard key={item.slug} item={item} />
            )
          )
        ) : (
          <article className="paper-card">
            <p className="eyebrow" style={{ fontSize: 11, margin: 0 }}>
              {group.year}
            </p>
            <h3 className="font-display">{group.year}</h3>
            <p style={{ margin: 0, fontSize: 14, fontWeight: 700 }}>The information will be up soon.</p>
          </article>
        )}
      </div>
      {visible.length > limit ? (
        <button
          type="button"
          onClick={() => setLimit((count) => count + YEAR_PAGE_SIZE)}
          style={{
            marginTop: 14,
            background: "transparent",
            border: "1px solid rgba(125,92,28,0.45)",
            color: "var(--gold-ink)",
            fontWeight: 700,
            borderRadius: 999,
            padding: "10px 18px",
            cursor: "pointer"
          }}
        >
          Show more {group.year} features ({visible.length - limit} left)
        </button>
      ) : null}
      {!open && videos.length > 12 ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          style={{
            marginTop: 14,
            background: "transparent",
            border: "1px solid rgba(125,92,28,0.45)",
            color: "var(--gold-ink)",
            fontWeight: 700,
            borderRadius: 999,
            padding: "10px 18px",
            cursor: "pointer"
          }}
        >
          Show all {videos.length} videos
        </button>
      ) : null}
    </div>
  );
}

const FILTERS = [
  { slug: "press", name: "Press" },
  { slug: "television", name: "Television" },
  { slug: "video", name: "Video" },
  { slug: "social", name: "Social and video" }
];

const FALLBACK_VIDEOS: CopyVideo[] = [
  {
    source: "Boy Abunda · The Interviewer",
    date: "Jan 2023",
    title: "Marites Allen, Philippine Feng Shui Queen (Live Replay)",
    badge: "334K views",
    yt: "mswSQ7Utz1s"
  },
  {
    source: "NewsWatch Interviews",
    date: "Jan 2025",
    title: "Feng Shui Expert Marites Allen on the Year of the Wooden Snake",
    badge: "TV",
    yt: "r27QpjNfhfk"
  },
  {
    source: "ABS-CBN · The Bottomline",
    date: "2020",
    title: "Predictions for Each Chinese Zodiac Sign",
    badge: "TV",
    yt: "xfLMTQCr3og"
  },
  {
    source: "Media Conference · Marco Polo",
    date: "2017",
    title: "Why 2018 is a Prosperous Year",
    badge: "International",
    yt: "4RPYGf1oY_4"
  },
  {
    source: "Marites Allen",
    date: "2021",
    title: "Journey to Feng Shui",
    badge: "Feature",
    yt: "kfPKazF19jw"
  },
  {
    source: "Boy Abunda · The Interviewer",
    date: "Jan 2023",
    title: "Marites Allen, Philippine Feng Shui Queen",
    badge: "TV",
    yt: "60M_0OOtfHU"
  }
];

export default function MediaPage({
  press,
  latest = null,
  title,
  intro,
  pressKitTitle,
  pressKitBody,
  videosHeading,
  videos,
  contact,
  category = "",
  year = "",
  undated = [],
  repostSummary
}: {
  press: PressItem[];
  undated?: YearVideo[];
  latest?: PressItem | null;
  title?: string;
  intro?: string;
  pressKitTitle?: string;
  pressKitBody?: string;
  videosHeading?: string;
  videos?: CopyVideo[];
  contact?: { email: string; phone: string };
  category?: string;
  year?: string;
  repostSummary?: { repostCount: number; languageCount: number };
}) {
  const [pressName, setPressName] = useState("");
  const [pressOutlet, setPressOutlet] = useState("");
  const [pressEmail, setPressEmail] = useState("");
  const [pressResult, setPressResult] = useState<{
    emailed: boolean;
    headline: string;
    detail: string;
    downloadPath: string | null;
  } | null>(null);
  const [pressPending, setPressPending] = useState(false);
  const [pressError, setPressError] = useState("");
  const [pressModalOpen, setPressModalOpen] = useState(false);
  const [videoModalOpen, setVideoModalOpen] = useState(false);
  const [activeVideoId, setActiveVideoId] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const pressReady = !!(pressName && emailOk(pressEmail));
  const clips = videos?.length ? videos : FALLBACK_VIDEOS;
  const email = contact?.email || "hello@maritesallen.com";
  const phone = contact?.phone || "+63 920 950 9390";

  const selectedCategory = category.trim().toLowerCase();
  const selectedYear = /^\d{4}$/.test(year) ? Number(year) : null;
  const folders = useMemo(() => {
    const map = new Map<string, { slug: string; name: string; count: number }>();
    for (const folder of FILTERS) map.set(folder.slug, { ...folder, count: 0 });
    press.forEach((item) => {
      if (!item.categorySlug) return;
      const current = map.get(item.categorySlug);
      if (current) current.count += 1;
      else map.set(item.categorySlug, { slug: item.categorySlug, name: item.category, count: 1 });
    });
    const order = new Map(FILTERS.map((folder, index) => [folder.slug, index]));
    return [...map.values()].sort((a, b) => {
      const ai = order.get(a.slug) ?? FILTERS.length;
      const bi = order.get(b.slug) ?? FILTERS.length;
      if (ai !== bi) return ai - bi;
      return a.name.localeCompare(b.name);
    });
  }, [press]);
  const articlePress = useMemo(() => press.filter((item) => item.categorySlug !== "social"), [press]);
  const visiblePress = useMemo(() => {
    if (selectedCategory === "social") return press.filter((item) => item.categorySlug === "social");
    if (selectedCategory) return articlePress.filter((item) => item.categorySlug === selectedCategory);
    return articlePress;
  }, [press, articlePress, selectedCategory]);

  const groupedPress = useMemo(() => {
    const present = new Set(visiblePress.map((item) => item.year));
    const years: number[] = [];
    for (let y = 2027; y >= 2004; y -= 1) years.push(y);
    for (const y of present) {
      if (y > 2027 || y < 2004) years.push(y);
    }
    years.sort((a, b) => b - a);
    const unique = [...new Set(years)];
    const shown = selectedYear ? unique.filter((y) => y === selectedYear) : unique;
    return shown.map((y) => {
      const items = visiblePress
        .filter((p) => p.year === y)
        .sort((a, b) => publicationSortValue(b) - publicationSortValue(a) || a.outlet.localeCompare(b.outlet));
      return {
        year: String(y),
        id: `y${y}`,
        items,
        label: items.length ? `${items.length} ${items.length === 1 ? "feature" : "features"}` : "The information will be up soon."
      };
    });
  }, [visiblePress, selectedYear]);

  return (
    <div className="page-shell page-enter">
      {mounted && videoModalOpen && activeVideoId
        ? createPortal(
        <div
          onClick={() => {
            setVideoModalOpen(false);
            setActiveVideoId(null);
          }}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 210,
            background: "rgba(6,20,15,0.85)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: 20
          }}
        >
          <div onClick={(e) => e.stopPropagation()} style={{ position: "relative", width: "100%", maxWidth: 920 }}>
            <div
              style={{
                position: "relative",
                width: "100%",
                aspectRatio: "16/9",
                borderRadius: 14,
                overflow: "hidden",
                background: "#000"
              }}
            >
              <iframe
                src={`https://www.youtube.com/embed/${activeVideoId}?autoplay=1&rel=0`}
                title="Video"
                style={{ width: "100%", height: "100%", border: 0 }}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
              <button
                type="button"
                onClick={() => {
                  setVideoModalOpen(false);
                  setActiveVideoId(null);
                }}
                aria-label="Close"
                style={{
                  position: "absolute",
                  top: 10,
                  right: 10,
                  width: 36,
                  height: 36,
                  borderRadius: "50%",
                  background: "rgba(0,0,0,0.55)",
                  color: "#fff",
                  border: 0,
                  cursor: "pointer"
                }}
              >
                ×
              </button>
            </div>
          </div>
        </div>,
        document.body
        )
        : null}

      {mounted && pressModalOpen
        ? createPortal(
        <div
          onClick={() => setPressModalOpen(false)}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 220,
            background: "rgba(6,20,15,0.78)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: 20
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              position: "relative",
              background: "#fffdf8",
              borderRadius: 18,
              padding: "clamp(24px,4vw,34px)",
              maxWidth: 440,
              width: "100%",
              boxShadow: "0 40px 90px -20px rgba(0,0,0,0.5)"
            }}
          >
            <button
              type="button"
              onClick={() => setPressModalOpen(false)}
              aria-label="Close"
              style={{
                position: "absolute",
                top: 12,
                right: 12,
                width: 32,
                height: 32,
                borderRadius: "50%",
                background: "rgba(0,0,0,0.08)",
                color: "#3d5348",
                border: 0,
                cursor: "pointer"
              }}
            >
              ×
            </button>
            <div className="eyebrow" style={{ fontSize: 11 }}>
              For press &amp; media
            </div>
            <h2 className="font-display" style={{ fontWeight: 700, fontSize: 22, color: "#143d31", margin: "8px 0 6px" }} {...cms("mediaPage.pressKitTitle")}>
              {pressKitTitle || "Download the free press kit"}
            </h2>
            {!pressResult ? (
              <>
            <p style={{ fontSize: 13.5, lineHeight: 1.55, color: "#6b7268", margin: "0 0 18px" }} {...cms("mediaPage.pressKitBody")}>
              {pressKitBody || "Register your details and we'll email you the full kit."}
            </p>
            <div style={{ display: "grid", gap: 10, marginBottom: 12 }}>
              <input
                type="text"
                value={pressName}
                onChange={(e) => setPressName(e.target.value)}
                placeholder="Full name"
                style={{
                  background: "#f9f5ec",
                  border: "1.5px solid #cdd8d0",
                  borderRadius: 10,
                  padding: "11px 13px",
                  fontFamily: "Lato, system-ui, sans-serif",
                  color: "#2a2a28"
                }}
              />
              <input
                type="text"
                value={pressOutlet}
                onChange={(e) => setPressOutlet(e.target.value)}
                placeholder="Outlet / publication"
                style={{
                  background: "#f9f5ec",
                  border: "1.5px solid #cdd8d0",
                  borderRadius: 10,
                  padding: "11px 13px",
                  fontFamily: "Lato, system-ui, sans-serif",
                  color: "#2a2a28"
                }}
              />
              <input
                type="email"
                value={pressEmail}
                onChange={(e) => setPressEmail(e.target.value)}
                placeholder="you@email.com"
                style={{
                  background: "#f9f5ec",
                  border: "1.5px solid #cdd8d0",
                  borderRadius: 10,
                  padding: "11px 13px",
                  fontFamily: "Lato, system-ui, sans-serif",
                  color: "#2a2a28"
                }}
              />
            </div>
              </>
            ) : null}
            {pressError && <div style={{ color: "#8b2e2e", fontSize: 13, marginBottom: 8 }}>{pressError}</div>}
            {pressResult ? (
              <div role="status" style={{ display: "grid", gap: 12 }}>
                <div style={{ fontSize: 15, fontWeight: 700, color: "#143d31", lineHeight: 1.4 }}>
                  {pressResult.emailed ? "✓ " : ""}
                  {pressResult.headline}
                </div>
                {pressResult.detail ? (
                  <p style={{ fontSize: 13.5, lineHeight: 1.5, color: "#5f6b60", margin: 0 }}>{pressResult.detail}</p>
                ) : null}
                {pressResult.downloadPath ? (
                  <a
                    href={pressResult.downloadPath}
                    style={{
                      display: "block",
                      textAlign: "center",
                      background: "#e6c680",
                      color: "#143d31",
                      borderRadius: 11,
                      padding: 13,
                      fontSize: 15,
                      fontWeight: 700
                    }}
                  >
                    Download the press kit
                  </a>
                ) : null}
              </div>
            ) : (
            <button
              type="button"
              onClick={async () => {
                if (!pressReady || pressPending) return;
                setPressError("");
                setPressPending(true);
                try {
                  const result = await submitSignupAction({
                    kind: "press-kit",
                    source: "media",
                    email: pressEmail,
                    name: pressName,
                    organization: pressOutlet
                  });
                  if (!result.ok) {
                    setPressError(result.error);
                    return;
                  }
                  setPressResult({
                    emailed: Boolean(result.emailed),
                    headline: result.headline || "Registered.",
                    detail: result.detail || "",
                    downloadPath: result.downloadPath || null
                  });
                } catch {
                  setPressError("Something went wrong. Please try again.");
                } finally {
                  setPressPending(false);
                }
              }}
              style={{
                width: "100%",
                textAlign: "center",
                background: "linear-gradient(160deg,#1a4d3e,#143d31)",
                color: "#fff",
                borderRadius: 11,
                padding: 13,
                fontSize: 15,
                fontWeight: 700,
                cursor: pressReady && !pressPending ? "pointer" : "default",
                opacity: pressReady && !pressPending ? 1 : 0.5,
                pointerEvents: pressReady && !pressPending ? "auto" : "none",
                border: 0
              }}
            >
              {pressPending ? "Please wait…" : "Get the press kit"}
            </button>
            )}
          </div>
        </div>,
        document.body
        )
        : null}

      <SiteHeader />

      <section style={{ maxWidth: 1180, margin: "0 auto", padding: "clamp(24px,3vw,32px) clamp(18px,4vw,40px) 0" }}>
        <div
          style={{
            background: "linear-gradient(120deg,#1a4d3e,#0f3126)",
            borderRadius: 14,
            padding: "14px 20px",
            display: "flex",
            flexWrap: "wrap",
            gap: 12,
            alignItems: "center",
            justifyContent: "space-between"
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12, minWidth: 0 }}>
            <span style={{ color: "#e6c680", fontSize: 15 }}>✦</span>
            <div>
              <div style={{ fontSize: 14.5, fontWeight: 700, color: "#fff", lineHeight: 1.3 }} {...cms("mediaPage.pressKitTitle")}>
                {pressKitTitle || "Free Press Kit for media"}
              </div>
              <div style={{ fontSize: 12.5, color: "#9fbcb0" }}>
                Bio, high-res photos, fact sheet &amp; past coverage.
              </div>
            </div>
          </div>
          {!pressResult ? (
            <button
              type="button"
              onClick={() => setPressModalOpen(true)}
              style={{
                background: "#e6c680",
                color: "#143d31",
                fontSize: 13.5,
                fontWeight: 700,
                padding: "10px 18px",
                borderRadius: 9,
                cursor: "pointer",
                flexShrink: 0,
                whiteSpace: "nowrap",
                border: 0
              }}
            >
              Download press kit →
            </button>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 8, flex: "1 1 260px", maxWidth: 460 }}>
              <div role="status" style={{ fontSize: 13, fontWeight: 700, color: pressResult.emailed ? "#e6c680" : "#fff", lineHeight: 1.4 }}>
                {pressResult.emailed ? "✓ " : ""}
                {pressResult.headline}
              </div>
              {pressResult.detail ? (
                <div style={{ fontSize: 12.5, color: "#d7e6df", lineHeight: 1.45 }}>{pressResult.detail}</div>
              ) : null}
              {pressResult.downloadPath ? (
                <a
                  href={pressResult.downloadPath}
                  style={{
                    background: "#e6c680",
                    color: "#143d31",
                    fontSize: 13.5,
                    fontWeight: 700,
                    padding: "10px 18px",
                    borderRadius: 9,
                    flexShrink: 0,
                    whiteSpace: "nowrap"
                  }}
                >
                  Download the press kit
                </a>
              ) : null}
            </div>
          )}
        </div>
      </section>

      <section
        style={{
          maxWidth: 1180,
          margin: "0 auto",
          padding: "clamp(32px,4vw,48px) clamp(18px,4vw,40px) clamp(48px,7vw,80px)"
        }}
      >
        <h1
          className="font-display"
          style={{ fontWeight: 700, fontSize: "clamp(26px,3.2vw,36px)", color: "#143d31", margin: "0 0 6px" }}
          {...cms("mediaPage.title")}
        >
          {title || "Media & Press"}
        </h1>
        <p
          style={{ fontSize: 15, color: "#5f6b60", margin: "0 0 22px", maxWidth: 640, lineHeight: 1.6 }}
          {...cms("mediaPage.intro")}
        >
          {intro || "Press coverage, interviews, and features with Marites Allen — newest first."}
        </p>
        <p style={{ margin: "-6px 0 22px" }}>
          <Link
            href="/instagram#press"
            style={{
              display: "inline-flex",
              alignItems: "center",
              minHeight: 44,
              fontSize: 15,
              fontWeight: 700,
              color: "#143d31"
            }}
          >
            Instagram press clips →
          </Link>
        </p>
        {latest && !selectedCategory && !selectedYear ? (
          <div style={{ marginBottom: 28 }}>
            <p
              className="eyebrow"
              style={{
                fontSize: 11,
                margin: "0 0 10px"
              }}
            >
              Latest
            </p>
            <PressCard item={latest} />
          </div>
        ) : null}

        <h2
          className="font-display"
          style={{ fontWeight: 700, fontSize: "clamp(18px,2.2vw,24px)", color: "#143d31", margin: "0 0 6px" }}
        >
          Article directory
        </h2>
        {folders.length > 0 && (
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8, margin: "0 0 18px" }} aria-label="Story type">
            <Link href="/media" style={chipStyle(!selectedCategory)}>
              All <span style={{ color: selectedCategory ? "var(--gold-ink)" : "#143d31", fontWeight: 400 }}>({articlePress.length})</span>
            </Link>
            {folders.map((folder) => {
              const active = selectedCategory === folder.slug;
              return (
                <Link
                  key={folder.slug}
                  href={selectedYear ? `/media?category=${folder.slug}&year=${selectedYear}` : `/media?category=${folder.slug}`}
                  style={chipStyle(active)}
                >
                  {folder.name}{" "}
                  <span style={{ color: active ? "#143d31" : "var(--gold-ink)", fontWeight: 400 }}>({folder.count})</span>
                </Link>
              );
            })}
          </div>
        )}
        {selectedYear === 2027 && selectedCategory !== "social" && repostSummary ? (
          <p style={{ fontSize: 14.5, color: "#3d5348", margin: "0 0 14px", fontWeight: 700 }}>
            Reposted {repostSummary.repostCount} times in {repostSummary.languageCount} languages
          </p>
        ) : null}
        <p style={{ fontSize: 14.5, color: "#6b7268", margin: "0 0 18px" }}>Jump to a year:</p>

        {groupedPress.length === 0 && (
          <p style={{ fontSize: 15, color: "#5f6b60", margin: "8px 0 0" }}>
            {press.length === 0 ? (
              "Stories will show up here once they are published."
            ) : (
              <>
                No stories in this folder. <Link href="/media">See all stories</Link>
              </>
            )}
          </p>
        )}

        <div
          style={{
            position: "sticky",
            top: 72,
            zIndex: 20,
            background: "rgba(246,241,231,0.95)",
            backdropFilter: "blur(8px)",
            padding: "12px 0",
            marginBottom: 8,
            borderBottom: "1px solid rgba(20,61,49,0.1)"
          }}
        >
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {Array.from({ length: 2027 - 2004 + 1 }, (_, index) => 2027 - index).map((y) => {
              const active = selectedYear === y;
              const count = visiblePress.filter((item) => item.year === y).length;
              const params = new URLSearchParams();
              if (selectedCategory) params.set("category", selectedCategory);
              params.set("year", String(y));
              return (
                <Link
                  key={y}
                  href={`/media?${params.toString()}`}
                  style={{
                    fontSize: 13,
                    fontWeight: 700,
                    color: active ? "#143d31" : "#1a4d3e",
                    background: active ? "#e6c680" : "#fffdf8",
                    border: active ? "1.5px solid #e6c680" : "1.5px solid rgba(20,61,49,0.15)",
                    borderRadius: 99,
                    padding: "7px 15px"
                  }}
                >
                  {y} <span style={{ color: active ? "#143d31" : "var(--gold-ink)", fontWeight: 400 }}>({count})</span>
                </Link>
              );
            })}
          </div>
        </div>

        {groupedPress.map((g) => (
          <YearDirectory key={g.id} group={g} />
        ))}
        {selectedCategory || selectedYear ? null : <UndatedMediaList items={undated} />}
      </section>

      <section style={{ background: "#12362a", color: "#fff" }}>
        <div style={{ maxWidth: 1180, margin: "0 auto", padding: "clamp(32px,4vw,50px) clamp(18px,4vw,40px)" }}>
          <h2
            className="font-display"
            style={{ fontWeight: 700, fontSize: "clamp(21px,2.6vw,28px)", margin: "0 0 6px" }}
            {...cms("mediaPage.videosHeading")}
          >
            {videosHeading || "Television & video"}
          </h2>
          <p style={{ fontSize: 15, color: "#a9c6ba", margin: "0 0 20px" }}>
            Including recurring segments on <strong style={{ color: "#e6c680" }}>Marites Allen Live</strong>, her weekly
            Feng Shui broadcast.
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 20 }}>
            {clips.map((v) => (
              <button
                key={`${v.yt}-${v.title}`}
                type="button"
                onClick={() => {
                  setActiveVideoId(v.yt);
                  setVideoModalOpen(true);
                }}
                style={{
                  display: "block",
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(230,198,128,0.2)",
                  borderRadius: 16,
                  overflow: "hidden",
                  cursor: "pointer",
                  textAlign: "left",
                  padding: 0,
                  color: "inherit"
                }}
              >
                <div style={{ aspectRatio: "16/9", position: "relative", background: "#0f3126" }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`https://img.youtube.com/vi/${v.yt}/hqdefault.jpg`}
                    alt={v.title}
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      background: "linear-gradient(180deg,rgba(15,49,38,0.05),rgba(15,49,38,0.35))",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center"
                    }}
                  >
                    <div
                      style={{
                        width: 56,
                        height: 56,
                        borderRadius: "50%",
                        background: "rgba(230,198,128,0.92)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center"
                      }}
                    >
                      <svg width="22" height="22" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z" fill="#143d31" />
                      </svg>
                    </div>
                  </div>
                  <span
                    style={{
                      position: "absolute",
                      top: 12,
                      left: 12,
                      fontSize: 10,
                      fontWeight: 700,
                      letterSpacing: 1,
                      textTransform: "uppercase",
                      color: "#0f3126",
                      background: "#e6c680",
                      borderRadius: 6,
                      padding: "3px 8px"
                    }}
                  >
                    {v.badge}
                  </span>
                </div>
                <div style={{ padding: "16px 18px" }}>
                  <div style={{ fontSize: 12, color: "#9fbcb0", marginBottom: 5 }}>
                    {v.source} · {v.date}
                  </div>
                  <div
                    className="font-display"
                    style={{ fontWeight: 600, fontSize: 16, color: "#fff", lineHeight: 1.3 }}
                  >
                    {v.title}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section style={{ maxWidth: 1180, margin: "0 auto", padding: "clamp(32px,4vw,50px) clamp(18px,4vw,40px)" }}>
        <div
          style={{
            background: "#fffdf8",
            border: "1px solid rgba(20,61,49,0.1)",
            borderRadius: 22,
            padding: "clamp(28px,4vw,48px)",
            display: "flex",
            flexWrap: "wrap",
            gap: 24,
            alignItems: "center",
            justifyContent: "space-between"
          }}
        >
          <div style={{ flex: "1 1 320px" }}>
            <h2
              className="font-display"
              style={{ fontWeight: 700, fontSize: "clamp(24px,3vw,32px)", color: "#143d31", margin: "0 0 8px" }}
            >
              Media &amp; press enquiries
            </h2>
            <p style={{ fontSize: 15, lineHeight: 1.6, color: "#5f6b60", margin: 0 }}>
              For interviews, features, speaking engagements and the annual Chinese New Year forecast, get in touch
              with the team.
            </p>
            <div style={{ marginTop: 16, fontSize: 15, color: "#3d4a41" }}>
              <div style={{ marginBottom: 4 }}>
                ✉ <a href={`mailto:${email}`}>{email}</a>
              </div>
              <div>☎ {phone}</div>
            </div>
          </div>
          <Link
            href="/book"
            style={{
              background: "linear-gradient(160deg,#1a4d3e,#143d31)",
              color: "#fff",
              fontSize: 16,
              fontWeight: 700,
              padding: "16px 30px",
              borderRadius: 12
            }}
          >
            Book Consultation
          </Link>
        </div>
      </section>

      <SiteFooter variant="minimal" />
    </div>
  );
}

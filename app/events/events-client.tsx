"use client";

import Image from "next/image";
import type { EventBodyBlock } from "@/lib/events/cebu-nustar-2026";
import Link from "next/link";
import { useState } from "react";
import { submitSignupAction } from "@/app/signup/actions";
import { EventCountdown } from "@/components/event-countdown";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { cms } from "@/lib/cms/cms-attr";
import type { CopyTalk, CopyVideo } from "@/lib/cms/copy-lines";
import { emailOk } from "@/lib/site-data";

export type ArchiveEventCard = {
  id: string;
  title: string;
  whenLabel: string;
  whereLabel?: string;
  href?: string;
  placeholder?: boolean;
};

export type FeaturedEvent = {
  id: string;
  slug: string;
  title: string;
  eyebrow: string;
  summary: string;
  whenLabel: string;
  whereLabel: string;
  startsAt: string;
  endsAt: string;
  image: string;
  imageWidth: number;
  imageHeight: number;
  imageAlt?: string;
  imageFit?: "cover" | "contain";
  ctaHref: string;
  ctaLabel: string;
  liveHref?: string;
  liveLabel?: string;
  tagline: string;
  body?: EventBodyBlock[];
  ended?: boolean;
};

function EventBody({ blocks }: { blocks: EventBodyBlock[] }) {
  const text = { fontSize: 14.5, lineHeight: 1.65, color: "#c7ddd2", margin: "0 0 12px" } as const;
  return (
    <div>
      {blocks.map((block, index) => {
        if (block.type === "p") {
          return (
            <p key={index} style={text}>
              {block.text}
            </p>
          );
        }
        if (block.type === "list") {
          return (
            <div key={index} style={{ margin: "0 0 12px" }}>
              {block.heading ? (
                <p style={{ ...text, margin: "0 0 4px", color: "#e6c680", fontWeight: 700 }}>{block.heading}</p>
              ) : null}
              <ul style={{ margin: 0, paddingLeft: 20, color: "#c7ddd2", fontSize: 14.5, lineHeight: 1.65 }}>
                {block.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          );
        }
        return (
          <p key={index} style={{ ...text, margin: 0 }}>
            <a href={block.href} target="_blank" rel="noopener noreferrer" style={{ color: "#e6c680", fontWeight: 700 }}>
              {block.text}
            </a>
          </p>
        );
      })}
    </div>
  );
}

const FALLBACK_TALKS: CopyTalk[] = [
  { org: "Manila House Private Club", topic: "Annual CNY Countdown & Welcoming Ritual" },
  { org: "Marco Polo Hotels", topic: "Media conference & annual forecast" },
  { org: "Citibank", topic: "Client event on prosperity and timing" },
  { org: "HSBC", topic: "Client event on the annual forecast" },
  { org: "Accenture", topic: "Corporate talk on workplace Feng Shui" },
  { org: "Unilab", topic: "Corporate talk on business timing" },
  { org: "Nestlé", topic: "Corporate session on prosperity themes" },
  { org: "McDonald's Philippines", topic: "Corporate talk on Feng Shui themes" }
];

const FALLBACK_VIDEOS: CopyVideo[] = [
  { source: "Boy Abunda · The Interviewer", title: "Marites Allen, Philippine Feng Shui Queen", yt: "mswSQ7Utz1s" },
  { source: "Media Conference · Marco Polo", title: "Why 2018 is a Prosperous Year", yt: "4RPYGf1oY_4" },
  { source: "NewsWatch Interviews", title: "Feng Shui Expert on the Year of the Wooden Snake", yt: "r27QpjNfhfk" },
  { source: "ABS-CBN · The Bottomline", title: "Predictions for Each Chinese Zodiac Sign", yt: "xfLMTQCr3og" }
];

export default function EventsPage({
  featuredEvents,
  archiveEvents = [],
  pastEvents = [],
  kicker,
  title,
  intro,
  speakingHeading,
  speaking,
  videosHeading,
  videos
}: {
  featuredEvents: FeaturedEvent[];
  archiveEvents?: ArchiveEventCard[];
  pastEvents?: ArchiveEventCard[];
  kicker?: string;
  title?: string;
  intro?: string;
  speakingHeading?: string;
  speaking?: CopyTalk[];
  videosHeading?: string;
  videos?: CopyVideo[];
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [org, setOrg] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [notes, setNotes] = useState("");
  const [sent, setSent] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [videoModalOpen, setVideoModalOpen] = useState(false);
  const [activeVideoId, setActiveVideoId] = useState<string | null>(null);

  const talks = speaking?.length ? speaking : FALLBACK_TALKS;
  const clips = videos?.length ? videos : FALLBACK_VIDEOS;
  const ready = !!(name && emailOk(email));

  return (
    <div className="page-shell page-enter">
      {videoModalOpen && activeVideoId && (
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
                boxShadow: "0 40px 90px -20px rgba(0,0,0,0.6)",
                background: "#000"
              }}
            >
              <iframe
                src={`https://www.youtube.com/embed/${activeVideoId}?autoplay=1&rel=0`}
                title={clips.find((clip) => clip.yt === activeVideoId)?.title || "Video"}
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
                style={{
                  position: "absolute",
                  top: 10,
                  right: 10,
                  width: 36,
                  height: 36,
                  borderRadius: "50%",
                  background: "rgba(0,0,0,0.55)",
                  color: "#fff",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                  zIndex: 2,
                  border: 0
                }}
                aria-label="Close"
              >
                ×
              </button>
            </div>
          </div>
        </div>
      )}

      <SiteHeader />

      <section
        style={{
          background: "linear-gradient(165deg,#0f3126 0%,#06140f 100%)",
          color: "#fff",
          borderBottom: "1px solid rgba(230,198,128,0.15)"
        }}
      >
        <div style={{ maxWidth: 1180, margin: "0 auto", padding: "clamp(28px,4vw,48px) clamp(18px,4vw,40px)" }}>
          <div style={{ maxWidth: 720, marginBottom: 28 }}>
            <div
              style={{
                fontSize: 12,
                fontWeight: 700,
                letterSpacing: 2.5,
                textTransform: "uppercase",
                color: "#e6c680"
              }}
              {...cms("eventsPage.kicker")}
            >
              {kicker || "Upcoming & featured"}
            </div>
            <h1
              className="font-display"
              style={{
                fontWeight: 700,
                fontSize: "clamp(28px,4vw,42px)",
                margin: "10px 0 10px",
                lineHeight: 1.15
              }}
              {...cms("eventsPage.title")}
            >
              {title || "Events with Marites Allen"}
            </h1>
            <p style={{ fontSize: 16, lineHeight: 1.65, color: "#c7ddd2", margin: 0 }} {...cms("eventsPage.intro")}>
              {intro || "Welcome the Year of the Fire Sheep 2027: forecasts, press events and the Chinese New Year Countdown at Manila House, 5 February 2027."}
            </p>
          </div>

          <div style={{ display: "grid", gap: 22 }}>
            {archiveEvents.map((event) =>
              event.placeholder ? (
                <article key={event.id} className="paper-card">
                  <p className="eyebrow" style={{ fontSize: 11, margin: 0 }}>
                    {event.whenLabel}
                  </p>
                  <h2 className="font-display">{event.title}</h2>
                  <p style={{ margin: 0, fontSize: 15, fontWeight: 700 }}>The information will be up soon.</p>
                </article>
              ) : (
                <article
                  key={event.id}
                  style={{
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid rgba(230,198,128,0.22)",
                    borderRadius: 20,
                    padding: "clamp(20px,3vw,32px)"
                  }}
                >
                  <p className="eyebrow" style={{ fontSize: 11, margin: "0 0 8px", color: "#e6c680" }}>
                    {event.whenLabel}
                  </p>
                  <h2 className="font-display" style={{ color: "#fff", fontSize: "clamp(22px,2.6vw,30px)", margin: "0 0 8px" }}>
                    {event.title}
                  </h2>
                  {event.whereLabel ? (
                    <p style={{ margin: "0 0 14px", color: "#c7ddd2", fontSize: 15 }}>{event.whereLabel}</p>
                  ) : null}
                  {event.href ? (
                    <a href={event.href} target="_blank" rel="noopener noreferrer" style={{ color: "#e6c680", fontWeight: 700 }}>
                      Source
                    </a>
                  ) : null}
                </article>
              )
            )}
            {featuredEvents.map((event) => {
              const isExternal = event.ctaHref.startsWith("http");
              return (
                <article
                  key={event.id}
                  id={event.slug}
                  style={{
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid rgba(230,198,128,0.22)",
                    borderRadius: 20,
                    overflow: "hidden",
                    display: "grid",
                    gridTemplateColumns: "minmax(0, 1.15fr) minmax(0, 1fr)"
                  }}
                  className="eventFeatureCard"
                >
                  <div
                    style={{
                      position: "relative",
                      minHeight: event.imageFit === "contain" ? undefined : 260,
                      background: event.imageFit === "contain" ? "#f6efe4" : "#04120d",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center"
                    }}
                  >
                    <Image
                      src={event.image}
                      alt={event.imageAlt || event.title}
                      width={event.imageWidth}
                      height={event.imageHeight}
                      sizes="(max-width: 900px) 100vw, 55vw"
                      style={{
                        width: "100%",
                        height: event.imageFit === "contain" ? "auto" : "100%",
                        objectFit: event.imageFit || "cover",
                        display: "block"
                      }}
                      priority={event.id === featuredEvents[0]?.id}
                    />
                  </div>
                  <div
                    style={{
                      padding: "clamp(20px,3vw,32px)",
                      display: "flex",
                      flexDirection: "column",
                      gap: 14
                    }}
                  >
                    <div>
                      <span
                        style={{
                          fontSize: 10,
                          fontWeight: 700,
                          letterSpacing: 1.2,
                          textTransform: "uppercase",
                          color: "#143d31",
                          background: "#e6c680",
                          borderRadius: 99,
                          padding: "4px 10px"
                        }}
                      >
                        {event.eyebrow}
                      </span>
                      <h2
                        className="font-display"
                        style={{
                          fontWeight: 700,
                          fontSize: "clamp(20px,2.4vw,26px)",
                          margin: "12px 0 8px",
                          lineHeight: 1.25,
                          color: "#fff"
                        }}
                      >
                        {event.title}
                      </h2>
                      {event.body && event.tagline ? (
                        <p className="font-display" style={{ fontSize: 17, lineHeight: 1.4, color: "#e6c680", margin: "0 0 12px" }}>
                          {event.tagline}
                        </p>
                      ) : null}
                      {event.body ? (
                        <EventBody blocks={event.body} />
                      ) : (
                        <p style={{ fontSize: 14.5, lineHeight: 1.65, color: "#c7ddd2", margin: 0 }}>
                          {event.summary}
                        </p>
                      )}
                    </div>

                    {event.body ? null : (
                      <div style={{ display: "grid", gap: 6, fontSize: 13.5, color: "#e7efe9" }}>
                        <div>
                          <strong style={{ color: "#e6c680" }}>When:</strong> {event.whenLabel}
                        </div>
                        <div>
                          <strong style={{ color: "#e6c680" }}>Where:</strong> {event.whereLabel}
                        </div>
                      </div>
                    )}

                    {event.tagline && !event.body ? (
                      <div style={{ fontSize: 12.5, color: "#9fbcb0", lineHeight: 1.5 }}>{event.tagline}</div>
                    ) : null}

                    <EventCountdown
                      startsAt={event.startsAt}
                      endsAt={event.endsAt}
                      liveHref={event.ended ? undefined : event.liveHref}
                      liveLabel={event.liveLabel}
                    />

                    {!event.ended && event.ctaHref ? (
                      <div style={{ marginTop: "auto", paddingTop: 4 }}>
                        {isExternal ? (
                          <a
                            href={event.ctaHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{
                              display: "inline-block",
                              background: "linear-gradient(160deg,#1a4d3e,#143d31)",
                              border: "1px solid rgba(230,198,128,0.35)",
                              color: "#fff",
                              fontWeight: 700,
                              fontSize: 14,
                              padding: "12px 18px",
                              borderRadius: 10
                            }}
                          >
                            {event.ctaLabel} →
                          </a>
                        ) : (
                          <Link
                            href={event.ctaHref}
                            style={{
                              display: "inline-block",
                              background: "linear-gradient(160deg,#1a4d3e,#143d31)",
                              border: "1px solid rgba(230,198,128,0.35)",
                              color: "#fff",
                              fontWeight: 700,
                              fontSize: 14,
                              padding: "12px 18px",
                              borderRadius: 10
                            }}
                          >
                            {event.ctaLabel} →
                          </Link>
                        )}
                      </div>
                    ) : null}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {pastEvents.length > 0 ? (
        <section style={{ maxWidth: 1180, margin: "0 auto", padding: "clamp(28px,3.6vw,42px) clamp(18px,4vw,40px)" }}>
          <h2 className="font-display" style={{ fontWeight: 700, fontSize: "clamp(24px,3.4vw,32px)", color: "#143d31", margin: "0 0 18px" }}>
            Past events
          </h2>
          <div style={{ display: "grid", gap: 14 }}>
            {pastEvents.map((event) => (
              <article
                key={event.id}
                style={{
                  background: "#fffdf8",
                  border: "1px solid rgba(20,61,49,0.1)",
                  borderRadius: 16,
                  padding: "18px 20px"
                }}
              >
                <p className="eyebrow" style={{ fontSize: 11, margin: "0 0 6px" }}>
                  {event.whenLabel}
                </p>
                <h3 className="font-display" style={{ margin: "0 0 6px", fontSize: 20, color: "#143d31" }}>
                  {event.title}
                </h3>
                {event.whereLabel ? (
                  <p style={{ margin: 0, fontSize: 15, color: "#5f6b60" }}>{event.whereLabel}</p>
                ) : null}
              </article>
            ))}
          </div>
        </section>
      ) : null}

      {featuredEvents.length === 0 ? (
      <section style={{ maxWidth: 1180, margin: "0 auto", padding: "clamp(28px,3.6vw,42px) clamp(18px,4vw,40px)" }}>
        <div
          style={{
            background: "#fffdf8",
            border: "1px solid rgba(20,61,49,0.1)",
            borderRadius: 20,
            padding: "clamp(24px,4vw,40px)",
            display: "flex",
            flexWrap: "wrap",
            gap: 28,
            alignItems: "center",
            boxShadow: "0 16px 40px -24px rgba(20,60,45,0.4)"
          }}
        >
          <div style={{ flex: "0 1 320px", minWidth: 260 }}>
            <div style={{ borderRadius: 16, overflow: "hidden", aspectRatio: "4/3", position: "relative" }}>
              <Image
                src="/images/zip/marites-3.webp"
                alt="Marites Allen event"
                fill
                sizes="320px"
                style={{ objectFit: "cover" }}
              />
            </div>
          </div>
          <div style={{ flex: "1 1 320px", minWidth: 280 }}>
            <span
              style={{
                fontSize: 10,
                fontWeight: 700,
                letterSpacing: 1,
                textTransform: "uppercase",
                color: "#1a4d3e",
                background: "#e6c680",
                borderRadius: 99,
                padding: "3px 10px"
              }}
            >
              Signature annual event
            </span>
            <h2
              className="font-display"
              style={{ fontWeight: 600, fontSize: 24, color: "#143d31", margin: "12px 0 8px" }}
            >
              Chinese New Year Countdown and Welcoming Ritual
            </h2>
            <p style={{ fontSize: 15, lineHeight: 1.65, color: "#5f6b60", margin: 0 }}>
              5 February 2027 at Manila House Private Members Club, Bonifacio Global City. Time: details to follow.
            </p>
          </div>
        </div>
      </section>
      ) : null}

      <section style={{ background: "#efe8d8" }}>
        <div style={{ maxWidth: 1180, margin: "0 auto", padding: "clamp(28px,3.6vw,42px) clamp(18px,4vw,40px)" }}>
          <h2
            className="font-display"
            style={{ fontWeight: 700, fontSize: "clamp(24px,3.4vw,32px)", color: "#143d31", margin: "0 0 24px" }}
            {...cms("eventsPage.speakingHeading")}
          >
            {speakingHeading || "Speaking engagements & corporate talks"}
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(260px,1fr))", gap: 16 }}>
            {talks.map((e) => (
              <div
                key={e.org}
                style={{
                  background: "#fffdf8",
                  border: "1px solid rgba(20,61,49,0.1)",
                  borderRadius: 14,
                  padding: 18
                }}
              >
                <div
                  className="font-display"
                  style={{ fontWeight: 600, fontSize: 16, color: "#143d31", marginBottom: 4 }}
                >
                  {e.org}
                </div>
                <div style={{ fontSize: 13, color: "#6b7268" }}>{e.topic}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ background: "#12362a", color: "#fff" }}>
        <div style={{ maxWidth: 1180, margin: "0 auto", padding: "clamp(28px,3.6vw,42px) clamp(18px,4vw,40px)" }}>
          <h2
            className="font-display"
            style={{ fontWeight: 700, fontSize: "clamp(24px,3.4vw,32px)", margin: "0 0 24px" }}
            {...cms("eventsPage.videosHeading")}
          >
            {videosHeading || "Videos & presentations"}
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))", gap: 18 }}>
            {clips.map((v) => (
              <button
                key={v.yt}
                type="button"
                onClick={() => {
                  setActiveVideoId(v.yt);
                  setVideoModalOpen(true);
                }}
                style={{
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(230,198,128,0.2)",
                  borderRadius: 14,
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
                        width: 50,
                        height: 50,
                        borderRadius: "50%",
                        background: "rgba(230,198,128,0.92)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center"
                      }}
                    >
                      <svg width="20" height="20" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z" fill="#143d31" />
                      </svg>
                    </div>
                  </div>
                </div>
                <div style={{ padding: "14px 16px" }}>
                  <div style={{ fontSize: 12, color: "#9fbcb0", marginBottom: 4 }}>{v.source}</div>
                  <div
                    className="font-display"
                    style={{ fontWeight: 600, fontSize: 15, color: "#fff" }}
                  >
                    {v.title}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section style={{ maxWidth: 820, margin: "0 auto", padding: "clamp(28px,3.6vw,42px) clamp(18px,4vw,40px)" }}>
        <div
          style={{
            background: "#fffdf8",
            border: "1px solid rgba(20,61,49,0.1)",
            borderRadius: 20,
            padding: "clamp(24px,4vw,40px)",
            boxShadow: "0 16px 40px -24px rgba(20,60,45,0.4)"
          }}
        >
          {!sent ? (
            <div>
              <div className="eyebrow" style={{ fontSize: 12 }}>
                Book Marites to speak
              </div>
              <h2
                className="font-display"
                style={{ fontWeight: 700, fontSize: 26, color: "#143d31", margin: "10px 0 8px" }}
              >
                Enquire about a speaking engagement
              </h2>
              <p style={{ fontSize: 14, lineHeight: 1.6, color: "#6b7268", margin: "0 0 22px" }}>
                Tell us about your event and our team will follow up.
              </p>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
                  gap: 14,
                  marginBottom: 14
                }}
              >
                <div>
                  <label style={{ display: "block", fontSize: 12, fontWeight: 700, color: "#3d5348", marginBottom: 5 }}>
                    Full name
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    style={{
                      width: "100%",
                      background: "#f9f5ec",
                      border: "1.5px solid #cdd8d0",
                      borderRadius: 10,
                      padding: "11px 13px",
                      fontFamily: "Lato, system-ui, sans-serif",
                      color: "#2a2a28"
                    }}
                  />
                </div>
                <div>
                  <label style={{ display: "block", fontSize: 12, fontWeight: 700, color: "#3d5348", marginBottom: 5 }}>
                    Email
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@email.com"
                    style={{
                      width: "100%",
                      background: "#f9f5ec",
                      border: "1.5px solid #cdd8d0",
                      borderRadius: 10,
                      padding: "11px 13px",
                      fontFamily: "Lato, system-ui, sans-serif",
                      color: "#2a2a28"
                    }}
                  />
                </div>
                <div>
                  <label style={{ display: "block", fontSize: 12, fontWeight: 700, color: "#3d5348", marginBottom: 5 }}>
                    Organization
                  </label>
                  <input
                    type="text"
                    value={org}
                    onChange={(e) => setOrg(e.target.value)}
                    placeholder="Company / organization"
                    style={{
                      width: "100%",
                      background: "#f9f5ec",
                      border: "1.5px solid #cdd8d0",
                      borderRadius: 10,
                      padding: "11px 13px",
                      fontFamily: "Lato, system-ui, sans-serif",
                      color: "#2a2a28"
                    }}
                  />
                </div>
                <div>
                  <label style={{ display: "block", fontSize: 12, fontWeight: 700, color: "#3d5348", marginBottom: 5 }}>
                    Event date
                  </label>
                  <input
                    type="text"
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    placeholder="e.g. Feb 2027 or TBD"
                    style={{
                      width: "100%",
                      background: "#f9f5ec",
                      border: "1.5px solid #cdd8d0",
                      borderRadius: 10,
                      padding: "11px 13px",
                      fontFamily: "Lato, system-ui, sans-serif",
                      color: "#2a2a28"
                    }}
                  />
                </div>
              </div>
              <div style={{ marginBottom: 18 }}>
                <label style={{ display: "block", fontSize: 12, fontWeight: 700, color: "#3d5348", marginBottom: 5 }}>
                  Tell us about your event
                </label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Event type, audience size, topic of interest…"
                  rows={3}
                  style={{
                    width: "100%",
                    background: "#f9f5ec",
                    border: "1.5px solid #cdd8d0",
                    borderRadius: 10,
                    padding: "11px 13px",
                    fontFamily: "Lato, system-ui, sans-serif",
                    color: "#2a2a28",
                    resize: "none"
                  }}
                />
              </div>
              {error && (
                <div role="alert" style={{ color: "#8b2e2e", fontSize: 13, marginBottom: 10 }}>
                  {error}
                </div>
              )}
              <button
                type="button"
                onClick={async () => {
                  if (!ready || pending) return;
                  setError("");
                  setPending(true);
                  try {
                    const result = await submitSignupAction({
                      kind: "speaking",
                      source: "events",
                      email,
                      name,
                      organization: org,
                      notes,
                      fields: { eventDate }
                    });
                    if (!result.ok) {
                      setError(result.error);
                      return;
                    }
                    setSent(true);
                  } catch {
                    setError("Something went wrong. Please try again.");
                  } finally {
                    setPending(false);
                  }
                }}
                style={{
                  width: "100%",
                  textAlign: "center",
                  background: "linear-gradient(160deg,#1a4d3e,#143d31)",
                  color: "#fff",
                  borderRadius: 12,
                  padding: 14,
                  fontSize: 15,
                  fontWeight: 700,
                  cursor: ready && !pending ? "pointer" : "default",
                  opacity: ready && !pending ? 1 : 0.5,
                  pointerEvents: ready && !pending ? "auto" : "none",
                  border: 0
                }}
              >
                {pending ? "Please wait…" : "Send speaking enquiry"}
              </button>
            </div>
          ) : (
            <div style={{ textAlign: "center" }}>
              <div
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: "50%",
                  background: "#1a4d3e",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: "0 auto 14px",
                  color: "#e6c680",
                  fontSize: 24,
                  fontWeight: 700
                }}
              >
                ✓
              </div>
              <h3 className="font-display" style={{ fontWeight: 700, fontSize: 22, color: "#143d31", margin: "0 0 6px" }}>
                Enquiry received
              </h3>
              <p style={{ fontSize: 14, color: "#6b7268", lineHeight: 1.55 }}>
                Thank you, we&apos;ve received your enquiry. Our team will get back to you soon.
              </p>
            </div>
          )}
        </div>
      </section>

      <SiteFooter variant="minimal" />
    </div>
  );
}

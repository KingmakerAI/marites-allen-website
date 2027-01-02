"use client";

import Image from "next/image";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { PressconGroup, PressconPhoto } from "@/lib/presscon";

function creditLabel(photo: PressconPhoto) {
  return photo.credit?.trim() || "";
}

export function PressconGallery({ groups }: { groups: PressconGroup[] }) {
  const photos = groups.flatMap((group) => group.photos);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);
  const titleId = useId();

  const close = useCallback(() => {
    setOpenIndex(null);
    lastFocus.current?.focus();
  }, []);

  const show = useCallback(
    (index: number) => {
      if (!photos.length) return;
      const next = (index + photos.length) % photos.length;
      setOpenIndex(next);
    },
    [photos.length]
  );

  useEffect(() => {
    function scrollToHash() {
      const parts = window.location.hash.split("#").filter(Boolean);
      const id = parts[parts.length - 1] || "";
      if (!id) return;
      if (parts.length > 1) {
        window.history.replaceState(null, "", `${window.location.pathname}${window.location.search}#${id}`);
      }
      document.getElementById(id)?.scrollIntoView({ block: "start" });
    }
    scrollToHash();
    window.addEventListener("hashchange", scrollToHash);
    return () => window.removeEventListener("hashchange", scrollToHash);
  }, []);

  useEffect(() => {
    if (openIndex === null) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const blocked = [...document.body.children].filter((node) => node !== dialogRef.current);
    for (const node of blocked) node.setAttribute("inert", "");
    closeRef.current?.focus();
    const current = openIndex;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        close();
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        show(current + 1);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        show(current - 1);
      } else if (event.key === "Tab" && dialogRef.current) {
        const focusable = [...dialogRef.current.querySelectorAll<HTMLElement>("button")];
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    }
    document.addEventListener("keydown", onKey);

    const node = dialogRef.current;
    let startX = 0;
    let startY = 0;
    function onTouchStart(event: TouchEvent) {
      startX = event.changedTouches[0]?.clientX ?? 0;
      startY = event.changedTouches[0]?.clientY ?? 0;
    }
    function onTouchMove(event: TouchEvent) {
      const x = event.changedTouches[0]?.clientX ?? 0;
      const y = event.changedTouches[0]?.clientY ?? 0;
      if (Math.abs(x - startX) > Math.abs(y - startY)) event.preventDefault();
    }
    function onTouchEnd(event: TouchEvent) {
      const x = event.changedTouches[0]?.clientX ?? 0;
      const delta = x - startX;
      if (delta <= -40) show(current + 1);
      if (delta >= 40) show(current - 1);
    }
    node?.addEventListener("touchstart", onTouchStart, { passive: true });
    node?.addEventListener("touchmove", onTouchMove, { passive: false });
    node?.addEventListener("touchend", onTouchEnd, { passive: true });

    return () => {
      document.body.style.overflow = previous;
      for (const node of blocked) node.removeAttribute("inert");
      document.removeEventListener("keydown", onKey);
      node?.removeEventListener("touchstart", onTouchStart);
      node?.removeEventListener("touchmove", onTouchMove);
      node?.removeEventListener("touchend", onTouchEnd);
    };
  }, [close, openIndex, show]);

  const active = openIndex === null ? null : photos[openIndex];

  return (
    <section id="press-conferences" style={{ margin: "0 0 36px", scrollMarginTop: 120 }}>
      <h2
        className="font-display"
        style={{ fontWeight: 700, fontSize: "clamp(18px,2.2vw,24px)", color: "#143d31", margin: "0 0 18px" }}
      >
        Press Conferences
      </h2>
      {groups.map((group) => (
        <div key={group.id} id={group.id} style={{ marginBottom: 28, scrollMarginTop: 120 }}>
          <h3
            className="font-display"
            style={{ fontWeight: 700, fontSize: "clamp(16px,2vw,20px)", color: "#143d31", margin: "0 0 12px" }}
          >
            {group.title}
          </h3>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))",
              gap: 10
            }}
          >
            {group.photos.map((photo) => {
              const index = photos.findIndex((item) => item.file === photo.file);
              const credit = creditLabel(photo);
              return (
                <figure key={photo.file} style={{ margin: 0 }}>
                  <button
                    type="button"
                    onClick={(event) => {
                      lastFocus.current = event.currentTarget;
                      setOpenIndex(index);
                    }}
                    aria-label={photo.alt}
                    style={{
                      display: "block",
                      width: "100%",
                      padding: 0,
                      border: "1px solid rgba(20,61,49,0.12)",
                      borderRadius: 12,
                      overflow: "hidden",
                      background: "#efe6d4",
                      cursor: "pointer",
                      minHeight: 44
                    }}
                  >
                    <span style={{ display: "block", position: "relative", aspectRatio: "2 / 3" }}>
                      <Image
                        src={photo.thumb}
                        alt={photo.alt}
                        fill
                        sizes="(max-width: 640px) 46vw, (max-width: 960px) 30vw, 180px"
                        loading="lazy"
                        style={{ objectFit: "cover" }}
                      />
                    </span>
                  </button>
                  {credit ? (
                    <figcaption style={{ margin: "6px 2px 0", fontSize: 12, color: "#5f6b60", lineHeight: 1.35 }}>
                      {credit}
                    </figcaption>
                  ) : null}
                </figure>
              );
            })}
          </div>
        </div>
      ))}

      {active
        ? createPortal(
            <div
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby={titleId}
              onClick={close}
              style={{
                position: "fixed",
                inset: 0,
                zIndex: 230,
                background: "rgba(6,20,15,0.88)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: 16,
                touchAction: "none",
                overscrollBehavior: "contain"
              }}
            >
              <div
                onClick={(event) => event.stopPropagation()}
                style={{ position: "relative", width: "100%", maxWidth: 920 }}
              >
                <p id={titleId} className="sr-only">
                  Press conference photo
                </p>
                <div
                  style={{
                    position: "relative",
                    width: "100%",
                    maxHeight: "78vh",
                    aspectRatio: "3 / 4",
                    background: "#06140f",
                    borderRadius: 14,
                    overflow: "hidden"
                  }}
                >
                  <Image
                    src={active.file}
                    alt={active.alt}
                    fill
                    sizes="(max-width: 960px) 100vw, 920px"
                    style={{ objectFit: "contain" }}
                  />
                </div>
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: 10,
                    alignItems: "center",
                    justifyContent: "space-between",
                    marginTop: 12
                  }}
                >
                  <p style={{ margin: 0, color: "#f6f1e7", fontSize: 14, lineHeight: 1.4, flex: "1 1 220px" }}>
                    {active.alt}
                    {creditLabel(active) ? (
                      <span style={{ display: "block", marginTop: 4, color: "#e6c680" }}>{creditLabel(active)}</span>
                    ) : null}
                  </p>
                  <div style={{ display: "flex", gap: 8 }}>
                    <button
                      type="button"
                      onClick={() => openIndex !== null && show(openIndex - 1)}
                      aria-label="Previous photo"
                      style={navButtonStyle}
                    >
                      ‹
                    </button>
                    <button
                      type="button"
                      onClick={() => openIndex !== null && show(openIndex + 1)}
                      aria-label="Next photo"
                      style={navButtonStyle}
                    >
                      ›
                    </button>
                    <button ref={closeRef} type="button" onClick={close} aria-label="Close" style={navButtonStyle}>
                      ×
                    </button>
                  </div>
                </div>
              </div>
            </div>,
            document.body
          )
        : null}
    </section>
  );
}

const navButtonStyle = {
  width: 44,
  height: 44,
  borderRadius: "50%",
  border: 0,
  background: "rgba(246,241,231,0.94)",
  color: "#143d31",
  fontSize: 22,
  cursor: "pointer"
} as const;

"use client";

import Image from "next/image";
import { useId, useState, type KeyboardEvent } from "react";
import type { December2026Section, December2026Sign, SignArtwork } from "@/lib/december-2026-signs";

function SignArt({ sign, artwork }: { sign: string; artwork: SignArtwork | null }) {
  if (!artwork) {
    return (
      <div className="december-2026__frame">
        <div className="december-2026__fallback">
          <span className="december-2026__monogram" aria-hidden="true">
            {sign.slice(0, 1)}
          </span>
          <strong className="font-display">{sign}</strong>
          <span className="december-2026__slot">Art card to be added</span>
        </div>
      </div>
    );
  }

  const local = artwork.src.startsWith("/");
  return (
    <div className="december-2026__frame">
      {local ? (
        <Image
          src={artwork.src}
          alt={artwork.alt}
          fill
          sizes="(max-width: 759px) 100vw, 220px"
          style={{ objectFit: "cover" }}
        />
      ) : (
        // Art may be supplied later as an https URL on a host Next has not allow-listed.
        // eslint-disable-next-line @next/next/no-img-element
        <img className="december-2026__photo" src={artwork.src} alt={artwork.alt} />
      )}
    </div>
  );
}

function onTabKeyDown(
  event: KeyboardEvent<HTMLButtonElement>,
  index: number,
  signs: December2026Sign[],
  select: (index: number) => void
) {
  const last = signs.length - 1;
  let next = index;
  if (event.key === "ArrowRight" || event.key === "ArrowDown") next = index === last ? 0 : index + 1;
  else if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = index === 0 ? last : index - 1;
  else if (event.key === "Home") next = 0;
  else if (event.key === "End") next = last;
  else return;
  event.preventDefault();
  select(next);
  document.getElementById(`december-2026-tab-${signs[next]?.slug}`)?.focus();
}

export function December2026Horoscope({ section }: { section: December2026Section }) {
  const [active, setActive] = useState(0);
  const titleId = useId();
  const sign = section.signs[active] ?? section.signs[0];
  const panelId = "december-2026-panel";
  if (!sign) return null;

  function select(index: number) {
    setActive(index);
  }

  return (
    <section id="december-2026" className="december-2026" aria-labelledby={titleId}>
      <p className="eyebrow" style={{ fontSize: 12, margin: "0 0 8px" }}>
        {section.eyebrow}
      </p>
      <h2 id={titleId} className="font-display december-2026__title">
        {section.title}
      </h2>
      <div className="december-2026__intro">
        {section.intro.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>

      <div className="december-2026__tabs" role="tablist" aria-label="Twelve animal signs">
        {section.signs.map((item, index) => {
          const selected = item.slug === sign.slug;
          return (
            <button
              key={item.slug}
              id={`december-2026-tab-${item.slug}`}
              type="button"
              role="tab"
              className="december-2026__tab"
              aria-selected={selected}
              aria-controls={panelId}
              tabIndex={selected ? 0 : -1}
              onClick={() => select(index)}
              onKeyDown={(event) => onTabKeyDown(event, index, section.signs, select)}
            >
              {item.sign}
            </button>
          );
        })}
      </div>

      <article
        className="paper-card december-2026__panel"
        role="tabpanel"
        id={panelId}
        aria-labelledby={`december-2026-tab-${sign.slug}`}
      >
        <div className="december-2026__layout">
          <SignArt sign={sign.sign} artwork={sign.artwork} />
          <div>
            <h3 className="font-display december-2026__name">{sign.sign}</h3>
            {sign.birthYears ? <p className="december-2026__years">Birth years {sign.birthYears}</p> : null}
            {sign.starCombo ? <p className="december-2026__badge">{sign.starCombo}</p> : null}
            <div className="december-2026__forecast">
              {sign.forecast.map((paragraph, index) => (
                <p key={`${sign.slug}-${index}`}>{paragraph}</p>
              ))}
            </div>
            {sign.tip ? (
              <aside className="december-2026__tip">
                <p className="eyebrow" style={{ fontSize: 11, margin: 0 }}>
                  Practical note
                </p>
                <p>{sign.tip}</p>
              </aside>
            ) : null}
            <div className="december-2026__shop">
              <p className="eyebrow" style={{ fontSize: 11, margin: "0 0 8px" }}>
                FRIGGA PH
              </p>
              <ul className="december-2026__products">
                {sign.friggaLinks.map((link) => (
                  <li key={link.url}>
                    <a href={link.url} target="_blank" rel="noopener noreferrer">
                      <span>{link.label}</span>
                      <span aria-hidden="true">→</span>
                    </a>
                  </li>
                ))}
              </ul>
              <div className="december-2026__actions">
                <a
                  className="december-2026__cta december-2026__cta--gold"
                  href={sign.destaraUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {sign.destaraLabel}
                </a>
              </div>
            </div>
          </div>
        </div>
      </article>
      {section.closing.length ? (
        <div className="december-2026__closing">
          {section.closing.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
      ) : null}
    </section>
  );
}

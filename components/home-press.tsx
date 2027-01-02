import Link from "next/link";
import { Reveal } from "@/components/reveal";
import type { HomeNewsItem } from "@/lib/home-latest-news";

function StoryLink({ item, featured }: { item: HomeNewsItem; featured?: boolean }) {
  const external = item.href.startsWith("http");
  const className = featured ? "press-card press-card-featured" : "press-card";
  const body = (
    <>
      <span className="press-card-media">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={item.imageUrl} alt="" width={featured ? 960 : 480} height={featured ? 600 : 300} loading={featured ? "eager" : "lazy"} decoding="async" />
      </span>
      <span className="press-card-copy">
        <span className="press-card-date">{item.dateLabel}</span>
        <span className="font-display press-card-title">{item.title}</span>
        <span className="press-card-outlet">{item.outlet}</span>
      </span>
    </>
  );
  if (external) {
    return (
      <a className={className} href={item.href} target="_blank" rel="noopener noreferrer">
        {body}
      </a>
    );
  }
  return (
    <Link className={className} href={item.href}>
      {body}
    </Link>
  );
}

export function HomePress({ items, outletNames }: { items: HomeNewsItem[]; outletNames: string[] }) {
  if (!items.length) return null;
  const [lead, ...rest] = items;
  const shortName = (name: string) =>
    name
      .replace(/\s*\(Philippines\)\s*/g, "")
      .replace("DZRJ 810 AM / Radyo Bandido TV", "DZRJ")
      .trim();
  const wall = [...new Set([...outletNames, ...items.map((item) => shortName(item.outlet.split(" · ")[0]))])].slice(0, 8);
  return (
    <section id="press" className="home-section home-section-cream">
      <Reveal>
        <div className="home-wrap">
          <p className="home-kicker">As featured in</p>
          <div className="home-section-head">
            <h2 className="font-display">Press</h2>
            <Link className="home-text-link" href="/media">
              See all media
            </Link>
          </div>
          <div className="press-wall" aria-label="Outlets that have featured Marites Allen">
            {wall.map((name) => (
              <span key={name} className="font-display">
                {name}
              </span>
            ))}
          </div>
          <div className="press-feature-grid">
            {lead ? <StoryLink item={lead} featured /> : null}
            <div className="press-side-grid">
              {rest.map((item) => (
                <StoryLink key={item.id} item={item} />
              ))}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

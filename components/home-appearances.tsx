import Link from "next/link";
import { Reveal } from "@/components/reveal";
import type { HomeAppearance } from "@/lib/home-appearances";

export function HomeAppearances({
  heading,
  appearances,
  events
}: {
  heading: string;
  appearances: HomeAppearance[];
  events: Array<{ id: string; title: string; whenLabel: string; whereLabel: string; href: string }>;
}) {
  return (
    <section id="appearances" className="home-section home-section-ivory">
      <Reveal>
        <div className="home-wrap">
          <p className="home-kicker">Appearances</p>
          <h2 className="font-display home-section-title">{heading}</h2>
          <p className="home-lede">Recent television, radio and live appearances.</p>
          <ol className="appear-timeline">
            {appearances.map((item) => (
              <li key={item.id}>
                <a href={item.href} target="_blank" rel="noopener noreferrer">
                  <span className="appear-date">{item.dateLabel}</span>
                  <span className="appear-media">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={item.imageUrl} alt="" width={320} height={200} loading="lazy" decoding="async" />
                  </span>
                  <span className="appear-copy">
                    <span className="font-display">{item.title}</span>
                    <span>{item.outlet}</span>
                    <span className="appear-watch">{item.watchLabel}</span>
                  </span>
                </a>
              </li>
            ))}
          </ol>

          <h3 className="font-display appear-events-title">Upcoming events</h3>
          {events.length ? (
            <ul className="appear-events">
              {events.map((event) => (
                <li key={event.id}>
                  <p className="font-display">{event.title}</p>
                  <p className="appear-date">{event.whenLabel}</p>
                  <p>{event.whereLabel}</p>
                  <Link href={event.href.startsWith("/") ? event.href : "/events"}>Event details</Link>
                </li>
              ))}
            </ul>
          ) : (
            <p>
              <Link className="home-text-link" href="/book">
                Book Marites Allen for your event
              </Link>
            </p>
          )}
        </div>
      </Reveal>
    </section>
  );
}

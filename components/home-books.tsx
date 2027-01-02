import { Reveal } from "@/components/reveal";
import type { HomeBooksCopy } from "@/lib/home-books";

function RegionLinks({ links }: { links: Array<{ region: string; href: string }> }) {
  return (
    <div className="book-buy">
      {links.map((link, index) => (
        <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" className={index === 0 ? "book-buy-primary" : "book-buy-region"}>
          {index === 0 ? `Buy · ${link.region}` : link.region}
        </a>
      ))}
    </div>
  );
}

export function HomeBooks({ copy }: { copy: HomeBooksCopy }) {
  return (
    <section id="books" className="home-section home-section-cream">
      <Reveal>
        <div className="home-wrap">
          <p className="home-kicker">The 2027 collection</p>
          <h2 className="font-display home-section-title">{copy.heading}</h2>
          <p className="home-lede">{copy.intro}</p>
          <div className="book-showcase">
            {copy.books.map((book) => (
              <article key={book.id} className="book-panel">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={book.image} alt={book.alt} width={480} height={640} loading="lazy" decoding="async" />
                <h3 className="font-display">{book.name}</h3>
                <RegionLinks links={book.buy} />
              </article>
            ))}
          </div>
          <article className="book-panel book-guides">
            <div className="book-guides-photo">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/presscon/2026/04_2026-10-12_SPACES.webp"
                alt="Marites Allen holds the 2027 Feng Shui Almanac at the 12 October 2026 press conference"
                width={960}
                height={540}
                loading="lazy"
                decoding="async"
              />
            </div>
            <div>
              <h3 className="font-display">{copy.guides.name}</h3>
              <p className="home-lede">{copy.guides.note}</p>
              <div className="guide-covers">
                {copy.guides.signs.map((sign) => (
                  <a key={sign.id} href={sign.href} target="_blank" rel="noopener noreferrer">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={sign.image} alt={`Marites Allen 2027 Horoscope Guide cover, ${sign.label}`} width={120} height={160} loading="lazy" decoding="async" />
                    <span>{sign.label}</span>
                  </a>
                ))}
              </div>
              <RegionLinks links={copy.guides.collections} />
            </div>
          </article>
        </div>
      </Reveal>
    </section>
  );
}

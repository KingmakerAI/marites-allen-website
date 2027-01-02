import Link from "next/link";
import type { HomeNewsItem } from "@/lib/home-latest-news";

export function HomeLatestNews({ items }: { items: HomeNewsItem[] }) {
  if (!items.length) return null;
  return (
    <section style={{ background: "#f7f1e6", borderBottom: "1px solid rgba(20,61,49,0.08)" }}>
      <div style={{ maxWidth: 1180, margin: "0 auto", padding: "clamp(28px,4vw,44px) clamp(18px,4vw,40px)" }}>
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "baseline", justifyContent: "space-between", gap: 12, marginBottom: 18 }}>
          <h2 className="font-display" style={{ margin: 0, fontSize: "clamp(24px,3vw,32px)", color: "#143d31" }}>
            Latest news
          </h2>
          <Link href="/media" style={{ fontSize: 14, fontWeight: 700, color: "#143d31" }}>
            See all media
          </Link>
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 220px), 1fr))",
            gap: 16
          }}
        >
          {items.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              style={{
                display: "flex",
                flexDirection: "column",
                background: "#fffdf8",
                border: "1px solid rgba(20,61,49,0.1)",
                borderRadius: 16,
                overflow: "hidden",
                color: "inherit",
                textDecoration: "none",
                minHeight: 44
              }}
            >
              <span style={{ display: "block", aspectRatio: "16 / 10", background: "#efe6d4" }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.imageUrl}
                  alt=""
                  width={480}
                  height={300}
                  loading="lazy"
                  decoding="async"
                  style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                />
              </span>
              <span style={{ display: "block", padding: "14px 16px 16px" }}>
                <span style={{ display: "block", fontSize: 12, fontWeight: 700, color: "#5c4408" }}>{item.dateLabel}</span>
                <span className="font-display" style={{ display: "block", marginTop: 6, fontSize: 16, lineHeight: 1.35, color: "#143d31" }}>
                  {item.title}
                </span>
                <span style={{ display: "block", marginTop: 6, fontSize: 13, color: "#5f6b60" }}>{item.outlet}</span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

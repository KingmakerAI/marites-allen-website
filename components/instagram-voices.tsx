import {
  GIFTED_DISCLOSURE,
  INSTAGRAM_PRESS,
  INSTAGRAM_TESTIMONIALS,
  type InstagramBrand,
  type InstagramPost
} from "@/lib/instagram-voices";
import styles from "./instagram-voices.module.css";

const cardStyle = {
  background: "#fffdf8",
  border: "1px solid rgba(20,61,49,0.1)",
  borderRadius: 18,
  padding: "22px 22px 18px",
  boxShadow: "0 12px 30px -20px rgba(20,60,45,0.3)",
  display: "flex",
  flexDirection: "column" as const,
  gap: 14,
  minWidth: 0,
  height: "auto"
};

function brandChipStyle(brand: InstagramBrand) {
  if (brand === "FRIGGA") {
    return {
      display: "inline-block",
      whiteSpace: "nowrap" as const,
      fontSize: 12,
      fontWeight: 700,
      letterSpacing: 0.2,
      lineHeight: 1.3,
      color: "#e6c680",
      background: "#143d31",
      borderRadius: 99,
      padding: "5px 10px"
    };
  }
  return {
    display: "inline-block",
      whiteSpace: "nowrap" as const,
      fontSize: 12,
      fontWeight: 700,
      letterSpacing: 0.2,
      lineHeight: 1.3,
      color: "#143d31",
    background: "rgba(230,198,128,0.55)",
    borderRadius: 99,
    padding: "5px 10px"
  };
}

function sourceLabel(post: InstagramPost, index: number) {
  if (post.factualLabel && post.permalinks.length > 1) {
    return `${post.factualLabel} (${index + 1})`;
  }
  return `View @${post.handle} on Instagram`;
}

function PostCard({ post }: { post: InstagramPost }) {
  const initial = post.handle.replace(/[^a-z0-9]/gi, "").charAt(0).toUpperCase() || "M";
  const title = post.factualLabel ?? `@${post.handle}`;
  return (
    <article style={cardStyle}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, alignItems: "center" }}>
        {post.brands.map((brand) => (
          <span key={brand} style={brandChipStyle(brand)}>
            {brand}
          </span>
        ))}
        {post.gifted ? (
          <span
            style={{
              display: "inline-block",
              whiteSpace: "nowrap",
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: 0.2,
              lineHeight: 1.3,
              color: "#143d31",
              background: "#e6c680",
              border: "1px solid #7d5c1c",
              borderRadius: 99,
              padding: "4px 10px"
            }}
          >
            {GIFTED_DISCLOSURE}
          </span>
        ) : null}
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <span
          aria-hidden
          className="font-display"
          style={{
            width: 38,
            height: 38,
            borderRadius: "50%",
            background: "#1a4d3e",
            color: "#e6c680",
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            fontWeight: 700,
            flex: "0 0 auto"
          }}
        >
          {initial}
        </span>
        <div style={{ minWidth: 0 }}>
          <h3 className="font-display" style={{ margin: 0, fontWeight: 700, fontSize: 18, color: "#143d31", lineHeight: 1.3 }}>
            {title}
          </h3>
          {post.factualLabel ? (
            <p style={{ margin: "2px 0 0", fontSize: 13, fontWeight: 700, color: "#3d4a41" }}>@{post.handle}</p>
          ) : null}
          {post.date ? <p style={{ margin: "2px 0 0", fontSize: 12, color: "#6b6862" }}>{post.date}</p> : null}
        </div>
      </div>

      {post.about ? (
        <p style={{ margin: 0, fontSize: 14, lineHeight: 1.5, color: "#5f6b60", overflowWrap: "break-word" }}>
          <span style={{ fontWeight: 700, color: "#143d31" }}>About. </span>
          {post.about}
        </p>
      ) : null}

      {post.quote ? (
        <details className={styles.details} open>
          <summary className={styles.summary}>
            <span style={{ display: "inline-flex", alignItems: "center", minHeight: 44, fontSize: 13, fontWeight: 700, color: "#1a4d3e" }}>
              <span className={styles.whenClosed}>Show full caption</span>
              <span className={styles.whenOpen}>Hide caption</span>
            </span>
          </summary>
          <blockquote
            lang={post.lang}
            style={{
              margin: "4px 0 0",
              fontFamily: "var(--font-playfair), Georgia, serif",
              fontStyle: "italic",
              fontWeight: 500,
              fontSize: "clamp(16px, 1.5vw, 18px)",
              lineHeight: 1.6,
              color: "#2f3d35",
              overflowWrap: "break-word",
              height: "auto"
            }}
          >
            {post.quote}
          </blockquote>
          {post.reply ? (
            <p style={{ margin: "12px 0 0", fontSize: 15, lineHeight: 1.6, color: "#3d4a41", overflowWrap: "break-word" }}>
              <span style={{ fontWeight: 700, color: "#143d31" }}>Reply from @maritesallen: </span>
              {post.reply}
            </p>
          ) : null}
        </details>
      ) : null}

      <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 4 }}>
        {post.permalinks.map((href, index) => (
          <a
            key={href}
            className={styles.source}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-flex",
              alignItems: "center",
              minHeight: 44,
              fontSize: 14,
              fontWeight: 700,
              color: "#1a4d3e"
            }}
          >
            {sourceLabel(post, index)} →
          </a>
        ))}
      </div>
    </article>
  );
}

function PostGrid({ posts }: { posts: readonly InstagramPost[] }) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 440px), 1fr))",
        gap: 20,
        alignItems: "start"
      }}
    >
      {posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </div>
  );
}

export function InstagramVoices() {
  return (
    <div style={{ maxWidth: 1180, margin: "0 auto", padding: "clamp(28px,4vw,48px) clamp(18px,4vw,40px) clamp(48px,7vw,80px)" }}>
      <p className="eyebrow" style={{ fontSize: 12, margin: "0 0 8px" }}>
        From Instagram
      </p>
      <h1
        className="font-display"
        style={{
          fontWeight: 700,
          fontSize: "clamp(30px,4vw,44px)",
          color: "#143d31",
          margin: "0 0 12px",
          lineHeight: 1.15
        }}
      >
        Thank-yous and press clips
      </h1>
      <p style={{ fontSize: 16, lineHeight: 1.65, color: "#5f6b60", margin: "0 0 18px", maxWidth: 680 }}>
        Captions collected from Instagram on 17 December 2026. Each card keeps the original wording and links to that post.
      </p>
      <nav aria-label="On this page" style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 36 }}>
        <a
          className={styles.jump}
          href="#thank-yous"
          style={{
            display: "inline-flex",
            alignItems: "center",
            minHeight: 44,
            fontSize: 14,
            fontWeight: 700,
            color: "#143d31",
            background: "#fffdf8",
            border: "1.5px solid rgba(20,61,49,0.15)",
            borderRadius: 99,
            padding: "0 16px"
          }}
        >
          Testimonials and thank-you posts ({INSTAGRAM_TESTIMONIALS.length})
        </a>
        <a
          className={styles.jump}
          href="#press"
          style={{
            display: "inline-flex",
            alignItems: "center",
            minHeight: 44,
            fontSize: 14,
            fontWeight: 700,
            color: "#143d31",
            background: "#fffdf8",
            border: "1.5px solid rgba(20,61,49,0.15)",
            borderRadius: 99,
            padding: "0 16px"
          }}
        >
          Press and media clips ({INSTAGRAM_PRESS.length})
        </a>
      </nav>

      <section id="thank-yous" style={{ scrollMarginTop: 88 }}>
        <h2 className="font-display" style={{ fontWeight: 700, fontSize: "clamp(24px,3vw,32px)", color: "#143d31", margin: "0 0 8px" }}>
          Testimonials and thank-you posts
        </h2>
        <p style={{ fontSize: 15, lineHeight: 1.6, color: "#5f6b60", margin: "0 0 18px", maxWidth: 640 }}>
          {INSTAGRAM_TESTIMONIALS.length} posts. Captions are shown in full.
        </p>
        <PostGrid posts={INSTAGRAM_TESTIMONIALS} />
      </section>

      <section id="press" style={{ scrollMarginTop: 88, marginTop: 48 }}>
        <h2 className="font-display" style={{ fontWeight: 700, fontSize: "clamp(24px,3vw,32px)", color: "#143d31", margin: "0 0 8px" }}>
          Press and media clips
        </h2>
        <p style={{ fontSize: 15, lineHeight: 1.6, color: "#5f6b60", margin: "0 0 18px", maxWidth: 640 }}>
          {INSTAGRAM_PRESS.length} clips. Posts with no caption use a short factual label and link to each Instagram post.
        </p>
        <PostGrid posts={INSTAGRAM_PRESS} />
      </section>
    </div>
  );
}

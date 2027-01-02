import { officialSocialLinks } from "@/lib/official-social";

function Icon({ id }: { id: string }) {
  const common = { width: 18, height: 18, viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": true as const };
  if (id === "instagram") {
    return (
      <svg {...common}>
        <path d="M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zm0 2a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H7zm5 3.2A3.8 3.8 0 1 1 8.2 12 3.8 3.8 0 0 1 12 8.2zm0 2A1.8 1.8 0 1 0 13.8 12 1.8 1.8 0 0 0 12 10.2zM17.2 6.6a1 1 0 1 1-1 1 1 1 0 0 1 1-1z" />
      </svg>
    );
  }
  if (id === "facebook") {
    return (
      <svg {...common}>
        <path d="M14 9h3V6h-3c-2.2 0-4 1.8-4 4v2H8v3h2v7h3v-7h2.6l.4-3H13v-2c0-.6.4-1 1-1z" />
      </svg>
    );
  }
  if (id === "tiktok") {
    return (
      <svg {...common}>
        <path d="M14 4c.4 2.4 1.8 4 4 4.4V11c-1.5 0-2.8-.5-4-1.3V15a5 5 0 1 1-5-5c.3 0 .7 0 1 .1v2.6A2.5 2.5 0 1 0 12.5 15V4H14z" />
      </svg>
    );
  }
  if (id === "youtube") {
    return (
      <svg {...common}>
        <path d="M22 12.2s0-3.2-.4-4.6c-.2-.9-.9-1.6-1.8-1.8C18.2 5.4 12 5.4 12 5.4s-6.2 0-7.8.4c-.9.2-1.6.9-1.8 1.8C2 9 2 12.2 2 12.2s0 3.2.4 4.6c.2.9.9 1.6 1.8 1.8 1.6.4 7.8.4 7.8.4s6.2 0 7.8-.4c.9-.2 1.6-.9 1.8-1.8.4-1.4.4-4.6.4-4.6zM10 15.2V9.2l5.2 3-5.2 3z" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <path d="M6.5 9H4v11h2.5V9zM5.2 4A1.6 1.6 0 1 0 5.2 7.2 1.6 1.6 0 0 0 5.2 4zM20 13.3c0-2.5-1.3-4.1-3.6-4.1-1.2 0-2.1.6-2.6 1.4V9H11.4c0 .8 0 11 0 11H14v-6.1c0-.3 0-.7.1-.9.3-.7.9-1.4 2-1.4 1.4 0 2 1.1 2 2.6V20H20v-6.7z" />
    </svg>
  );
}

export function SocialIcons({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const color = tone === "light" ? "#f2ede1" : "#143d31";
  const border = tone === "light" ? "rgba(242,237,225,0.35)" : "rgba(20,61,49,0.16)";
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 8, alignItems: "center" }}>
      {officialSocialLinks().map((item) => (
        <a
          key={item.id}
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${item.label}: ${item.handle}`}
          title={item.label}
          style={{
            width: 44,
            height: 44,
            borderRadius: 999,
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            color,
            border: `1px solid ${border}`,
            background: tone === "light" ? "rgba(255,255,255,0.06)" : "#fffdf8",
            textDecoration: "none"
          }}
        >
          <Icon id={item.id} />
        </a>
      ))}
    </div>
  );
}

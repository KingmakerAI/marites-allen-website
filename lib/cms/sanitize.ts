const ALLOWED = new Set([
  "p",
  "br",
  "strong",
  "em",
  "ul",
  "ol",
  "li",
  "a",
  "h1",
  "h2",
  "h3",
  "blockquote",
  "div",
  "section",
  "header",
  "aside",
  "span"
]);

const VOID_TAGS = new Set(["br"]);
const LANGS = new Set(["vi", "en"]);
const CLASS_TOKEN = /^[a-z][a-z0-9_-]{0,40}$/i;

function decodeUrl(value: string) {
  return value
    .replace(/&colon;/gi, ":")
    .replace(/&#0*58;/g, ":")
    .replace(/&#x0*3a;/gi, ":")
    .replace(/[\u0000-\u0020]+/g, "");
}

function safeHref(raw: string) {
  const url = decodeUrl(raw.trim());
  if (!url || /javascript:/i.test(url)) return "";
  if (!/^(https?:|\/|#|mailto:)/i.test(url)) return "";
  return url.replace(/"/g, "");
}

function escapeAttr(value: string) {
  return value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function parseAttrs(raw: string) {
  const attrs: Record<string, string> = {};
  const re = /([a-zA-Z_:][-a-zA-Z0-9_:.]*)\s*=\s*("([^"]*)"|'([^']*)'|([^\s>]+))/g;
  let match: RegExpExecArray | null;
  while ((match = re.exec(raw))) {
    attrs[match[1].toLowerCase()] = match[3] ?? match[4] ?? match[5] ?? "";
  }
  return attrs;
}

function safeClass(raw: string) {
  return raw
    .split(/\s+/)
    .map((token) => token.trim())
    .filter((token) => CLASS_TOKEN.test(token))
    .join(" ");
}

function safeAriaLabel(raw: string) {
  return raw.replace(/[\u0000-\u001F]/g, "").replace(/\s+/g, " ").trim().slice(0, 200);
}

function openTag(name: string, rawAttrs: string) {
  const attrs = parseAttrs(rawAttrs);
  const parts = [name];
  const className = attrs.class ? safeClass(attrs.class) : "";
  if (className) parts.push(`class="${escapeAttr(className)}"`);
  if (attrs.lang && LANGS.has(attrs.lang.toLowerCase())) parts.push(`lang="${attrs.lang.toLowerCase()}"`);
  if ((name === "section" || name === "aside" || name === "header" || name === "div") && attrs["aria-label"]) {
    const label = safeAriaLabel(attrs["aria-label"]);
    if (label) parts.push(`aria-label="${escapeAttr(label)}"`);
  }
  if (name === "a") {
    const url = safeHref(attrs.href || "");
    if (url) {
      parts.push(`href="${url}"`);
      parts.push(`rel="noopener noreferrer"`);
      if (attrs.target === "_blank") parts.push(`target="_blank"`);
    }
  }
  return `<${parts.join(" ")}>`;
}

/** Drop executable or stylesheet blocks, including their inner text. */
function stripRawBlocks(input: string) {
  return input
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "")
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, "")
    .replace(/<script\b[^>]*>[\s\S]*$/gi, "")
    .replace(/<style\b[^>]*>[\s\S]*$/gi, "");
}

/** Walk tags as tokens and keep only the allowlist. Layout classes stay; inline CSS and scripts do not. */
export function sanitizeHtml(input: string) {
  const out: string[] = [];
  const tokens = stripRawBlocks(input).match(/<!--[\s\S]*?-->|<\/?[a-zA-Z][^>]*>|[^<]+/g) || [];
  for (const token of tokens) {
    if (token.startsWith("<!--")) continue;
    if (!token.startsWith("<")) {
      out.push(token.replace(/javascript:/gi, ""));
      continue;
    }
    const parsed = /^<\/?([a-zA-Z0-9]+)([^>]*)>?/.exec(token);
    if (!parsed) continue;
    const name = parsed[1].toLowerCase();
    if (!ALLOWED.has(name)) continue;
    if (token.startsWith("</")) {
      if (!VOID_TAGS.has(name)) out.push(`</${name}>`);
      continue;
    }
    if (VOID_TAGS.has(name)) {
      out.push("<br />");
      continue;
    }
    out.push(openTag(name, parsed[2] || ""));
  }
  return out.join("");
}

function escapeText(value: string) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

/** Keep pasted HTML, and turn plain writing into paragraphs so line breaks survive on the page. */
export function formatArticleBody(input: string) {
  const clean = sanitizeHtml(input || "");
  if (!clean) return "";
  if (/<[a-z][^>]*>/i.test(clean)) return clean;
  return clean
    .split(/\n{2,}/)
    .map((part) => part.trim())
    .filter(Boolean)
    .map((part) => `<p>${escapeText(part).replace(/\n/g, "<br />")}</p>`)
    .join("");
}

export function isBilingualArticleBody(input: string) {
  return /\bzn-bilingual\b/.test(input || "");
}

export function sanitizeText(input: string, max = 4000) {
  return input.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "").slice(0, max).trim();
}

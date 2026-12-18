import type { Metadata } from "next";
import { InstagramVoices } from "@/components/instagram-voices";
import { JsonLd } from "@/components/json-ld";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Instagram thank-yous and press",
  description:
    "Instagram thank-you posts and press clips mentioning Marites Allen and FRIGGA. Captions are shown as written, each linked to the original post.",
  path: "/instagram",
  keywords: ["Marites Allen Instagram", "FRIGGA testimonials", "Feng Shui Queen press"]
});

export default function InstagramPage() {
  return (
    <div className="page-shell page-enter">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Instagram", path: "/instagram" }
        ])}
      />
      <SiteHeader />
      <InstagramVoices />
      <SiteFooter variant="minimal" />
    </div>
  );
}

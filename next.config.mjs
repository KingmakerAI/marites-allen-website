/** @type {import('next').NextConfig} */
const nextConfig = {
  devIndicators: false,
  // Photo and press-kit uploads are allowed up to 4MB. The platform default (1MB) turned larger photos into a generic server error.
  experimental: {
    serverActions: {
      bodySizeLimit: "4mb"
    }
  },
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    remotePatterns: [
      { protocol: "https", hostname: "*.public.blob.vercel-storage.com" },
      { protocol: "https", hostname: "i.ytimg.com" },
      { protocol: "https", hostname: "*.blob.vercel-storage.com" }
    ]
  },
  async redirects() {
    return [
      {
        source: "/booking-experience",
        destination: "/book",
        permanent: true
      },
      { source: "/presskit", destination: "/press-kit", permanent: false },
      { source: "/press-kit.pdf", destination: "/press-kit", permanent: false },
      { source: "/downloads/press-kit.pdf", destination: "/press-kit", permanent: false },
      { source: "/marites-allen-show", destination: "/media", permanent: true },
      { source: "/marites-allen-show/", destination: "/media", permanent: true },
      { source: "/presss/mark-your-calendars-the-supermoon-season-of-2025", destination: "/articles/marites-allen-blog-2025-10", permanent: true },
      { source: "/presss/mark-your-calendars-the-supermoon-season-of-2025/", destination: "/articles/marites-allen-blog-2025-10", permanent: true },
      { source: "/presss/how-to-make-the-most-of-new-lunar-year", destination: "/articles/daily-tribune-2025-2", permanent: true },
      { source: "/presss/how-to-make-the-most-of-new-lunar-year/", destination: "/articles/daily-tribune-2025-2", permanent: true },
      { source: "/presss/chinese-new-year-feng-shui-expert-advises-beauty-queens-to-be-like-a-snake", destination: "/articles/inquirer-net-2025-1", permanent: true },
      { source: "/presss/chinese-new-year-feng-shui-expert-advises-beauty-queens-to-be-like-a-snake/", destination: "/articles/inquirer-net-2025-1", permanent: true },
      { source: "/presss/meet-feng-shui-master-ms-marites-allen-bandila", destination: "/media", permanent: true },
      { source: "/presss/meet-feng-shui-master-ms-marites-allen-bandila/", destination: "/media", permanent: true },
      { source: "/presss/the-year-of-the-rat-good-and-bad-2", destination: "/media", permanent: true },
      { source: "/presss/the-year-of-the-rat-good-and-bad-2/", destination: "/media", permanent: true },
      { source: "/presss/have-you-got-your-own-dzi", destination: "/media", permanent: true },
      { source: "/presss/have-you-got-your-own-dzi/", destination: "/media", permanent: true }
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()"
          },
          {
            key: "Content-Security-Policy",
            value:
              "default-src 'self'; script-src 'self' 'unsafe-inline' https://www.youtube.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com data:; img-src 'self' data: blob: https:; frame-src 'self' https://www.youtube.com https://www.youtube-nocookie.com; connect-src 'self'; frame-ancestors 'self'; base-uri 'self'; form-action 'self'"
          }
        ]
      },
      {
        source: "/images/(.*)",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" }
        ]
      }
    ];
  }
};

export default nextConfig;

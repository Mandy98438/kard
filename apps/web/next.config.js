// The public address: NEXT_PUBLIC_APP_URL if it is a real one, else the Vercel
// production domain. A leftover localhost value must never reach visitors.
const isLocal = (url) => !url || /localhost|127\.0\.0\.1/.test(url);
function siteUrl() {
  const set = process.env.NEXT_PUBLIC_APP_URL;
  if (process.env.NODE_ENV !== "production") return set || "http://localhost:3000";
  if (!isLocal(set)) return set.replace(/\/$/, "");
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  return vercel ? `https://${vercel}` : "https://synopsis12-web.vercel.app";
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  env: { NEXT_PUBLIC_SITE_URL: siteUrl() },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "res.cloudinary.com" },
      { protocol: "https", hostname: "avatars.githubusercontent.com" },
      { protocol: "https", hostname: "media.licdn.com" },
      { protocol: "https", hostname: "lh3.googleusercontent.com" }, // Google avatars
      { protocol: "https", hostname: "pbs.twimg.com" },             // Twitter avatars
      { protocol: "https", hostname: "upload.wikimedia.org" },      // Wikipedia images
      { protocol: "https", hostname: "commons.wikimedia.org" },
    ],
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
          {
            key: "Content-Security-Policy",
            value: [
              "default-src 'self'",
              "script-src 'self' 'unsafe-eval' 'unsafe-inline'",
              "style-src 'self' 'unsafe-inline'",
              // FIX: Added Cloudinary + Google + Twitter avatar hosts
              "img-src 'self' data: blob: https://res.cloudinary.com https://avatars.githubusercontent.com https://media.licdn.com https://lh3.googleusercontent.com https://pbs.twimg.com https://upload.wikimedia.org https://images.unsplash.com",
              // FIX: Added Cloudinary upload API + Upstash — were blocked by 'self' only
              "connect-src 'self' https://api.cloudinary.com https://*.upstash.io wss://*.upstash.io",
              "font-src 'self'",
              "frame-src 'none'",
              "object-src 'none'",
              "base-uri 'self'",
            ].join("; "),
          },
        ],
      },
    ];
  },
};

module.exports = nextConfig;

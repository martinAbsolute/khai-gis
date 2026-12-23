import { withSentryConfig } from "@sentry/nextjs/config"
import type { NextConfig } from "next"
import createNextIntlPlugin from "next-intl/plugin"

const withNextIntl = createNextIntlPlugin()

/**
 * Permanent redirects from the previous site's main pages. Its URLs always had a locale
 * prefix (/uk/..., /en/...); Ukrainian is now unprefixed and English lives under /en.
 * Individual news posts are not redirected.
 */
const formerPages: Array<[from: string, to: string]> = [
  ["/abit", "/admissions"],
  ["/stud", "/education-quality"],
  ["/blog", "/news"],
  ["/blog/international", "/news/international"],
  ["/gisdayteaser", "/gis-day"],
  ["/library", "/"],
  ["/internationalprojects", "/"],
  ["/remotesensingdata", "/"],
]

const nextConfig: NextConfig = {
  cacheComponents: true,
  cacheLife: {
    /**
     * Published content from Convex (lib/content-source.ts). Tags refresh it on every change;
     * this re-checks hourly in the background as a backstop, and keeps serving the last good
     * copy for up to 30 days while a refresh fails (Convex down, say) rather than erroring.
     */
    content: { stale: 5 * 60, revalidate: 60 * 60, expire: 30 * 24 * 60 * 60 },
  },
  partialPrefetching: true,
  trailingSlash: false,
  // Inline the Vercel environment (production, preview or development) for Sentry.
  env: { NEXT_PUBLIC_SENTRY_ENVIRONMENT: process.env.VERCEL_ENV ?? "development" },
  // The share-card route reads these from disk, which file tracing doesn't see.
  outputFileTracingIncludes: {
    "/og/**": [
      "./node_modules/@fontsource/montserrat/files/montserrat-{cyrillic,latin}-{700,900}-normal.woff",
      "./public/images/home/hero.jpg",
      "./public/images/brand/logo-white.png",
    ],
  },
  images: {
    // Uploads from /admin live in Vercel Blob (public store).
    remotePatterns: [{ protocol: "https", hostname: "*.public.blob.vercel-storage.com" }],
  },
  experimental: { globalNotFound: true },
  async redirects() {
    // /uk/... goes straight to the unprefixed URL, in one hop.
    const locales = [
      { prefix: "", target: "" },
      { prefix: "/uk", target: "" },
      { prefix: "/en", target: "/en" },
    ]
    return formerPages
      .flatMap(([from, to]) =>
        locales.map(({ prefix, target }) => ({ source: `${prefix}${from}`, destination: `${target}${to === "/" ? "" : to}` || "/", permanent: true })),
      )
      .concat([
        // Former document URLs (PDFs are linked from khai.edu and elsewhere).
        { source: "/static/blog/docs/:path*", destination: "/docs/:path*", permanent: true },
      ])
  },
  async headers() {
    return [
      { source: "/admin/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] },
      { source: "/admin", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] },
    ]
  },
}

// SENTRY_ORG, SENTRY_PROJECT and SENTRY_AUTH_TOKEN come from Vercel. Without the
// token (local builds) source maps are not uploaded.
export default withSentryConfig(withNextIntl(nextConfig), {
  org: process.env.SENTRY_ORG,
  project: process.env.SENTRY_PROJECT,
  authToken: process.env.SENTRY_AUTH_TOKEN,
  silent: !process.env.CI,
  // Upload all client chunks so library frames resolve too.
  widenClientFileUpload: true,
  sourcemaps: { injectDebugIds: Boolean(process.env.SENTRY_AUTH_TOKEN) },
  telemetry: false,
  bundleSizeOptimizations: { excludeDebugStatements: true },
})

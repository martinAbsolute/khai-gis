import type { ErrorEvent } from "@sentry/nextjs"

// Browser events go through this same-origin path so ad blockers don't drop them.
export const sentryTunnel = { path: "/monitoring" }

// NEXT_PUBLIC_SENTRY_DSN comes from Vercel. Only deployed builds report errors: next.config.ts
// inlines VERCEL_ENV, so `next dev` and local production builds stay silent.
const dsn = process.env.NEXT_PUBLIC_SENTRY_DSN
const environment = process.env.NEXT_PUBLIC_SENTRY_ENVIRONMENT

export const sentryOptions = {
  dsn,
  enabled: process.env.NODE_ENV === "production" && environment !== "development" && Boolean(dsn),
  environment,
  sendDefaultPii: false,
  // Free tier: keep a small trace sample for performance context.
  tracesSampleRate: 0.1,
  beforeSend: (event: ErrorEvent) => (isNetworkFailure(event) ? null : event),
}

// A browser `fetch` that never reached the server (offline phone, dropped Wi-Fi) rejects with a
// bare TypeError; Sentry appends the host. It only says that a visitor lost their connection.
const networkFailure = /^(Failed to fetch|Load failed|NetworkError when attempting to fetch resource\.?)( \(|$)/

function isNetworkFailure(event: ErrorEvent) {
  const exception = event.exception?.values?.at(-1)
  return exception?.type === "TypeError" && networkFailure.test(exception.value ?? "")
}

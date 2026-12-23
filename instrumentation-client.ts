import * as Sentry from "@sentry/nextjs"
import { sentryOptions, sentryTunnel } from "@/lib/sentry"

Sentry.init({
  ...sentryOptions,
  tunnel: sentryTunnel,
  // Replays only for sessions that hit an error (free tier: 50/month).
  replaysSessionSampleRate: 0,
  replaysOnErrorSampleRate: 1,
})

// Load Session Replay after hydration to keep it out of the initial bundle.
if (sentryOptions.enabled) {
  Sentry.lazyLoadIntegration("replayIntegration")
    .then(replayIntegration => Sentry.addIntegration(replayIntegration()))
    .catch(() => {})
}

export const onRouterTransitionStart = Sentry.captureRouterTransitionStart

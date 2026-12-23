import * as Sentry from "@sentry/nextjs"
import { sentryOptions, sentryTunnel } from "@/lib/sentry"

export function register() {
  // Forward the browser's tunnelled events to Sentry.
  Sentry.init({ ...sentryOptions, integrations: [Sentry.serveTunnelIntegration(sentryTunnel)] })
}

export const onRequestError = Sentry.captureRequestError

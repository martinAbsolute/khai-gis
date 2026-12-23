"use client"

import * as Sentry from "@sentry/nextjs"
import { useEffect } from "react"
import "./globals.css"

/** Replaces a root layout that failed. Bilingual, since the locale and translations are unavailable here. */
export default function GlobalError({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    Sentry.captureException(error)
  }, [error])

  return (
    <html lang="uk">
      <body className="grid min-h-dvh place-items-center bg-ink px-6 text-center text-ink-foreground">
        <main className="flex max-w-lg flex-col items-center gap-6">
          <div role="alert" className="space-y-2">
            <h1 className="text-2xl font-black uppercase">Щось пішло не так</h1>
            <p className="text-white/60" lang="en">
              Something went wrong
            </p>
          </div>
          <button
            type="button"
            onClick={() => retry()}
            className="inline-flex h-11 items-center rounded-sm bg-primary px-5 text-sm font-bold tracking-wider text-white uppercase transition-colors hover:bg-primary/90"
          >
            Спробувати ще раз / Try again
          </button>
        </main>
      </body>
    </html>
  )
}

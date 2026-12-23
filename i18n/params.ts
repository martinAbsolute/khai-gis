import { hasLocale } from "next-intl"
import { notFound } from "next/navigation"
import { routing, type Locale } from "./routing"

/**
 * A page's params with a checked locale, or a 404. Paths with a dot (/llms-full.txt) skip the
 * proxy and land on [locale], and pages render alongside the layout, so its check comes too late.
 */
export async function localeParams<T extends { locale: string }>(params: Promise<T>) {
  const resolved = await params
  if (!hasLocale(routing.locales, resolved.locale)) notFound()
  return resolved as T & { locale: Locale }
}

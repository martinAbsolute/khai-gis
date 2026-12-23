import type { Metadata } from "next"
import { getTranslations } from "next-intl/server"
import { AlbumIndex } from "@/components/albums/album-pages"
import { PageStructuredData } from "@/components/site/page-structured-data"
import { Container, PageHeader } from "@/components/site/section"
import type { Locale } from "@/i18n/routing"
import { pageMetadata } from "@/lib/seo"

export async function generateMetadata({ params }: PageProps<"/[locale]/museum">): Promise<Metadata> {
  const { locale } = (await params) as { locale: Locale }
  return pageMetadata({ locale, page: "museum" })
}

export default async function MuseumPage({ params }: PageProps<"/[locale]/museum">) {
  const { locale } = (await params) as { locale: Locale }
  const t = await getTranslations({ locale, namespace: "Museum" })

  return (
    <>
      <PageStructuredData locale={locale} page="museum" />
      <PageHeader title={t("title")} description={t("description")} />
      <Container className="py-12 sm:py-16">
        <AlbumIndex kind="museum" locale={locale} />
      </Container>
    </>
  )
}

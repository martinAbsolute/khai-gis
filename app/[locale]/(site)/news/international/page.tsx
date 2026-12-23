import type { Metadata } from "next"
import { getTranslations } from "next-intl/server"
import { Suspense } from "react"
import { NewsList, NewsListSkeleton } from "@/components/news/news-list"
import { PageStructuredData } from "@/components/site/page-structured-data"
import { Container, PageHeader } from "@/components/site/section"
import type { Locale } from "@/i18n/routing"
import { pageMetadata } from "@/lib/seo"

export async function generateMetadata({ params }: PageProps<"/[locale]/news/international">): Promise<Metadata> {
  const { locale } = (await params) as { locale: Locale }
  return pageMetadata({ locale, page: "international" })
}

export default async function InternationalNewsPage({ params, searchParams }: PageProps<"/[locale]/news/international">) {
  const { locale } = (await params) as { locale: Locale }
  const t = await getTranslations({ locale, namespace: "News" })

  return (
    <>
      <PageStructuredData locale={locale} page="international" />
      <PageHeader title={t("internationalTitle")} description={t("internationalDescription")} />
      <Container className="py-12 sm:py-16">
        <Suspense fallback={<NewsListSkeleton />}>
          <PagedNewsList category="international" searchParams={searchParams} />
        </Suspense>
      </Container>
    </>
  )
}

/** Reads ?page= (request time), so it streams in under the static header. */
async function PagedNewsList({
  category,
  searchParams,
}: {
  category?: "international"
  searchParams: PageProps<"/[locale]/news/international">["searchParams"]
}) {
  const { page } = await searchParams
  return <NewsList category={category} page={Number(Array.isArray(page) ? page[0] : page) || 1} />
}

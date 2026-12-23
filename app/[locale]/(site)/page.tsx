import type { Metadata } from "next"
import { Hero } from "@/components/home/hero"
import { AboutSection, EmploymentSection, PartnersSection, ProgramsSection, StudentServicesSection, TeamSection } from "@/components/home/sections"
import { PageStructuredData } from "@/components/site/page-structured-data"
import { localeParams } from "@/i18n/params"
import { pageMetadata } from "@/lib/seo"

export async function generateMetadata({ params }: PageProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await localeParams(params)
  return pageMetadata({ locale, page: "home" })
}

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale } = await localeParams(params)

  return (
    <>
      <PageStructuredData locale={locale} page="home" />
      <Hero />
      <ProgramsSection />
      <StudentServicesSection />
      <TeamSection />
      <AboutSection />
      <PartnersSection />
      <EmploymentSection />
    </>
  )
}

import type { Metadata } from "next"
import type { Locale } from "next-intl"
import { setRequestLocale } from "next-intl/server"

import { alternatesFor } from "@/i18n/metadata"
import { Menu } from "@/components/menu/menu"
import { Hero } from "@/components/hero/hero"
import { AboutMe } from "@/components/about-me/about-me"
import { Projects } from "@/components/projects/projects"
import { Experience } from "@/components/experience/experience"
import { Skills } from "@/components/skills/skills"
import { Education } from "@/components/education/education"
import { Contact } from "@/components/contact/contact"
import { Footer } from "@/components/footer/footer"

export async function generateMetadata({
  params,
}: PageProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params

  return { alternates: alternatesFor(locale as Locale, "/") }
}

export default async function Home({ params }: PageProps<"/[locale]">) {
  const { locale } = await params
  setRequestLocale(locale as Locale)

  return (
    <>
      <Menu />
      <Hero />
      <main className="flex flex-1 flex-col items-center justify-center gap-6 p-8">
        <AboutMe />
        <Projects />
        <Experience />
        <Skills />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

"use client"

import { useLocale, useTranslations } from "next-intl"
import { Fragment } from "react"

import { getPathname, usePathname } from "@/i18n/navigation"
import { routing } from "@/i18n/routing"

export function LanguageSwitcher() {
  const t = useTranslations("LanguageSwitcher")
  const current = useLocale()
  const pathname = usePathname()

  return (
    <nav aria-label={t("label")} className="flex items-center gap-1">
      {routing.locales.map((locale, index) => (
        <Fragment key={locale}>
          {index > 0 && <span aria-hidden="true">|</span>}
          <a
            href={getPathname({ locale, href: pathname })}
            hrefLang={locale}
            aria-current={locale === current ? "true" : undefined}
            className="rounded-full px-2.5 py-1 text-caption aria-[current=true]:font-bold"
          >
            {t(locale)}
          </a>
        </Fragment>
      ))}
    </nav>
  )
}

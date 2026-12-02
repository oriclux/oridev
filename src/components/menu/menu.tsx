"use client"

import { useEffect, useState } from "react"
import { useTranslations } from "next-intl"

import { LanguageSwitcher } from "@/components/language-switcher"
import { ThemeToggle } from "@/components/theme-toggle"
import styles from "./menu.module.css"

// Mismos `id` que las secciones de la página.
const SECTIONS = [
  "projects",
  "experience",
  "skills",
  "education",
  "contact",
] as const

type SectionId = (typeof SECTIONS)[number]

export function Menu() {
  const t = useTranslations("Menu")
  const scrolled = useScrolledPastHero()
  const active = useActiveSection()

  return (
    // `data-scrolled`: sobre el hero el menú es transparente y sin enlaces;
    // al bajar gana fondo y muestra las secciones.
    <header className={styles.menu} data-scrolled={scrolled}>
      <a className={styles.menu__brand} href="#">
        oriclux.dev
      </a>

      <nav
        className={styles.menu__sections}
        aria-label={t("label")}
        // Ocultos sobre el hero: que tampoco se alcancen con el teclado.
        inert={!scrolled}
      >
        <ul className={styles.menu__list}>
          {SECTIONS.map((id) => (
            <li key={id}>
              <a
                className={styles.menu__link}
                href={`#${id}`}
                aria-current={active === id ? "location" : undefined}
              >
                {t(id)}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className={styles.menu__actions}>
        <LanguageSwitcher />
        <ThemeToggle />
      </div>
    </header>
  )
}

/** `true` cuando el hero está a punto de terminar (lo marca `data-hero`;
    su alto incluye el recorrido de la expansión). */
function useScrolledPastHero() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const update = () => {
      const hero = document.querySelector<HTMLElement>("[data-hero]")
      const end = hero
        ? hero.offsetHeight - window.innerHeight * 0.2
        : window.innerHeight * 0.8
      setScrolled(window.scrollY > end)
    }

    update()
    window.addEventListener("scroll", update, { passive: true })
    window.addEventListener("resize", update)

    return () => {
      window.removeEventListener("scroll", update)
      window.removeEventListener("resize", update)
    }
  }, [])

  return scrolled
}

/** Sección que ocupa la franja central de la pantalla. */
function useActiveSection() {
  const [active, setActive] = useState<SectionId | null>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id as SectionId)
        }
      },
      // Franja estrecha a media altura: solo una sección a la vez.
      { rootMargin: "-45% 0px -55% 0px" },
    )

    for (const id of SECTIONS) {
      const section = document.getElementById(id)
      if (section) observer.observe(section)
    }

    return () => observer.disconnect()
  }, [])

  return active
}

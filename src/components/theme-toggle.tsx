"use client"

import { Moon, Sun } from "lucide-react"
import { useTranslations } from "next-intl"

import { THEME_STORAGE_KEY, type Theme } from "@/lib/theme"

// Sin `data-theme` el tema lo decide el sistema, así que hay que resolverlo.
function currentTheme(): Theme {
  const stored = document.documentElement.dataset.theme

  if (stored === "light" || stored === "dark") return stored

  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light"
}

export function ThemeToggle() {
  const t = useTranslations("ThemeToggle")

  const toggle = () => {
    const next: Theme = currentTheme() === "dark" ? "light" : "dark"

    document.documentElement.dataset.theme = next
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next)
    } catch {
      // Sin almacenamiento (modo privado…): el cambio dura hasta recargar.
    }
  }

  // Sin estado de React: el servidor no conoce el tema, así que los dos
  // iconos y textos se renderizan y el CSS (`dark:`) muestra el que toca.
  // Así no hay desajuste al hidratar ni parpadeo del icono.
  return (
    <button
      type="button"
      onClick={toggle}
      className="flex size-9 cursor-pointer items-center justify-center rounded-full"
    >
      <span className="dark:hidden">
        <Moon aria-hidden="true" className="size-5" />
        <span className="sr-only">{t("toDark")}</span>
      </span>
      <span className="hidden dark:inline">
        <Sun aria-hidden="true" className="size-5" />
        <span className="sr-only">{t("toLight")}</span>
      </span>
    </button>
  )
}

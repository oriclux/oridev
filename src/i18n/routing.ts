import { defineRouting } from "next-intl/routing"

export const routing = defineRouting({
  // El orden es el del selector de idioma.
  locales: ["en", "es"],
  // Idioma del contenido original: se sirve sin prefijo (`/`), el resto
  // bajo `/<locale>/`.
  defaultLocale: "es",
  localePrefix: "as-needed",
})

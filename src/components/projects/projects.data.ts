/** Datos que no se traducen. Los textos de cada proyecto están en
    `messages/*.json`, en `Projects.items.<id>`. Orden: más reciente primero. */

/** Imagen provisional para los proyectos que aún no tienen la suya. */
export const PLACEHOLDER_IMAGE = "/bg-dark.png"

export type ProjectId =
  "stoa-ui" | "caes" | "nrg-consulting" | "seroil-gas-ahorro" | "triggers"

/** Tipo de enlace: decide la etiqueta que se muestra (ver `linkLabels` en
    `projects.tsx`). */
export type LinkType = "web" | "docs" | "npm" | "playStore" | "appStore"

export type ProjectLink = { type: LinkType; href: string }

export type ProjectData = {
  id: ProjectId
  title: string
  /** `null` = en curso: se muestra la etiqueta traducida «Ahora». */
  year: string | null
  personal: boolean
  /** En el orden en que se muestran. */
  links?: ProjectLink[]
  /** Ruta en `public/`, p. ej. `/projects/caes.jpg`. */
  image?: string
}

export const projects: ProjectData[] = [
  {
    id: "stoa-ui",
    title: "Stoa-ui",
    year: null,
    personal: true,
    links: [
      { type: "web", href: "https://stoa-ui.com" },
      {
        type: "docs",
        href: "https://oriclux.github.io/stoa-ui/?path=/docs/welcome--docs",
      },
      { type: "npm", href: "https://www.npmjs.com/package/@oriclux/stoa" },
    ],
  },
  {
    id: "caes",
    title: "CAES",
    year: "2024",
    personal: false,
    links: [{ type: "web", href: "https://caes.digital/es" }],
  },
  {
    id: "nrg-consulting",
    title: "NRG Consulting",
    year: "2024",
    personal: false,
    links: [{ type: "web", href: "https://www.nrgconsulting.com/" }],
  },
  {
    id: "seroil-gas-ahorro",
    title: "Seroil Gas Ahorro",
    year: "2024",
    personal: false,
    links: [{ type: "web", href: "https://seroilgasahorro.com/en" }],
  },
  {
    id: "triggers",
    title: "Triggers",
    year: "2024",
    personal: false,
    links: [
      {
        type: "playStore",
        href: "https://play.google.com/store/apps/details?id=com.nrg.triggers",
      },
      {
        type: "appStore",
        href: "https://apps.apple.com/es/app/5g-triggers/id6476554909",
      },
    ],
  },
]

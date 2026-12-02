import type { ReactNode } from "react"

import { RevealItem } from "@/components/reveal/reveal"
import styles from "./section.module.css"

type SectionProps = {
  /** Ancla para enlazar desde el menú (`#projects`…). */
  id: string
  title: string
  description?: string
  children: ReactNode
}

export function Section({ id, title, description, children }: SectionProps) {
  const titleId = `${id}-title`

  return (
    // El encabezado y cada fila (`TimelineItem`) caen en cascada al entrar
    // en pantalla.
    <section id={id} className={styles.section} aria-labelledby={titleId}>
      <RevealItem as="header" className={styles.section__header}>
        <h2 id={titleId} className={styles.section__title}>
          {title}
        </h2>
        {description && (
          <p className={styles.section__description}>{description}</p>
        )}
      </RevealItem>
      {children}
    </section>
  )
}

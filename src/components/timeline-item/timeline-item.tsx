import type { ReactNode } from "react"
import { ChevronDown } from "lucide-react"

import { RevealItem } from "@/components/reveal/reveal"
import styles from "./timeline-item.module.css"

type TimelineItemProps = {
  /** Columna izquierda: año, rango de fechas o categoría. */
  label: ReactNode
  title?: ReactNode
  /** Línea bajo el título (empresa, centro…). Siempre visible. */
  meta?: ReactNode
  /** Contenido desplegable. Sin él, la fila es estática. */
  children?: ReactNode
  /** Siempre visible, bajo el desplegable (enlaces, etiquetas…). */
  footer?: ReactNode
  /** Las filas con el mismo `group` se abren de una en una. */
  group?: string
}

/** Fila de una lista con la etiqueta a la izquierda y el contenido a la
    derecha. Se usa dentro de un `<ul>` o `<ol>`.

    Los hijos directos del contenido aparecen escalonados al abrir; los que
    lleven `data-reveal` (imágenes) se descubren además de arriba abajo. */
export function TimelineItem({
  label,
  title,
  meta,
  children,
  footer,
  group,
}: TimelineItemProps) {
  return (
    // Cae en cascada al entrar en pantalla.
    <RevealItem as="li" className={styles["timeline-item"]}>
      <span className={styles["timeline-item__label"]}>{label}</span>

      <div className={styles["timeline-item__body"]}>
        {children ? (
          // Desplegable nativo: funciona sin JS y con teclado. Los enlaces
          // van en `footer`, fuera del `summary`, porque un elemento
          // interactivo dentro de él no es accesible.
          <details className={styles["timeline-item__details"]} name={group}>
            <summary className={styles["timeline-item__summary"]}>
              <span className={styles["timeline-item__heading"]}>
                <h3 className={styles["timeline-item__title"]}>{title}</h3>
                {meta && (
                  <span className={styles["timeline-item__meta"]}>{meta}</span>
                )}
              </span>
              <ChevronDown
                className={styles["timeline-item__chevron"]}
                aria-hidden="true"
              />
            </summary>
            <div className={styles["timeline-item__content"]}>{children}</div>
          </details>
        ) : (
          <div className={styles["timeline-item__heading"]}>
            {title && (
              <h3 className={styles["timeline-item__title"]}>{title}</h3>
            )}
            {meta && (
              <div className={styles["timeline-item__meta"]}>{meta}</div>
            )}
          </div>
        )}

        {footer && (
          <div className={styles["timeline-item__footer"]}>{footer}</div>
        )}
      </div>
    </RevealItem>
  )
}

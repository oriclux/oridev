"use client"

import { useRef, type CSSProperties, type ReactNode } from "react"
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react"

import styles from "./scroll-expand.module.css"

type ScrollExpandProps = {
  /** Contenido del `<h1>`. */
  title: ReactNode
  /** Lo que va bajo el nombre (rol, datos, botones). */
  children: ReactNode
}

/** Hero que se expande con el scroll (idea del «Scroll Expansion Hero» de
    21st.dev, sin bloquear el scroll): la sección es más alta que la
    pantalla y su contenido se queda fijo mientras se recorre. Al bajar,
    solo la foto cambia: pasa de tarjeta a pantalla completa; el nombre y
    la presentación se quedan donde están.

    Solo escribe el avance (`--p`, 0–1) en la sección; todos los tamaños y
    posiciones salen de ahí en el CSS. */
export function ScrollExpand({ title, children }: ScrollExpandProps) {
  const ref = useRef<HTMLElement>(null)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  })
  // Expandida al 80 % del recorrido: el último tramo se queda en pantalla
  // completa antes de pasar a la siguiente sección.
  const progress = useTransform(scrollYProgress, [0, 0.8], [0, 1])

  return (
    <motion.section
      ref={ref}
      className={styles["scroll-expand"]}
      // El menú mide esta sección para saber cuándo mostrar las secciones.
      data-hero
      // Con «reducir movimiento» se queda en el estado inicial (y el CSS
      // quita el recorrido extra).
      style={{ "--p": reduceMotion ? 0 : progress } as CSSProperties}
    >
      <div className={styles["scroll-expand__stage"]}>
        <div className={styles["scroll-expand__media"]} aria-hidden="true" />

        <div className={styles["scroll-expand__content"]}>
          <h1 className={styles["scroll-expand__title"]}>{title}</h1>
          {children}
        </div>
      </div>
    </motion.section>
  )
}

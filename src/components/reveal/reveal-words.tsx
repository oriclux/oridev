"use client"

import { Fragment } from "react"
import { motion, useReducedMotion, type Variants } from "motion/react"

/** Tramo de texto; `strong` marca los que van destacados. */
export type TextSegment = { text: string; strong?: boolean }

type RevealWordsProps = {
  segments: TextSegment[]
  className?: string
  /** Clase de los tramos destacados (`<strong>`). */
  strongClassName?: string
}

// `custom` = «reducir movimiento»: entonces todo aparece al instante. Las
// variantes son siempre las mismas para que el HTML del servidor y el del
// navegador coincidan al hidratar.
const paragraph: Variants = {
  hidden: {},
  visible: (instant: boolean) => ({
    transition: { staggerChildren: instant ? 0 : 0.025 },
  }),
}

// Cada palabra sube un poco y pasa de desenfocada a nítida.
const word: Variants = {
  hidden: { opacity: 0, y: 12, filter: "blur(8px)" },
  visible: (instant: boolean) => ({
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: instant
      ? { duration: 0 }
      : { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  }),
}

/** Párrafo que aparece palabra a palabra al entrar en pantalla, una sola
    vez. Las palabras son `inline-block` para poder moverlas; los espacios
    quedan fuera, como texto normal, así el párrafo parte líneas igual. */
export function RevealWords({
  segments,
  className,
  strongClassName,
}: RevealWordsProps) {
  const instant = Boolean(useReducedMotion())

  return (
    <motion.p
      className={className}
      initial="hidden"
      // Con «reducir movimiento», visible sin esperar al scroll.
      animate={instant ? "visible" : undefined}
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      variants={paragraph}
      custom={instant}
    >
      {segments.map((segment, segmentIndex) => {
        const words = segment.text.split(/(\s+)/)
        const content = words.map((part, index) =>
          /^\s+$/.test(part) || !part ? (
            <Fragment key={index}>{part}</Fragment>
          ) : (
            <motion.span
              key={index}
              style={{ display: "inline-block" }}
              variants={word}
              custom={instant}
            >
              {part}
            </motion.span>
          ),
        )

        return segment.strong ? (
          <strong key={segmentIndex} className={strongClassName}>
            {content}
          </strong>
        ) : (
          <Fragment key={segmentIndex}>{content}</Fragment>
        )
      })}
    </motion.p>
  )
}

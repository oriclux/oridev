"use client"

import { useState } from "react"
import {
  motion,
  useReducedMotion,
  type HTMLMotionProps,
  type Variants,
} from "motion/react"

/** Etiquetas que pueden aparecer en cascada. */
type Tag = "header" | "li" | "div"

// Cae desde un poco más arriba y aparece. `custom` = retraso en segundos,
// o `null` para aparecer al instante («reducir movimiento»).
const item: Variants = {
  hidden: { opacity: 0, y: -24 },
  visible: (delay: number | null) => ({
    opacity: 1,
    y: 0,
    transition:
      delay === null
        ? { duration: 0 }
        : { duration: 0.6, ease: [0.22, 1, 0.36, 1], delay },
  }),
}

// Los elementos que entran en pantalla a la vez (al cargar o con un scroll
// rápido) forman una tanda: cada uno espera un poco más que el anterior.
const STEP = 0.09
const BURST_WINDOW_MS = 150
let lastEnter = 0
let position = 0

function nextDelay() {
  const now = performance.now()
  if (now - lastEnter > BURST_WINDOW_MS) position = 0
  lastEnter = now
  return STEP * position++
}

// Props de Motion (sus `onDrag`… no son los del DOM).
type RevealProps = Omit<HTMLMotionProps<"div">, "ref"> & { as?: Tag }

/** Cae en cascada cuando entra en pantalla, una sola vez. */
export function RevealItem({ as = "div", ...props }: RevealProps) {
  const reduceMotion = useReducedMotion()
  const [delay, setDelay] = useState<number | null>(null)
  const Component = motion[as] as typeof motion.div

  return (
    <Component
      variants={item}
      // Siempre `hidden` al principio, también con «reducir movimiento»:
      // el servidor no puede saberlo y el HTML debe coincidir al hidratar.
      // En ese caso se muestra al instante, sin esperar al scroll.
      initial="hidden"
      animate={reduceMotion || delay !== null ? "visible" : undefined}
      custom={reduceMotion ? null : delay}
      viewport={{ once: true, amount: 0.2 }}
      onViewportEnter={() => {
        if (delay === null) setDelay(nextDelay())
      }}
      {...props}
    />
  )
}

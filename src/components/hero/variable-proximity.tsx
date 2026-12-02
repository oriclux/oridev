"use client"

import { useEffect, useRef } from "react"

import styles from "./variable-proximity.module.css"

type VariableProximityProps = {
  text: string
  /** Distancia (en múltiplos del tamaño de letra) a la que empieza a
      notarse el efecto. */
  radius?: number
}

/** Cada letra engorda según lo cerca que pase el cursor (idea de
    «Variable Proximity» de React Bits). Escribe `--p` (0–1) en cada letra;
    el grosor lo calcula el CSS a partir del grosor del título, así sigue
    también su animación de scroll. */
export function VariableProximity({
  text,
  radius = 1.2,
}: VariableProximityProps) {
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const root = ref.current
    if (!root) return
    // Solo con ratón y sin «reducir movimiento».
    if (!window.matchMedia("(hover: hover)").matches) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    const letters = Array.from(root.children) as HTMLElement[]
    let frame = 0
    let pointer: { x: number; y: number } | null = null

    const update = () => {
      frame = 0
      const reach = parseFloat(getComputedStyle(root).fontSize) * radius || 1

      for (const letter of letters) {
        let p = 0
        if (pointer) {
          const box = letter.getBoundingClientRect()
          const dx = pointer.x - (box.left + box.width / 2)
          const dy = pointer.y - (box.top + box.height / 2)
          // Suavizado cuadrático: crece despacio de lejos y rápido al final.
          p = Math.max(0, 1 - Math.hypot(dx, dy) / reach) ** 2
        }
        letter.style.setProperty("--p", p.toFixed(3))
      }
    }

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    const onMove = (event: PointerEvent) => {
      pointer = { x: event.clientX, y: event.clientY }
      schedule()
    }
    const onLeave = () => {
      pointer = null
      schedule()
    }

    window.addEventListener("pointermove", onMove)
    document.documentElement.addEventListener("pointerleave", onLeave)
    // El scroll mueve las letras bajo un cursor quieto.
    window.addEventListener("scroll", schedule, { passive: true })

    return () => {
      window.removeEventListener("pointermove", onMove)
      document.documentElement.removeEventListener("pointerleave", onLeave)
      window.removeEventListener("scroll", schedule)
      cancelAnimationFrame(frame)
    }
  }, [radius])

  return (
    <span ref={ref} className={styles["variable-proximity"]}>
      {Array.from(text).map((letter, index) => (
        <span key={index} className={styles["variable-proximity__letter"]}>
          {letter}
        </span>
      ))}
    </span>
  )
}

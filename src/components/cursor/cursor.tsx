"use client"

import { useEffect, useRef } from "react"
import styles from "./cursor.module.css"

const INTERACTIVE =
  "a, button, summary, label, select, input, textarea, [role='button']"
// Cuánto recorre el anillo hacia el puntero en cada frame (0–1).
const RING_EASE = 0.2

export function Cursor() {
  const ringRef = useRef<HTMLDivElement>(null)
  const dotRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Solo con ratón o trackpad: en pantallas táctiles no hay puntero.
    if (!window.matchMedia("(pointer: fine)").matches) return

    const ring = ringRef.current
    const dot = dotRef.current
    if (!ring || !dot) return

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches
    const html = document.documentElement
    const target = { x: 0, y: 0 }
    const current = { x: 0, y: 0 }
    let frame = 0

    // Oculta el cursor nativo solo cuando el propio ya funciona.
    html.dataset.customCursor = ""

    const render = () => {
      current.x += (target.x - current.x) * RING_EASE
      current.y += (target.y - current.y) * RING_EASE
      ring.style.translate = `${current.x}px ${current.y}px`
      frame = requestAnimationFrame(render)
    }

    const onMove = (event: PointerEvent) => {
      target.x = event.clientX
      target.y = event.clientY
      dot.style.translate = `${target.x}px ${target.y}px`

      if (reduceMotion) ring.style.translate = dot.style.translate
      ring.dataset.visible = dot.dataset.visible = "true"

      const interactive = (event.target as Element).closest(INTERACTIVE)
      ring.dataset.active = String(Boolean(interactive))
    }

    const onLeave = () => {
      ring.dataset.visible = dot.dataset.visible = "false"
    }

    window.addEventListener("pointermove", onMove)
    html.addEventListener("pointerleave", onLeave)
    if (!reduceMotion) frame = requestAnimationFrame(render)

    return () => {
      window.removeEventListener("pointermove", onMove)
      html.removeEventListener("pointerleave", onLeave)
      cancelAnimationFrame(frame)
      delete html.dataset.customCursor
    }
  }, [])

  return (
    <>
      <div ref={ringRef} className={styles.ring} aria-hidden="true" />
      <div ref={dotRef} className={styles.dot} aria-hidden="true" />
    </>
  )
}

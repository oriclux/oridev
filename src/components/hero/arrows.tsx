import type { SVGProps } from "react"

// Flechas «dibujadas a mano» del hero. Trazadas sobre el diseño: cada
// viewBox mide lo mismo en px que en el mockup con el título a 277px.
type ArrowProps = SVGProps<SVGSVGElement>

/** `shaft`: el cuerpo curvo; `head`: la punta. Van en trazos separados
    porque se dibujan uno tras otro (ver `.arrow` en hero.module.css). */
function Arrow({
  shaft,
  head,
  viewBox,
  ...props
}: ArrowProps & { shaft: string; head: string }) {
  return (
    <svg
      viewBox={viewBox}
      fill="none"
      stroke="currentColor"
      strokeWidth={4.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {/* `pathLength="1"`: el CSS anima el dibujo con `stroke-dashoffset`
          sin tener que medir la longitud de cada trazo. */}
      <path d={shaft} pathLength={1} vectorEffect="non-scaling-stroke" />
      <path d={head} pathLength={1} vectorEffect="non-scaling-stroke" />
    </svg>
  )
}

/** Del texto de «Cris» hacia arriba, a su foto. */
export const ArrowUp = (props: ArrowProps) => (
  <Arrow
    viewBox="0 0 149 214"
    shaft="M145 210C60 212 22 160 29 8"
    head="M3 27L29 5L57 19"
    {...props}
  />
)

/** Del saludo hacia abajo, a la foto de «tina». */
export const ArrowDown = (props: ArrowProps) => (
  <Arrow
    viewBox="0 0 145 130"
    shaft="M5 2C0 70 60 92 133 123"
    head="M90 118L135 125L140 88"
    {...props}
  />
)

/** Del texto de la foto de fondo hacia las montañas. */
export const ArrowCurve = (props: ArrowProps) => (
  <Arrow
    viewBox="0 0 110 185"
    shaft="M5 10C75 30 95 100 68 178"
    head="M47 142L67 180L105 158"
    {...props}
  />
)

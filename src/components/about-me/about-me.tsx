import { useTranslations } from "next-intl"

import { RevealWords, type TextSegment } from "@/components/reveal/reveal-words"
import styles from "./about-me.module.css"

/** Parte el mensaje en tramos normales y `<strong>…</strong>`. */
function toSegments(text: string): TextSegment[] {
  return text
    .split(/(<strong>.*?<\/strong>)/)
    .filter(Boolean)
    .map((part) => {
      const match = part.match(/^<strong>(.*)<\/strong>$/)
      return match ? { text: match[1], strong: true } : { text: part }
    })
}

export const AboutMe = () => {
  const t = useTranslations("AboutMe")

  return (
    <section className={styles["about-me"]} aria-label={t("label")}>
      {/* Párrafo y no encabezado: es texto corrido, aunque vaya grande.
          Aparece palabra a palabra al entrar en pantalla. */}
      <RevealWords
        className={styles["about-me__text"]}
        strongClassName={styles["about-me__highlight"]}
        segments={toSegments(t.raw("text"))}
      />
    </section>
  )
}

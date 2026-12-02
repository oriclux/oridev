import { useTranslations } from "next-intl"

import { Section } from "@/components/section/section"
import { TimelineItem } from "@/components/timeline-item/timeline-item"

/** Centros y años; el nombre de la titulación está en `messages/*.json`. */
const EDUCATION = [
  {
    id: "master-web",
    years: "2023 – 2024",
    institution: "Universidad Europea de Madrid",
  },
  {
    id: "grado-diseno",
    years: "2019 – 2023",
    institution: "Universitat Oberta de Catalunya",
  },
  {
    id: "ciclo-superior-daw",
    years: "2017 – 2018",
    institution: "CIFP Villa de Agüimes",
  },
] as const

export function Education() {
  const t = useTranslations("Education")

  return (
    <Section id="education" title={t("title")}>
      <ul>
        {EDUCATION.map(({ id, years, institution }) => (
          <TimelineItem
            key={id}
            label={years}
            title={t(`degrees.${id}`)}
            meta={institution}
          />
        ))}
      </ul>
    </Section>
  )
}

import { useTranslations } from "next-intl"

import { Section } from "@/components/section/section"
import { TimelineItem } from "@/components/timeline-item/timeline-item"
import { experiences } from "./experience.data"
import styles from "./experience.module.css"

export function Experience() {
  const t = useTranslations("Experience")

  return (
    <Section id="experience" title={t("title")}>
      <ul>
        {experiences.map(({ id, company, role, from, to }) => (
          <TimelineItem
            key={id}
            group="experience"
            // Un año suelto si empezó y acabó el mismo año.
            label={from === to ? from : `${from} – ${to ?? t("present")}`}
            title={t(`roles.${role}`)}
            meta={company}
          >
            <p className={styles.experience__description}>
              {t(`items.${id}.description`)}
            </p>
          </TimelineItem>
        ))}
      </ul>
    </Section>
  )
}

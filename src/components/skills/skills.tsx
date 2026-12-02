import type { CSSProperties } from "react"
import { useTranslations } from "next-intl"

import { TimelineItem } from "@/components/timeline-item/timeline-item"
import { Section } from "@/components/section/section"
import styles from "./skills.module.css"

const GROUPS = ["frontend", "design", "tooling"] as const

export function Skills() {
  const t = useTranslations("Skills")

  return (
    <Section id="skills" title={t("title")}>
      <ul>
        {GROUPS.map((group) => (
          <TimelineItem
            key={group}
            label={t(`groups.${group}.title`)}
            meta={
              <ul className={styles.skills__list}>
                {t
                  .raw(`groups.${group}.items`)
                  .map((skill: string, index: number) => (
                    <li
                      key={skill}
                      className={styles.skills__item}
                      // Posición en la lista: escalona su aparición (ver CSS).
                      style={{ "--i": index } as CSSProperties}
                    >
                      {skill}
                    </li>
                  ))}
              </ul>
            }
          />
        ))}
      </ul>
    </Section>
  )
}

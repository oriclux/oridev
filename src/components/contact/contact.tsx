import { useTranslations } from "next-intl"
import { ArrowUpRight } from "lucide-react"

import { Section } from "@/components/section/section"
import { TimelineItem } from "@/components/timeline-item/timeline-item"
import styles from "./contact.module.css"
import Link from "next/link"

const CHANNELS = [
  {
    label: "Email",
    value: "cristinabosasanchez@gmail.com",
    href: "mailto:cristinabosasanchez@gmail.com",
    external: false,
  },
  {
    label: "LinkedIn",
    value: "in/cristina-bosa",
    href: "https://www.linkedin.com/in/cristina-bosa/",
    external: true,
  },
  {
    label: "GitHub",
    value: "oriclux",
    href: "https://github.com/oriclux",
    external: true,
  },
]

export function Contact() {
  const t = useTranslations("Contact")

  return (
    <Section id="contact" title={t("title")}>
      <ul>
        {CHANNELS.map(({ label, value, href, external }) => (
          <TimelineItem
            key={label}
            label={label}
            title={
              <Link
                className={styles.contact__link}
                href={href}
                {...(external && {
                  target: "_blank",
                  rel: "me noopener noreferrer",
                })}
              >
                <span className={styles.contact__value}>{value}</span>
                <ArrowUpRight
                  className={styles.contact__icon}
                  aria-hidden="true"
                />
                {external && <span className="sr-only">{t("newTab")}</span>}
              </Link>
            }
          />
        ))}
      </ul>
    </Section>
  )
}

import Image from "next/image"
import { useTranslations } from "next-intl"
import { ExternalLink } from "lucide-react"
import Link from "next/link"

import { Section } from "@/components/section/section"
import { TimelineItem } from "@/components/timeline-item/timeline-item"
import { type LinkType, projects } from "./projects.data"
import styles from "./projects.module.css"

export function Projects() {
  const t = useTranslations("Projects")

  // Nombres propios: no se traducen, salvo la documentación.
  const linkLabels: Record<LinkType, string> = {
    web: "Web",
    docs: t("docs"),
    npm: "npm",
    playStore: "Play Store",
    appStore: "App Store",
  }

  return (
    <Section id="projects" title={t("title")}>
      <ul>
        {projects.map((project) => {
          return (
            <TimelineItem
              key={project.id}
              group="projects"
              label={project.year ?? t("now")}
              title={project.title}
              footer={
                <>
                  <span>
                    {t(project.personal ? "personal" : "professional")}
                  </span>
                  {project.links?.map((link) => (
                    <Link
                      key={link.href}
                      className={styles.projects__link}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {linkLabels[link.type]}
                      <ExternalLink
                        className={styles.projects__icon}
                        aria-hidden="true"
                      />
                      <span className="sr-only">{t("newTab")}</span>
                    </Link>
                  ))}
                </>
              }
            >
              <p className={styles.projects__description}>
                {t(`items.${project.id}.description`)}
              </p>
              {project.image && (
                <Image
                  className={styles.projects__image}
                  data-reveal
                  src={project.image}
                  alt=""
                  width={1280}
                  height={832}
                  sizes="(min-width: 768px) 70vw, 100vw"
                />
              )}
            </TimelineItem>
          )
        })}
      </ul>
    </Section>
  )
}

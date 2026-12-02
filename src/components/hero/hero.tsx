import { useTranslations } from "next-intl"
import { MapPin } from "lucide-react"

import { VariableProximity } from "./variable-proximity"
import styles from "./hero.module.css"

const cx = (...classes: (string | false | undefined)[]) =>
  classes.filter(Boolean).join(" ")

export function Hero() {
  const t = useTranslations("Hero")

  return (
    <section className={styles.hero}>
      <div className={styles.content}>
        {/* Cada letra engorda al acercar el cursor (`VariableProximity`). */}
        <h1 className={styles.content__title}>
          <VariableProximity text={`${t("cris")}${t("tina")}`} />
        </h1>

        {/* Rol, datos y llamadas a la acción, bajo el nombre. */}
        <div className={styles.intro}>
          <p className={styles.intro__role}>{t("role")}</p>
          <ul className={styles.intro__facts}>
            <li className={styles.intro__fact}>
              <MapPin className={styles.intro__icon} aria-hidden="true" />
              {t("location")}
            </li>
            <li className={cx(styles.intro__fact, styles.intro__status)}>
              <span className={styles.intro__dot} aria-hidden="true" />
              {t("available")}
            </li>
          </ul>
          <div className={styles.intro__actions}>
            <a
              className={cx(
                styles.intro__action,
                styles["intro__action--primary"],
              )}
              href="#projects"
            >
              {t("ctaProjects")}
            </a>
            <a className={styles.intro__action} href="#contact">
              {t("ctaContact")}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

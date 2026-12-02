import { useTranslations } from "next-intl"
import { MapPin } from "lucide-react"

import { ScrollExpand } from "./scroll-expand"
import { VariableProximity } from "./variable-proximity"
import styles from "./hero.module.css"

const cx = (...classes: (string | false | undefined)[]) =>
  classes.filter(Boolean).join(" ")

export function Hero() {
  const t = useTranslations("Hero")

  return (
    // Al bajar, la foto crece de tarjeta a pantalla completa
    // (`ScrollExpand`). Cada letra engorda al acercar el cursor
    // (`VariableProximity`).
    <ScrollExpand
      title={<VariableProximity text={`${t("cris")}${t("tina")}`} />}
    >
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
    </ScrollExpand>
  )
}

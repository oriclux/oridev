import { Link } from "@/i18n/navigation"
import styles from "./footer.module.css"

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footer__content}>
        <Link className={styles.footer__brand} href="/">
          oriclux.dev
        </Link>
        {/* Página estática: el año es el del último despliegue. */}
        <span>{new Date().getFullYear()}</span>
      </div>
    </footer>
  )
}

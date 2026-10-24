import { LanguageSwitcher } from "@/components/language-switcher"
import { ThemeToggle } from "@/components/theme-toggle"
import styles from "./menu.module.css"

export function Menu() {
  return (
    <nav className={styles.menu}>
      <div>oriclux.dev</div>
      <div className={styles.actions}>
        <LanguageSwitcher />
        <ThemeToggle />
      </div>
    </nav>
  )
}

import Image from "next/image"
import { Gochi_Hand } from "next/font/google"
import { useTranslations } from "next-intl"

import { ArrowCurve, ArrowDown, ArrowUp } from "./arrows"
import styles from "./hero.module.css"

// Letra manuscrita de las notas que aparecen al hacer hover.
const hand = Gochi_Hand({ weight: "400", subsets: ["latin"] })

const cx = (...classes: (string | false | undefined)[]) =>
  classes.filter(Boolean).join(" ")

// Todo lo que aparece al hacer hover es decorativo (`aria-hidden`, fotos
// con `alt=""`): el título se sigue leyendo como «Cristina».
export function Hero() {
  const t = useTranslations("Hero")

  return (
    <section className={styles.hero}>
      <div className={styles.content}>
        <h1 className={styles.content__title}>
          <span className={styles.content__word}>
            {t("cris")}
            <span aria-hidden="true" className={styles.reveal}>
              <Photo src="/bg-dark.png" className={styles["photo--cris"]} />
              <span
                className={cx(
                  hand.className,
                  styles.note,
                  styles["note--profession"],
                )}
              >
                {t("profession")}
              </span>
              <ArrowUp
                className={cx(styles.arrow, styles["arrow--profession"])}
              />
            </span>
          </span>
          <span className={styles.content__word}>
            {t("tina")}
            <span aria-hidden="true" className={styles.reveal}>
              <Photo src="/me.jpg" className={styles["photo--tina"]} />
              <span
                className={cx(
                  hand.className,
                  styles.note,
                  styles["note--greeting"],
                )}
              >
                {t("greeting")}
              </span>
              <ArrowDown
                className={cx(styles.arrow, styles["arrow--greeting"])}
              />
              {/* Describe la foto de fondo, que cambia con el tema. */}
              <span
                className={cx(
                  hand.className,
                  styles.note,
                  styles["note--place"],
                )}
              >
                <span className="dark:hidden">{t("bg-white")}</span>
                <span className="hidden dark:inline">{t("bg-dark")}</span>
              </span>
              <ArrowCurve
                className={cx(styles.arrow, styles["arrow--place"])}
              />
            </span>
          </span>
        </h1>
      </div>
    </section>
  )
}

function Photo({ src, className }: { src: string; className?: string }) {
  return (
    <span className={cx(styles.photo, className)}>
      {/* `unoptimized`: el optimizador de Next necesita el binding de
          imágenes de Cloudflare, que no está configurado. */}
      <Image src={src} alt="" fill sizes="36rem" unoptimized />
    </span>
  )
}

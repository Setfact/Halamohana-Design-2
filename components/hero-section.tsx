import { ArrowDown } from "lucide-react"
import Link from "next/link"
import { homeCopy, type HomeLanguage } from "@/lib/home-copy"
import styles from "./hero-section.module.css"

export default function HeroSection({ language }: { language: HomeLanguage }) {
  const copy = homeCopy[language]
  return (
    <section id="home-hero" aria-labelledby="home-hero-title" className={styles.hero}>
      <div className={styles.intro}>
        <h1 id="home-hero-title" className={styles.title}>
          {copy.title[0]}{" "}<em>{copy.title[1]}</em>
        </h1>
        <p className={styles.lead}>{copy.intro}</p>
        <Link className={styles.primaryLink} href="#about">
          {copy.cta}<ArrowDown size={15} aria-hidden="true" />
        </Link>
      </div>
      <div className={styles.scene}>
        <picture>
          <source media="(max-width: 599px)" srcSet="/images/home-hero/fox-team-mobile.webp" width="740" height="501" />
          <img
            src="/images/home-hero/fox-team-1774.webp"
            srcSet="/images/home-hero/fox-team-1040.webp 1040w, /images/home-hero/fox-team-1774.webp 1774w"
            sizes="(min-width: 1192px) 1192px, 100vw"
            fetchPriority="high" width={1774} height={887} alt={copy.heroAlt}
          />
        </picture>
      </div>
    </section>
  )
}

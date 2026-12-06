import { ArrowUpRight } from "lucide-react"
import { homeCopy, type HomeLanguage } from "@/lib/home-copy"
import styles from "./hero-section.module.css"

export default function AboutSection({ language }: { language: HomeLanguage }) {
  const copy = homeCopy[language]
  return (
    <section id="about" aria-labelledby="about-heading" className={styles.about}>
      <div className={styles.aboutInner}>
        <img
          src="/images/home-hero/px-atrium-1120.webp"
          srcSet="/images/home-hero/px-atrium-580.webp 580w, /images/home-hero/px-atrium-1120.webp 1120w"
          sizes="(min-width: 1240px) 560px, (min-width: 768px) 47vw, 90vw"
          width={1120} height={840} loading="lazy" alt={copy.atriumAlt}
        />
        <div>
          <h2 id="about-heading">{copy.about}</h2>
          <p>{copy.profile}</p>
          <a className={styles.textLink} href="/about">{copy.aboutLink}<ArrowUpRight size={17} aria-hidden="true" /></a>
        </div>
      </div>
    </section>
  )
}

import { homeCopy, type HomeLanguage } from "@/lib/home-copy"
import styles from "./hero-section.module.css"

export default function StatsSection({ language }: { language: HomeLanguage }) {
  const copy = homeCopy[language]
  return (
    <section id="stats" aria-label={copy.factsTitle} className={styles.facts}>
      <dl>
        {["2013", "225", "2"].map((value, index) => (
          <div key={value}>
            <dt>{copy.facts[index]}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

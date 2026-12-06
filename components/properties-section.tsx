import { ArrowUpRight } from "lucide-react"
import { homeCopy, type HomeLanguage } from "@/lib/home-copy"
import styles from "./hero-section.module.css"

export default function PropertiesSection({ language }: { language: HomeLanguage }) {
  const copy = homeCopy[language]
  const properties = [
    { id: "fox-hotel", name: "FOX Hotel Pekanbaru", image: "fox-pool", alt: copy.hotelAlt, text: copy.hotelDescription },
    { id: "pekanbaruxchange", name: "Pekanbaru Xchange", image: "px-facade", alt: copy.mallAlt, text: copy.mallDescription },
  ]

  return (
    <section id="properties" aria-labelledby="properties-heading" className={styles.properties}>
      <div className={styles.propertiesInner}>
        <header className={styles.propertyHeader}>
          <h2 id="properties-heading">{copy.properties}</h2>
          <p>Jl. Riau No. 147, Pekanbaru</p>
        </header>
        <div className={styles.propertyGrid}>
          {properties.map(property => (
            <article key={property.id}>
              <a className={styles.propertyLink} href={`/properties#${property.id}`} aria-labelledby={`name-${property.id}`}>
                <div className={styles.propertyPhoto}>
                  <img src={`/images/home-hero/${property.image}-1120.webp`}
                    srcSet={`/images/home-hero/${property.image}-580.webp 580w, /images/home-hero/${property.image}-1120.webp 1120w`}
                    sizes="(min-width: 1240px) 550px, (min-width: 640px) 45vw, 90vw"
                    width={1120} height={property.id === "fox-hotel" ? 747 : 840}
                    loading="lazy" alt={property.alt} />
                </div>
                <div className={styles.propertyName}>
                  <h3 id={`name-${property.id}`}>{property.name}</h3>
                  <ArrowUpRight size={20} aria-hidden="true" />
                </div>
              </a>
              <p>{property.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

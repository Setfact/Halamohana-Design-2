import Link from 'next/link'
import type { HomeV1Content } from '@/lib/home-v1-data'
import { PrimaryButton } from './PrimaryButton'

interface NewsSectionProps {
  data: HomeV1Content['news']
}

export function NewsSection({ data }: NewsSectionProps) {
  return (
    <section className="section_blog">
      <div className="container-main">
        <div className="section-header-wrapper">
          <div className="section-header is-narrow">
            <div className="section-eyebrow">
              <div className="section-eyebrow-dot" />
              <div className="section-eyebrow-text">{data.eyebrow}</div>
            </div>
            <h2 className="heading-style-2">{data.title}</h2>
          </div>
          <PrimaryButton label={data.ctaLabel} href={data.ctaHref ?? '/news'} variant="green" />
        </div>

        <div role="list" className="blog-list">
          {data.items.map((post) => (
            <article key={post.title} role="listitem" className="blog-card">
              <Link href={post.href} className="blog-card-image-wrapper">
                <img
                  src={post.image}
                  loading="lazy"
                  width={900}
                  height={740}
                  alt={post.alt}
                  className="blog-card-image"
                />
                <div aria-hidden="true" className="blog-card-read">
                  {data.readLabel}
                </div>
              </Link>

              <div className="blog-card-content">
                <div className="blog-card-meta">
                  <div className="blog-card-meta-text">{post.date}</div>
                  <div className="blog-card-meta-dot" />
                  <div className="blog-card-meta-text">{post.category}</div>
                </div>
                <Link href={post.href} className="blog-card-title-link">
                  <h3 className="blog-card-title">{post.title}</h3>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

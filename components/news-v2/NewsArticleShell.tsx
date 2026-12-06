'use client'

import Link from 'next/link'
import { useState } from 'react'
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Link2,
  Mail,
} from 'lucide-react'
import type { HomeLanguage } from '@/lib/home-copy'
import { homeV1Data } from '@/lib/home-v1-data'
import { newsV2Data, type NewsArticleItem } from '@/lib/news-v2-data'
import { FooterV1Section } from '@/components/home-v1/FooterV1Section'
import '../home-v1/home-v1.css'
import './news-v2.css'

interface NewsArticleShellProps {
  language: HomeLanguage
  article: NewsArticleItem
}

export function NewsArticleShell({ language, article }: NewsArticleShellProps) {
  const [copied, setCopied] = useState(false)

  const content = newsV2Data[language]
  const footerData = homeV1Data[language].footer
  const newsHref = language === 'id' ? '/news?lang=id' : '/news'
  const articleHref = (slug: string) =>
    language === 'id' ? `/news/${slug}?lang=id` : `/news/${slug}`

  const relatedArticles = content.articles.filter((item) => item.slug !== article.slug)

  async function handleCopyLink() {
    if (typeof window === 'undefined') return
    try {
      await navigator.clipboard.writeText(window.location.href)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2400)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div lang={language} className="hm-home-v1 hm-news-v2">
      <main className="main-wrapper">
        <article className="article-page">
          <div className="container-main">
            <div className="article-container">
              {/* Top Back & Copy Link Bar */}
              <div className="article-top-bar">
                <Link href={newsHref} className="article-back-link">
                  <ArrowLeft size={15} aria-hidden="true" />
                  <span>{content.detail.backToNewsLabel}</span>
                </Link>

                <button
                  type="button"
                  className="article-copy-btn"
                  onClick={handleCopyLink}
                >
                  {copied ? (
                    <>
                      <Check size={14} aria-hidden="true" />
                      <span>{content.detail.copiedLabel}</span>
                    </>
                  ) : (
                    <>
                      <Link2 size={14} aria-hidden="true" />
                      <span>{content.detail.copyLinkLabel}</span>
                    </>
                  )}
                </button>
              </div>

              {/* Article Metadata & Headline */}
              <header className="article-header">
                <div className="news-meta-line">
                  <span className="news-meta-cat">{article.categoryLabel}</span>
                  <span className="news-meta-dot" aria-hidden="true" />
                  <time dateTime={article.isoDate}>{article.dateDisplay}</time>
                  <span className="news-meta-dot" aria-hidden="true" />
                  <span>{article.location}</span>
                  <span className="news-meta-dot" aria-hidden="true" />
                  <span>{article.readTime}</span>
                </div>
                <h1 className="article-title">{article.title}</h1>
              </header>

              {/* Editorial Hero Photograph */}
              <figure className="article-hero-figure">
                <img
                  src={article.image}
                  alt={article.imageAlt}
                  width={article.imageWidth}
                  height={article.imageHeight}
                  loading="eager"
                  fetchPriority="high"
                  className="article-hero-img"
                />
              </figure>

              {/* Full Official Press Release Copy */}
              <div className="article-prose">
                {article.paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}

                {article.quoteBlock && (
                  <div className="article-quote">
                    <blockquote>&ldquo;{article.quoteBlock.quote}&rdquo;</blockquote>
                    <div className="article-quote-author">
                      {article.quoteBlock.author}{' '}
                      <span className="article-quote-role">
                        · {article.quoteBlock.role}
                      </span>
                    </div>
                  </div>
                )}

                {article.wbsCallout && (
                  <section className="article-wbs-card" aria-label={article.wbsCallout.heading}>
                    <h2 className="article-wbs-title">{article.wbsCallout.heading}</h2>
                    <p className="article-wbs-intro">{article.wbsCallout.intro}</p>
                    <ul className="article-wbs-list">
                      {article.wbsCallout.items.map((item) => (
                        <li key={item}>
                          <CheckCircle2
                            size={16}
                            className="article-wbs-check"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="article-wbs-note">{article.wbsCallout.confidentialityNote}</p>
                    <div className="article-wbs-email-box">
                      <span className="article-wbs-email-label">
                        {article.wbsCallout.emailLabel}
                      </span>
                      <a
                        href={`mailto:${article.wbsCallout.email}`}
                        className="article-wbs-email-link"
                      >
                        <Mail size={16} aria-hidden="true" />
                        <span>{article.wbsCallout.email}</span>
                      </a>
                    </div>
                  </section>
                )}

                {article.closingNote && <p>{article.closingNote}</p>}
              </div>

              {/* Bottom Action Strip */}
              <div className="article-action-strip">
                <Link href={newsHref} className="article-back-link">
                  <ArrowLeft size={15} aria-hidden="true" />
                  <span>{content.detail.backToNewsLabel}</span>
                </Link>

                {article.relatedPropertyLink &&
                  (article.relatedPropertyLink.isExternal ? (
                    <a
                      href={article.relatedPropertyLink.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="article-ext-link"
                    >
                      <span>{article.relatedPropertyLink.label}</span>
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </a>
                  ) : (
                    <Link
                      href={article.relatedPropertyLink.href}
                      className="article-ext-link"
                    >
                      <span>{article.relatedPropertyLink.label}</span>
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </Link>
                  ))}
              </div>
            </div>
          </div>
        </article>

        {/* Related Releases */}
        {relatedArticles.length > 0 && (
          <section className="article-related" aria-label={content.detail.relatedHeading}>
            <div className="container-main">
              <div className="article-container">
                <div className="article-related-head">
                  <h2 className="article-related-title">{content.detail.relatedHeading}</h2>
                  <Link href={newsHref} className="article-related-all">
                    {content.detail.viewAllLabel}
                  </Link>
                </div>

                <div className="article-related-grid">
                  {relatedArticles.map((related) => (
                    <Link
                      key={related.slug}
                      href={articleHref(related.slug)}
                      className="article-related-card"
                    >
                      <div className="article-related-media">
                        <img
                          src={related.image}
                          alt={related.imageAlt}
                          width={related.imageWidth}
                          height={related.imageHeight}
                          loading="lazy"
                          className="article-related-img"
                        />
                      </div>
                      <div className="article-related-body">
                        <div className="news-meta-line">
                          <span className="news-meta-cat">{related.categoryLabel}</span>
                          <span className="news-meta-dot" aria-hidden="true" />
                          <time dateTime={related.isoDate}>{related.dateShort}</time>
                        </div>
                        <h3 className="article-related-heading">{related.title}</h3>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}
      </main>

      <FooterV1Section data={footerData} />
    </div>
  )
}

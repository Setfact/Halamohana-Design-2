import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Navbar from '@/components/navbar'
import { NewsArticleShell } from '@/components/news-v2/NewsArticleShell'
import type { HomeLanguage } from '@/lib/home-copy'
import { getNewsArticleBySlug } from '@/lib/news-v2-data'

type NewsDetailProps = {
  params: Promise<{ slug: string }>
  searchParams: Promise<{ lang?: string | string[] }>
}

function firstParam(raw?: string | string[]): string | undefined {
  return Array.isArray(raw) ? raw[0] : raw
}

export async function generateMetadata({
  params,
  searchParams,
}: NewsDetailProps): Promise<Metadata> {
  const [{ slug }, query] = await Promise.all([params, searchParams])
  const language: HomeLanguage = firstParam(query.lang) === 'id' ? 'id' : 'en'
  const article = getNewsArticleBySlug(language, slug)

  if (!article) {
    return { title: 'News Release | PT Halla Mohana' }
  }

  return {
    title: `${article.title} | PT Halla Mohana`,
    description: article.excerpt,
  }
}

export default async function NewsDetailPage({ params, searchParams }: NewsDetailProps) {
  const [{ slug }, query] = await Promise.all([params, searchParams])
  const language: HomeLanguage = firstParam(query.lang) === 'id' ? 'id' : 'en'
  const article = getNewsArticleBySlug(language, slug)

  if (!article) {
    notFound()
  }

  return (
    <>
      <Navbar homeLanguage={language} />
      <NewsArticleShell language={language} article={article} />
    </>
  )
}

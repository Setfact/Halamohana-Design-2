import type { Metadata } from 'next'
import Navbar from '@/components/navbar'
import { NewsV2Shell } from '@/components/news-v2/NewsV2Shell'
import type { HomeLanguage } from '@/lib/home-copy'
import {
  isValidNewsCategory,
  isValidNewsSort,
  newsV2Data,
  type NewsCategoryId,
  type NewsSortId,
} from '@/lib/news-v2-data'

type NewsProps = {
  searchParams: Promise<{
    lang?: string | string[]
    category?: string | string[]
    sort?: string | string[]
  }>
}

function firstParam(raw?: string | string[]): string | undefined {
  return Array.isArray(raw) ? raw[0] : raw
}

export async function generateMetadata({ searchParams }: NewsProps): Promise<Metadata> {
  const language: HomeLanguage = firstParam((await searchParams).lang) === 'id' ? 'id' : 'en'
  const copy = newsV2Data[language]
  return {
    title: copy.metaTitle,
    description: copy.metaDescription,
  }
}

export default async function NewsPage({ searchParams }: NewsProps) {
  const params = await searchParams
  const language: HomeLanguage = firstParam(params.lang) === 'id' ? 'id' : 'en'

  const rawCategory = firstParam(params.category)
  const initialCategory: NewsCategoryId = isValidNewsCategory(rawCategory) ? rawCategory : 'all'

  const rawSort = firstParam(params.sort)
  const initialSort: NewsSortId = isValidNewsSort(rawSort) ? rawSort : 'latest'

  return (
    <>
      <Navbar homeLanguage={language} />
      <NewsV2Shell
        language={language}
        initialCategory={initialCategory}
        initialSort={initialSort}
      />
    </>
  )
}

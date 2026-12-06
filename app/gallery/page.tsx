import type { Metadata } from 'next'
import Navbar from '@/components/navbar'
import { GalleryV2Shell } from '@/components/gallery-v2/GalleryV2Shell'
import type { HomeLanguage } from '@/lib/home-copy'
import {
  galleryV2Data,
  isValidGalleryCategory,
  isValidGallerySort,
  type GalleryCategoryId,
  type GallerySortId,
} from '@/lib/gallery-v2-data'

type GalleryProps = {
  searchParams: Promise<{
    lang?: string | string[]
    category?: string | string[]
    sort?: string | string[]
    page?: string | string[]
  }>
}

function firstParam(raw?: string | string[]): string | undefined {
  return Array.isArray(raw) ? raw[0] : raw
}

async function resolveLanguage({ searchParams }: GalleryProps): Promise<HomeLanguage> {
  return firstParam((await searchParams).lang) === 'id' ? 'id' : 'en'
}

export async function generateMetadata(props: GalleryProps): Promise<Metadata> {
  const copy = galleryV2Data[await resolveLanguage(props)]
  return {
    title: copy.metaTitle,
    description: copy.metaDescription,
  }
}

export default async function GalleryPage(props: GalleryProps) {
  const params = await props.searchParams
  const language: HomeLanguage = firstParam(params.lang) === 'id' ? 'id' : 'en'

  const rawCategory = firstParam(params.category)
  const initialCategory: GalleryCategoryId = isValidGalleryCategory(rawCategory)
    ? rawCategory
    : 'all'

  const rawSort = firstParam(params.sort)
  const initialSort: GallerySortId = isValidGallerySort(rawSort) ? rawSort : 'latest'

  const rawPage = Number.parseInt(firstParam(params.page) ?? '1', 10)
  const initialPage = Number.isFinite(rawPage) && rawPage >= 1 ? rawPage : 1

  return (
    <>
      <Navbar homeLanguage={language} />
      <GalleryV2Shell
        language={language}
        initialCategory={initialCategory}
        initialSort={initialSort}
        initialPage={initialPage}
      />
    </>
  )
}

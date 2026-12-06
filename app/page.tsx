import type { Metadata } from 'next'
import Navbar from '@/components/navbar'
import { HomeV1Shell } from '@/components/home-v1/HomeV1Shell'
import type { HomeLanguage } from '@/lib/home-copy'
import { homeV1Data } from '@/lib/home-v1-data'

type HomeProps = { searchParams: Promise<{ lang?: string | string[] }> }

async function homeLanguage({ searchParams }: HomeProps): Promise<HomeLanguage> {
  return (await searchParams).lang === 'id' ? 'id' : 'en'
}

export async function generateMetadata(props: HomeProps): Promise<Metadata> {
  const copy = homeV1Data[await homeLanguage(props)]
  return {
    title: copy.metaTitle,
    description: copy.metaDescription,
  }
}

export default async function Page(props: HomeProps) {
  const language = await homeLanguage(props)
  return (
    <>
      <Navbar homeLanguage={language} />
      <HomeV1Shell language={language} />
    </>
  )
}

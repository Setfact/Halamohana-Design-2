import type { Metadata } from 'next'
import Navbar from '@/components/navbar'
import { AboutV2Shell } from '@/components/about-v2/AboutV2Shell'
import type { HomeLanguage } from '@/lib/home-copy'
import { aboutV2Data } from '@/lib/about-v2-data'

type AboutProps = { searchParams: Promise<{ lang?: string | string[] }> }

async function resolveLanguage({ searchParams }: AboutProps): Promise<HomeLanguage> {
  return (await searchParams).lang === 'id' ? 'id' : 'en'
}

export async function generateMetadata(props: AboutProps): Promise<Metadata> {
  const copy = aboutV2Data[await resolveLanguage(props)]
  return {
    title: copy.metaTitle,
    description: copy.metaDescription,
  }
}

export default async function AboutPage(props: AboutProps) {
  const language = await resolveLanguage(props)
  return (
    <>
      <Navbar homeLanguage={language} />
      <AboutV2Shell language={language} />
    </>
  )
}

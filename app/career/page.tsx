import type { Metadata } from 'next'
import Navbar from '@/components/navbar'
import { CareerV2Shell } from '@/components/career-v2/CareerV2Shell'
import type { HomeLanguage } from '@/lib/home-copy'
import { careerV2Data } from '@/lib/career-v2-data'

type CareerProps = { searchParams: Promise<{ lang?: string | string[] }> }

async function resolveLanguage({ searchParams }: CareerProps): Promise<HomeLanguage> {
  const raw = (await searchParams).lang
  const value = Array.isArray(raw) ? raw[0] : raw
  return value === 'id' ? 'id' : 'en'
}

export async function generateMetadata(props: CareerProps): Promise<Metadata> {
  const copy = careerV2Data[await resolveLanguage(props)]
  return {
    title: copy.metaTitle,
    description: copy.metaDescription,
  }
}

export default async function CareerPage(props: CareerProps) {
  const language = await resolveLanguage(props)
  return (
    <>
      <Navbar homeLanguage={language} />
      <CareerV2Shell language={language} />
    </>
  )
}

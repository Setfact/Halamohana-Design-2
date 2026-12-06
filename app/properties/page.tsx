import type { Metadata } from 'next'
import Navbar from '@/components/navbar'
import { PropertiesV2Shell } from '@/components/properties-v2/PropertiesV2Shell'
import type { HomeLanguage } from '@/lib/home-copy'
import { propertiesV2Data } from '@/lib/properties-v2-data'

type PropertiesProps = { searchParams: Promise<{ lang?: string | string[] }> }

async function resolveLanguage({ searchParams }: PropertiesProps): Promise<HomeLanguage> {
  return (await searchParams).lang === 'id' ? 'id' : 'en'
}

export async function generateMetadata(props: PropertiesProps): Promise<Metadata> {
  const copy = propertiesV2Data[await resolveLanguage(props)]
  return {
    title: copy.metaTitle,
    description: copy.metaDescription,
  }
}

export default async function PropertiesPage(props: PropertiesProps) {
  const language = await resolveLanguage(props)
  return (
    <>
      <Navbar homeLanguage={language} />
      <PropertiesV2Shell language={language} />
    </>
  )
}

import type { Metadata } from 'next'
import Navbar from '@/components/navbar'
import { ContactV2Shell } from '@/components/contact-v2/ContactV2Shell'
import type { HomeLanguage } from '@/lib/home-copy'
import { contactV2Data } from '@/lib/contact-v2-data'

type ContactProps = { searchParams: Promise<{ lang?: string | string[] }> }

async function resolveLanguage({ searchParams }: ContactProps): Promise<HomeLanguage> {
  const raw = (await searchParams).lang
  const value = Array.isArray(raw) ? raw[0] : raw
  return value === 'id' ? 'id' : 'en'
}

export async function generateMetadata(props: ContactProps): Promise<Metadata> {
  const copy = contactV2Data[await resolveLanguage(props)]
  return {
    title: copy.metaTitle,
    description: copy.metaDescription,
  }
}

export default async function ContactPage(props: ContactProps) {
  const language = await resolveLanguage(props)
  return (
    <>
      <Navbar homeLanguage={language} />
      <ContactV2Shell language={language} />
    </>
  )
}

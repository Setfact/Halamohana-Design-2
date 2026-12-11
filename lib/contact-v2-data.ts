import type { HomeLanguage } from '@/lib/home-copy'

export type ContactTopicId = 'corporate' | 'leasing' | 'hospitality'
export type ContactOfficeId = 'jakarta' | 'pekanbaru'

/**
 * Dedicated WhatsApp contact numbers per topic / business unit.
 * Update these numbers when final live WhatsApp contacts are confirmed.
 */
export const CONTACT_WHATSAPP: Record<
  ContactTopicId,
  { number: string; display: string; labelEn: string; labelId: string }
> = {
  corporate: {
    number: '6281176006700',
    display: '+62 811-7600-6700',
    labelEn: 'PT Halla Mohana Corporate',
    labelId: 'Korporasi PT Halla Mohana',
  },
  leasing: {
    number: '6281176005000',
    display: '+62 811-7600-5000',
    labelEn: 'PekanbaruXchange Leasing & Mall',
    labelId: 'Leasing & Mal PekanbaruXchange',
  },
  hospitality: {
    number: '6281176005999',
    display: '+62 811-7600-5999',
    labelEn: 'FOX HARRIS Hotel Pekanbaru',
    labelId: 'FOX HARRIS Hotel Pekanbaru',
  },
}

export function buildContactWhatsAppUrl(topic: ContactTopicId, message: string): string {
  return `https://wa.me/${CONTACT_WHATSAPP[topic].number}?text=${encodeURIComponent(message)}`
}

export interface ContactOfficeItem {
  id: ContactOfficeId
  tabLabel: string
  regionLabel: string
  officeTitle: string
  officeSubtitle: string
  addressLines: string[]
  phones: { shortLabel?: string; display: string; href: string }[]
  whatsappLinks: { label: string; display: string; href: string }[]
  fax?: string
  email: string
  hours: string
  mapEmbedSrc: string
  mapTitle: string
  mapsExternalUrl: string
}

export interface ContactV2Content {
  metaTitle: string
  metaDescription: string
  breadcrumbHome: string
  breadcrumbCurrent: string
  locationsSection: {
    heading: string
    subtitle: string
    addressLabel: string
    copyAddressLabel: string
    copiedLabel: string
    phoneLabel: string
    emailLabel: string
    hoursLabel: string
    directionsCtaLabel: string
    offices: ContactOfficeItem[]
  }
  formSection: {
    heading: string
    subtitle: string
    wbsPrompt: string
    wbsLinkLabel: string
    wbsHref: string
    introLabel: string
    topicLabel: string
    topics: { id: ContactTopicId; label: string; defaultSubject: string }[]
    fullNameLabel: string
    fullNamePlaceholder: string
    companyLabel: string
    companyPlaceholder: string
    emailLabel: string
    emailPlaceholder: string
    phoneLabel: string
    phonePlaceholder: string
    subjectLabel: string
    subjectPlaceholder: string
    messageLabel: string
    messagePlaceholder: string
    submitLabel: string
    openWhatsappLabel: string
    successTitle: string
    successBody: string
    resetLabel: string
  }
}

export const contactV2Data: Record<HomeLanguage, ContactV2Content> = {
  en: {
    metaTitle: 'Contact Us | PT Halla Mohana',
    metaDescription:
      'Visit PT Halla Mohana Head Office in Jakarta (Gedung TMT 1) or our integrated Property Office in Pekanbaru (Jalan Riau No. 147), or send an inquiry to our team.',
    breadcrumbHome: 'Home',
    breadcrumbCurrent: 'Contact Us',
    locationsSection: {
      heading: 'Office Locations & Interactive Map',
      subtitle:
        'Visit our Head Office in Jakarta or our integrated property operational office in Pekanbaru. Select an office to view directions and coordinates on Google Maps.',
      addressLabel: 'Full Address',
      copyAddressLabel: 'Copy Address',
      copiedLabel: 'Copied',
      phoneLabel: 'Phone',
      emailLabel: 'Official Email',
      hoursLabel: 'Operating Hours',
      directionsCtaLabel: 'Open Directions in Google Maps',
      offices: [
        {
          id: 'jakarta',
          tabLabel: 'Head Office (Jakarta)',
          regionLabel: 'South Jakarta',
          officeTitle: 'Head Office',
          officeSubtitle: 'PT Halla Mohana',
          addressLines: [
            'Gedung TMT 1, 1st Floor',
            'Jl. Cilandak KKO No. 1, Jakarta 12560, Indonesia',
          ],
          phones: [{ display: '+62 21 2997 6700', href: 'tel:+622129976700' }],
          whatsappLinks: [
            {
              label: 'Chat Corporate via WhatsApp',
              display: CONTACT_WHATSAPP.corporate.display,
              href: buildContactWhatsAppUrl(
                'corporate',
                'Hello PT Halla Mohana team, I would like to inquire about corporate information.'
              ),
            },
          ],
          fax: '+62 21 2997 6708',
          email: 'info@hallamohana.co.id',
          hours: 'Monday to Friday: 08:30 - 17:30 WIB',
          mapEmbedSrc:
            'https://maps.google.com/maps?q=-6.293265,106.815495&z=16&output=embed',
          mapTitle: 'PT Halla Mohana Head Office at Gedung TMT 1, South Jakarta',
          mapsExternalUrl:
            'https://www.google.com/maps/search/?api=1&query=-6.293265,106.815495',
        },
        {
          id: 'pekanbaru',
          tabLabel: 'Property Office (Pekanbaru)',
          regionLabel: 'Pekanbaru, Riau',
          officeTitle: 'Operational & Property Office (Site Office)',
          officeSubtitle: 'Integrated Complex FOX Hotel & PekanbaruXchange',
          addressLines: ['Jalan Riau No. 147, Pekanbaru, Riau 28292, Indonesia'],
          phones: [
            {
              shortLabel: 'FOX',
              display: '+62 761 741 5999',
              href: 'tel:+627617415999',
            },
            {
              shortLabel: 'PX Mall',
              display: '+62 761 741 5000',
              href: 'tel:+627617415000',
            },
          ],
          whatsappLinks: [
            {
              label: 'WhatsApp FOX Hotel',
              display: CONTACT_WHATSAPP.hospitality.display,
              href: buildContactWhatsAppUrl(
                'hospitality',
                'Hello FOX HARRIS Hotel Pekanbaru team, I would like to inquire about rooms or MICE events.'
              ),
            },
            {
              label: 'WhatsApp PekanbaruXchange',
              display: CONTACT_WHATSAPP.leasing.display,
              href: buildContactWhatsAppUrl(
                'leasing',
                'Hello PekanbaruXchange team, I would like to inquire about retail leasing or mall events.'
              ),
            },
          ],
          email: 'info@hallamohana.co.id',
          hours: 'Hotel Reception: 24 Hours Daily | PX Mall: 10:00 - 22:00 WIB',
          mapEmbedSrc:
            'https://maps.google.com/maps?q=FOX+Hotel+Pekanbaru,+Jalan+Riau+No.+147,+Pekanbaru&z=16&output=embed',
          mapTitle: 'PT Halla Mohana Property Office at FOX Hotel & PekanbaruXchange',
          mapsExternalUrl:
            'https://www.google.com/maps/search/?api=1&query=FOX+Hotel+Pekanbaru+Jalan+Riau+No+147+Pekanbaru',
        },
      ],
    },
    formSection: {
      heading: 'Send Us a Message',
      subtitle:
        'Need further information on corporate partnerships, PekanbaruXchange retail leasing, or FOX Hotel MICE events? Connect directly with our team.',
      wbsPrompt: 'Governance or ethics reporting?',
      wbsLinkLabel: 'View Whistle Blowing System',
      wbsHref: '/news/whistle-blowing-system',
      introLabel: 'Fill in the form below',
      topicLabel: 'Inquiry topic',
      topics: [
        {
          id: 'corporate',
          label: 'Corporate & General',
          defaultSubject: 'Corporate Inquiry',
        },
        {
          id: 'leasing',
          label: 'Retail Leasing',
          defaultSubject: 'PekanbaruXchange Retail Leasing Inquiry',
        },
        {
          id: 'hospitality',
          label: 'MICE & Hotel',
          defaultSubject: 'FOX Hotel Pekanbaru MICE & Group Booking',
        },
      ],
      fullNameLabel: 'Full Name',
      fullNamePlaceholder: 'Your full name',
      companyLabel: 'Company / Brand',
      companyPlaceholder: 'Organization or brand name',
      emailLabel: 'Email Address',
      emailPlaceholder: 'name@company.com',
      phoneLabel: 'Phone Number',
      phonePlaceholder: '+62 812 0000 0000',
      subjectLabel: 'Subject',
      subjectPlaceholder: 'How can our team assist you?',
      messageLabel: 'Message',
      messagePlaceholder:
        'Share details of your inquiry, leasing needs, or event schedule',
      submitLabel: 'Send via WhatsApp',
      openWhatsappLabel: 'Open WhatsApp Chat',
      successTitle: 'Redirecting to WhatsApp',
      successBody:
        'Your inquiry has been formatted for WhatsApp. If WhatsApp did not open automatically, click the button below to continue directly with our team.',
      resetLabel: 'Send Another Message',
    },
  },
  id: {
    metaTitle: 'Hubungi Kami | PT Halla Mohana',
    metaDescription:
      'Kunjungi Kantor Pusat PT Halla Mohana di Jakarta (Gedung TMT 1) atau Kantor Properti di Pekanbaru (Jalan Riau No. 147), atau kirim pesan melalui formulir kontak.',
    breadcrumbHome: 'Beranda',
    breadcrumbCurrent: 'Hubungi Kami',
    locationsSection: {
      heading: 'Lokasi Kantor & Peta Interaktif',
      subtitle:
        'Kunjungi kantor pusat kami di Jakarta atau kantor operasional properti terintegrasi di Pekanbaru. Pilih tab untuk melihat rute dan titik koordinat Google Maps.',
      addressLabel: 'Alamat Lengkap',
      copyAddressLabel: 'Salin Alamat',
      copiedLabel: 'Tersalin',
      phoneLabel: 'Telepon',
      emailLabel: 'Email Resmi',
      hoursLabel: 'Jam Operasional',
      directionsCtaLabel: 'Buka Petunjuk Arah di Google Maps',
      offices: [
        {
          id: 'jakarta',
          tabLabel: 'Kantor Pusat (Jakarta)',
          regionLabel: 'Jakarta Selatan',
          officeTitle: 'Kantor Pusat (Head Office)',
          officeSubtitle: 'PT Halla Mohana',
          addressLines: [
            'Gedung TMT 1, Lantai 1',
            'Jl. Cilandak KKO No. 1, Jakarta 12560, Indonesia',
          ],
          phones: [{ display: '+62 21 2997 6700', href: 'tel:+622129976700' }],
          whatsappLinks: [
            {
              label: 'Chat Korporasi via WhatsApp',
              display: CONTACT_WHATSAPP.corporate.display,
              href: buildContactWhatsAppUrl(
                'corporate',
                'Halo tim PT Halla Mohana, saya ingin menanyakan informasi terkait perusahaan.'
              ),
            },
          ],
          fax: '+62 21 2997 6708',
          email: 'info@hallamohana.co.id',
          hours: 'Senin - Jumat: 08:30 - 17:30 WIB',
          mapEmbedSrc:
            'https://maps.google.com/maps?q=-6.293265,106.815495&z=16&output=embed',
          mapTitle: 'Kantor Pusat PT Halla Mohana di Gedung TMT 1 Jakarta Selatan',
          mapsExternalUrl:
            'https://www.google.com/maps/search/?api=1&query=-6.293265,106.815495',
        },
        {
          id: 'pekanbaru',
          tabLabel: 'Kantor Properti (Pekanbaru)',
          regionLabel: 'Pekanbaru, Riau',
          officeTitle: 'Kantor Operasional & Properti (Site Office)',
          officeSubtitle: 'Kompleks Terpadu FOX Hotel & PekanbaruXchange',
          addressLines: ['Jalan Riau No. 147, Pekanbaru, Riau 28292, Indonesia'],
          phones: [
            {
              shortLabel: 'FOX',
              display: '+62 761 741 5999',
              href: 'tel:+627617415999',
            },
            {
              shortLabel: 'PX Mall',
              display: '+62 761 741 5000',
              href: 'tel:+627617415000',
            },
          ],
          whatsappLinks: [
            {
              label: 'WhatsApp FOX Hotel',
              display: CONTACT_WHATSAPP.hospitality.display,
              href: buildContactWhatsAppUrl(
                'hospitality',
                'Halo tim FOX HARRIS Hotel Pekanbaru, saya ingin menanyakan informasi kamar atau acara MICE.'
              ),
            },
            {
              label: 'WhatsApp PekanbaruXchange',
              display: CONTACT_WHATSAPP.leasing.display,
              href: buildContactWhatsAppUrl(
                'leasing',
                'Halo tim PekanbaruXchange, saya ingin menanyakan informasi sewa ruang ritel atau acara mal.'
              ),
            },
          ],
          email: 'info@hallamohana.co.id',
          hours: 'Resepsionis Hotel: 24 Jam Setiap Hari | PX Mall: 10:00 - 22:00 WIB',
          mapEmbedSrc:
            'https://maps.google.com/maps?q=FOX+Hotel+Pekanbaru,+Jalan+Riau+No.+147,+Pekanbaru&z=16&output=embed',
          mapTitle: 'Kantor Properti PT Halla Mohana di FOX Hotel & PekanbaruXchange',
          mapsExternalUrl:
            'https://www.google.com/maps/search/?api=1&query=FOX+Hotel+Pekanbaru+Jalan+Riau+No+147+Pekanbaru',
        },
      ],
    },
    formSection: {
      heading: 'Kirim Pesan Kepada Kami',
      subtitle:
        'Butuh informasi lebih lanjut mengenai kemitraan korporasi, penyewaan ruang ritel PekanbaruXchange, atau acara MICE FOX Hotel? Hubungi tim kami secara langsung.',
      wbsPrompt: 'Ingin melaporkan dugaan pelanggaran tata kelola?',
      wbsLinkLabel: 'Lihat Whistle Blowing System',
      wbsHref: '/news/whistle-blowing-system?lang=id',
      introLabel: 'Silakan lengkapi formulir di bawah ini',
      topicLabel: 'Topik pertanyaan',
      topics: [
        {
          id: 'corporate',
          label: 'Korporasi & Umum',
          defaultSubject: 'Pertanyaan Korporasi',
        },
        {
          id: 'leasing',
          label: 'Sewa Ritel',
          defaultSubject: 'Pengajuan Sewa Ruang Ritel PekanbaruXchange',
        },
        {
          id: 'hospitality',
          label: 'MICE & Hotel',
          defaultSubject: 'Reservasi MICE & Grup FOX Hotel Pekanbaru',
        },
      ],
      fullNameLabel: 'Nama Lengkap',
      fullNamePlaceholder: 'Nama lengkap Anda',
      companyLabel: 'Perusahaan / Brand',
      companyPlaceholder: 'Nama perusahaan atau brand',
      emailLabel: 'Alamat Email',
      emailPlaceholder: 'nama@perusahaan.co.id',
      phoneLabel: 'Nomor Telepon',
      phonePlaceholder: '+62 812 0000 0000',
      subjectLabel: 'Subjek',
      subjectPlaceholder: 'Apa yang dapat kami bantu?',
      messageLabel: 'Pesan',
      messagePlaceholder:
        'Sampaikan detail keperluan, rencana sewa ruang, atau jadwal acara Anda',
      submitLabel: 'Kirim via WhatsApp',
      openWhatsappLabel: 'Buka Chat WhatsApp',
      successTitle: 'Mengarahkan ke WhatsApp',
      successBody:
        'Pesan Anda telah disiapkan untuk WhatsApp. Jika jendela WhatsApp tidak terbuka otomatis, klik tombol di bawah ini untuk melanjutkan langsung bersama tim kami.',
      resetLabel: 'Kirim Pesan Lainnya',
    },
  },
}

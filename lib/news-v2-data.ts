import type { HomeLanguage } from '@/lib/home-copy'

export type NewsCategoryId = 'all' | 'corporate' | 'pekanbaruxchange' | 'fox-hotel'

export type NewsArticleCategory = Exclude<NewsCategoryId, 'all'>

export type NewsSortId = 'latest' | 'oldest' | 'az'

export interface NewsCategoryTab {
  id: NewsCategoryId
  label: string
  heading: string
}

export interface NewsWbsCallout {
  heading: string
  intro: string
  items: string[]
  confidentialityNote: string
  emailLabel: string
  email: string
}

export interface NewsQuoteBlock {
  quote: string
  author: string
  role: string
}

export interface NewsExternalLink {
  label: string
  href: string
  isExternal?: boolean
}

export interface NewsArticleItem {
  slug: string
  category: NewsArticleCategory
  categoryLabel: string
  dateDisplay: string
  dateShort: string
  isoDate: string
  readTime: string
  location: string
  title: string
  excerpt: string
  image: string
  imageWidth: number
  imageHeight: number
  imageAlt: string
  paragraphs: string[]
  quoteBlock?: NewsQuoteBlock
  wbsCallout?: NewsWbsCallout
  closingNote?: string
  relatedPropertyLink?: NewsExternalLink
}

export interface NewsV2Content {
  metaTitle: string
  metaDescription: string
  hero: {
    breadcrumbHome: string
    breadcrumbCurrent: string
    title: string
    subtitle: string
    bgImage: string
    bgAlt: string
  }
  controls: {
    sidebarAriaLabel: string
    archiveNote: string
    sortLabel: string
    sortAriaLabel: string
    sortOptions: { id: NewsSortId; label: string }[]
    categories: NewsCategoryTab[]
    readMoreLabel: string
    featuredBadge: string
  }
  detail: {
    backToNewsLabel: string
    copyLinkLabel: string
    copiedLabel: string
    relatedHeading: string
    viewAllLabel: string
  }
  articles: NewsArticleItem[]
}

export function isValidNewsCategory(value: unknown): value is NewsCategoryId {
  return (
    value === 'all' ||
    value === 'corporate' ||
    value === 'pekanbaruxchange' ||
    value === 'fox-hotel'
  )
}

export function isValidNewsSort(value: unknown): value is NewsSortId {
  return value === 'latest' || value === 'oldest' || value === 'az'
}

export function getNewsArticleBySlug(
  language: HomeLanguage,
  slug: string
): NewsArticleItem | undefined {
  return newsV2Data[language].articles.find((article) => article.slug === slug)
}

export const newsV2Data: Record<HomeLanguage, NewsV2Content> = {
  en: {
    metaTitle: 'News Release | PT Halla Mohana',
    metaDescription:
      'Official corporate announcements, governance updates, and property news from PT Halla Mohana over the last five years.',
    hero: {
      breadcrumbHome: 'Home',
      breadcrumbCurrent: 'News Release',
      title: 'News Release',
      subtitle:
        'Official announcements, governance commitments, and property highlights across PT Halla Mohana from the past five years.',
      bgImage: '/images/news/news-hero-atrium.jpg',
      bgAlt: 'Double-height modern corporate atrium lobby with glass curtain walls and stone flooring',
    },
    controls: {
      sidebarAriaLabel: 'News categories',
      archiveNote: 'Official Releases · Last 5 Years',
      sortLabel: 'Sort By',
      sortAriaLabel: 'Sort news releases',
      sortOptions: [
        { id: 'latest', label: 'Latest' },
        { id: 'oldest', label: 'Oldest' },
        { id: 'az', label: 'Title A - Z' },
      ],
      categories: [
        { id: 'all', label: 'All Releases', heading: 'NEWS RELEASE' },
        { id: 'corporate', label: 'Corporate & GCG', heading: 'CORPORATE & GCG' },
        { id: 'pekanbaruxchange', label: 'PekanbaruXchange', heading: 'PEKANBARUXCHANGE' },
        { id: 'fox-hotel', label: 'FOX Hotel', heading: 'FOX HOTEL' },
      ],
      readMoreLabel: 'Read Release',
      featuredBadge: 'Featured Release',
    },
    detail: {
      backToNewsLabel: 'Back to News Release',
      copyLinkLabel: 'Copy Link',
      copiedLabel: 'Link Copied',
      relatedHeading: 'Other Official Releases',
      viewAllLabel: 'View All Releases',
    },
    articles: [
      {
        slug: 'whistle-blowing-system',
        category: 'corporate',
        categoryLabel: 'Corporate & GCG',
        dateDisplay: '02 December 2022',
        dateShort: '02 Dec 2022',
        isoDate: '2022-12-02',
        readTime: '2 min read',
        location: 'Jakarta & Pekanbaru',
        title: 'Whistle Blowing System (WBS) Implementation Across PT Halla Mohana',
        excerpt:
          'In support of Good Corporate Governance, PT Halla Mohana adopts the MahaDasha Whistle Blowing System to safeguard ethical conduct, transparency, and confidential reporting.',
        image: '/images/news/news-wbs-governance.jpg',
        imageWidth: 1400,
        imageHeight: 933,
        imageAlt: 'Minimalist corporate executive boardroom with wooden conference table and panoramic windows',
        paragraphs: [
          'In pursuit of Good Corporate Governance (GCG), PT Halla Mohana is committed to conducting business professionally and consistently in line with corporate cultural values.',
          'One key pillar of this commitment is the implementation of the MahaDasha Group Whistle Blowing System (WBS). The WBS provides a dedicated channel for individuals who hold information and wish to report suspected legal violations, fraud, breaches of the Code of Ethics, or conflicts of interest occurring within the MahaDasha Group environment.',
        ],
        wbsCallout: {
          heading: 'Required Reporting Information',
          intro:
            'To streamline and accelerate verification and follow-up, each report is expected to include at minimum:',
          items: [
            'Reporter identity (anonymous reporting is permitted)',
            'Clear description of the alleged violation',
            'Parties involved in the incident',
            'Date, time, and location of the incident',
            'Supporting documents or other available evidence (if any)',
          ],
          confidentialityNote:
            'MahaDasha protects the confidentiality of the reporter identity, submitted report details, and all related records received through the Whistle Blowing System.',
          emailLabel: 'Official WBS Reporting Email',
          email: 'wbs.mahadasha@mahadasha.co.id',
        },
        closingNote:
          'If you observe any violation of the Code of Ethics and Business Conduct across the MahaDasha Group environment, please submit your report directly via the official WBS channel above.',
        relatedPropertyLink: {
          label: 'Read Corporate Code of Ethics',
          href: '/about#code-of-ethics',
          isExternal: false,
        },
      },
      {
        slug: 'pekanbaru-xchange-grand-launch',
        category: 'pekanbaruxchange',
        categoryLabel: 'PekanbaruXchange',
        dateDisplay: '25 November 2022',
        dateShort: '25 Nov 2022',
        isoDate: '2022-11-25',
        readTime: '4 min read',
        location: 'Pekanbaru, Riau',
        title:
          'Halla Mohana Introduces Pekanbaru Xchange, a Lifestyle Entertainment Mall in the Heart of Pekanbaru',
        excerpt:
          'PT Halla Mohana officially launches Pekanbaru Xchange on Jalan Riau No. 147, debuting an upgraded alfresco lifestyle concept and Sumatra first Wingstop outlet.',
        image: '/images/news/news-px-alfresco-launch.jpg',
        imageWidth: 1400,
        imageHeight: 933,
        imageAlt: 'Sunlit open-air alfresco cafe promenade beneath white umbrellas surrounded by greenery and retail storefronts',
        paragraphs: [
          'PT Halla Mohana, a subsidiary of PT Tiara Marga Trakindo operating under the management of PT Mahadana Dasha Utama (MahaDasha), officially opened Pekanbaru Xchange (PX) to the public on 25 November 2022 with a series of vibrant opening programs.',
          'Offering a contemporary lifestyle entertainment experience right in the heart of Pekanbaru central business district at Jalan Riau No. 147, the mall is an integrated development directly connected to FOX Harris Hotel Pekanbaru, forming a premier all-in-one city destination.',
          'Following the phased opening of its Ground Floor Alfresco zone in May 2022, Pekanbaru Xchange now debuts with a refreshed retail identity, curated meeting spots, live music hospitality, and accessible everyday dining.',
          'Alongside Wingstop, brought to Indonesia by MahaDasha Group as its first store in Sumatra, Pekanbaru Xchange is anchored by national and lifestyle tenants including Cinema XXI, Timezone, Optik Seis, Watsons, Guardian, and a growing mix of culinary, fashion, and family entertainment venues.',
        ],
        quoteBlock: {
          quote:
            'Following comprehensive evaluations, Halla Mohana rebranded the mall into Pekanbaru Xchange to align with its refreshed lifestyle concept, expanding our Ground Floor alfresco dining, Lower Ground spaces, and third-floor cinema. Welcoming Wingstop first store in Sumatra alongside regular community programs further strengthens PX as Pekanbaru go-to gathering destination.',
          author: 'Andrie Gotama',
          role: 'Director, PT Halla Mohana',
        },
        relatedPropertyLink: {
          label: 'Visit PekanbaruXchange Official Website',
          href: 'https://pekanbaruxchange.com/',
          isExternal: true,
        },
      },
      {
        slug: 'fox-hotel-hospitality-competition',
        category: 'fox-hotel',
        categoryLabel: 'FOX Hotel',
        dateDisplay: '11 October 2022',
        dateShort: '11 Oct 2022',
        isoDate: '2022-10-11',
        readTime: '3 min read',
        location: 'Pekanbaru, Riau',
        title: 'FOX Hotel Pekanbaru Secures Second Place at Pekanbaru Hospitality Competition',
        excerpt:
          'Representing FOX Hotel Pekanbaru, Chef Moses earns 2nd place in the Professional Cooking Competition organized by ICA, IHKA, and Bartending Community among 23 citywide hotel finalists.',
        image: '/images/news/news-fox-culinary-award.jpg',
        imageWidth: 1400,
        imageHeight: 934,
        imageAlt: 'Professional chef carefully plating fine dining dish with spoon and plating ring in a hotel kitchen',
        paragraphs: [
          'PT Halla Mohana, managed under PT Mahadana Dasha Utama (MahaDasha), achieved culinary recognition through its flagship hospitality property FOX Hotel Pekanbaru, winning second place in the Professional Cooking Competition category for Appetizer and Indonesian Main Dish.',
          'Representing FOX Hotel Pekanbaru, Chef Moses impressed the judging panel with Devilled Eggs as an appetizer paired with Grilled Dori Dabu Dabu as the main course. Hosted on 11 October 2022 in collaboration with the Indonesian Chef Association (ICA), Indonesian Housekeepers Association (IHKA), and Bartending Community, the event brought together 23 finalists from hotels across Pekanbaru.',
          'Contestants worked with Dory fish as the mandatory hero ingredient alongside curated pantry selections, evaluated primarily on flavor balance, ingredient maximization, culinary technique, and plating creativity.',
          'Strategically situated along Jalan Riau just 30 minutes from Sultan Syarif Kasim II International Airport with direct indoor access to Pekanbaru Xchange, FOX Hotel Pekanbaru features 225 modern guestrooms, gym, spa, WTF Restaurant, and Pekanbaru highest indoor rooftop sky pool.',
        ],
        quoteBlock: {
          quote:
            'This Cooking Competition is an excellent platform for culinary professionals to showcase their craft and creativity, and an opportunity our team is proud to embrace.',
          author: 'Andi Grinaldi Mattinetta',
          role: 'General Manager, FOX Hotel Pekanbaru',
        },
        relatedPropertyLink: {
          label: 'Explore FOX Hotel Pekanbaru on Discover ASR',
          href: 'https://www.discoverasr.com/id/fox-hotels/indonesia/fox-hotel-pekanbaru',
          isExternal: true,
        },
      },
    ],
  },
  id: {
    metaTitle: 'Berita & Siaran Pers | PT Halla Mohana',
    metaDescription:
      'Siaran pers resmi, pembaruan tata kelola, dan kabar properti terkini PT Halla Mohana dalam 5 tahun terakhir.',
    hero: {
      breadcrumbHome: 'Beranda',
      breadcrumbCurrent: 'Berita',
      title: 'Berita & Siaran Pers',
      subtitle:
        'Pengumuman resmi korporasi, komitmen tata kelola perusahaan, dan kabar terkini properti PT Halla Mohana dalam 5 tahun terakhir.',
      bgImage: '/images/news/news-hero-atrium.jpg',
      bgAlt: 'Atrium lobi korporasi modern berplafon tinggi dengan dinding kaca dan lantai marmer',
    },
    controls: {
      sidebarAriaLabel: 'Kategori berita',
      archiveNote: 'Rilis Resmi · 5 Tahun Terakhir',
      sortLabel: 'Urutkan',
      sortAriaLabel: 'Urutkan daftar berita',
      sortOptions: [
        { id: 'latest', label: 'Terbaru' },
        { id: 'oldest', label: 'Terlama' },
        { id: 'az', label: 'Judul A - Z' },
      ],
      categories: [
        { id: 'all', label: 'Semua Berita', heading: 'SIARAN PERS' },
        { id: 'corporate', label: 'Korporasi & GCG', heading: 'KORPORASI & GCG' },
        { id: 'pekanbaruxchange', label: 'PekanbaruXchange', heading: 'PEKANBARUXCHANGE' },
        { id: 'fox-hotel', label: 'FOX Hotel', heading: 'FOX HOTEL' },
      ],
      readMoreLabel: 'Baca Selengkapnya',
      featuredBadge: 'Rilis Utama',
    },
    detail: {
      backToNewsLabel: 'Kembali ke Daftar Berita',
      copyLinkLabel: 'Salin Tautan',
      copiedLabel: 'Tautan Disalin',
      relatedHeading: 'Siaran Pers Lainnya',
      viewAllLabel: 'Lihat Semua Berita',
    },
    articles: [
      {
        slug: 'whistle-blowing-system',
        category: 'corporate',
        categoryLabel: 'Korporasi & GCG',
        dateDisplay: '02 Desember 2022',
        dateShort: '02 Des 2022',
        isoDate: '2022-12-02',
        readTime: '2 menit baca',
        location: 'Jakarta & Pekanbaru',
        title: 'Whistle Blowing System (WBS) di Lingkungan PT Halla Mohana',
        excerpt:
          'Dalam rangka penerapan Tata Kelola Perusahaan yang Baik, PT Halla Mohana menerapkan sistem pelaporan pelanggaran Whistle Blowing System (WBS) MahaDasha secara profesional dan rahasia.',
        image: '/images/news/news-wbs-governance.jpg',
        imageWidth: 1400,
        imageHeight: 933,
        imageAlt: 'Ruang rapat dewan eksekutif minimalis dengan meja konferensi kayu dan jendela panorama',
        paragraphs: [
          'Dalam rangka terwujudnya penerapan Tata Kelola Perusahaan yang Baik, PT Halla Mohana (HM) berkomitmen untuk menjalankan bisnisnya secara profesional dan sesuai dengan nilai-nilai budaya perusahaan.',
          'Salah satunya diaplikasikan melalui penerapan sistem pelaporan pelanggaran, Whistle Blowing System (WBS) MahaDasha. WBS merupakan sarana yang diperuntukkan bagi Anda yang memiliki informasi dan ingin melaporkan dugaan pelanggaran hukum atau fraud, pelanggaran kode etik, maupun pelanggaran benturan kepentingan yang terjadi di lingkungan Grup MahaDasha.',
        ],
        wbsCallout: {
          heading: 'Kelengkapan Informasi Pelaporan',
          intro:
            'Untuk mempermudah dan mempercepat proses tindak lanjut, pelaporan diharapkan disertai informasi sekurang-kurangnya:',
          items: [
            'Identitas pelapor (diperbolehkan menggunakan anonim)',
            'Uraian pelanggaran yang dilakukan',
            'Pihak yang terlibat',
            'Waktu dan lokasi kejadian',
            'Dokumen pendukung dan bukti lainnya (bila ada)',
          ],
          confidentialityNote:
            'MahaDasha akan melindungi kerahasiaan identitas pelapor, laporan, maupun segala data lain yang terkait dengan laporan yang masuk melalui WBS.',
          emailLabel: 'Alamat Email Resmi Pengaduan WBS',
          email: 'wbs.mahadasha@mahadasha.co.id',
        },
        closingNote:
          'Apabila Anda menemukan dugaan pelanggaran kode etik dan pedoman perilaku di lingkungan Grup MahaDasha, silakan layangkan aduan Anda secara langsung melalui alamat email resmi di atas.',
        relatedPropertyLink: {
          label: 'Baca Kode Etik Perusahaan',
          href: '/about?lang=id#code-of-ethics',
          isExternal: false,
        },
      },
      {
        slug: 'pekanbaru-xchange-grand-launch',
        category: 'pekanbaruxchange',
        categoryLabel: 'PekanbaruXchange',
        dateDisplay: '25 November 2022',
        dateShort: '25 Nov 2022',
        isoDate: '2022-11-25',
        readTime: '4 menit baca',
        location: 'Pekanbaru, Riau',
        title:
          'Halla Mohana Hadirkan Pekanbaru Xchange, Mal Berkonsep Lifestyle Entertainment di Jantung Kota Pekanbaru',
        excerpt:
          'PT Halla Mohana resmi membuka Pekanbaru Xchange di Jalan Riau No. 147 dengan konsep lifestyle entertainment modern, area Alfresco, Cinema XXI, serta gerai pertama Wingstop di Sumatra.',
        image: '/images/news/news-px-alfresco-launch.jpg',
        imageWidth: 1400,
        imageHeight: 933,
        imageAlt: 'Suasana promenade kafe alfresco terbuka di bawah payung putih dengan pepohonan rindang dan deretan gerai ritel',
        paragraphs: [
          'PT Halla Mohana (Halla Mohana), anak usaha PT Tiara Marga Trakindo yang berada di bawah pengelolaan PT Mahadana Dasha Utama (MahaDasha), pada 25 November 2022 secara resmi menghadirkan mal Pekanbaru Xchange (PX) dan mulai beroperasi bagi masyarakat umum dengan ragam program pembukaan.',
          'PX menawarkan pengalaman berbeda berkonsep lifestyle entertainment modern tepat di jantung pusat distrik bisnis kota Pekanbaru di Jalan Riau No. 147. Mal milik Halla Mohana ini merupakan pengembangan terpadu yang berada dalam satu kawasan dan terhubung langsung secara fisik dengan FOX Harris Hotel Pekanbaru.',
          'Setelah sebelumnya memulai operasional secara bertahap melalui pembukaan area Alfresco pada Mei 2022, Pekanbaru Xchange kini hadir dengan wajah yang lebih segar, spot pertemuan yang nyaman, sajian live music, serta ragam kuliner pilihan.',
          'Bersama kehadiran Wingstop sebagai gerai pertama di area Sumatra yang diboyong Grup MahaDasha, Pekanbaru Xchange turut didukung deretan tenant gaya hidup seperti Cinema XXI, Timezone, Optik Seis, Watsons, Guardian, serta berbagai pilihan kuliner, fesyen, dan hiburan keluarga.',
        ],
        quoteBlock: {
          quote:
            'Setelah melalui sejumlah tahapan evaluasi, Halla Mohana memutuskan melakukan rebranding menjadi Pekanbaru Xchange guna menyelaraskan konsep mal melalui penambahan area alfresco dining di Ground Floor, area Lower Ground, serta bioskop di lantai 3F. Kehadiran Wingstop sebagai gerai pertama di Sumatra beserta program acara berkala diharapkan menjadikan PX destinasi pilihan berkumpul warga Pekanbaru.',
          author: 'Andrie Gotama',
          role: 'Direktur PT Halla Mohana',
        },
        relatedPropertyLink: {
          label: 'Kunjungi Website Resmi PekanbaruXchange',
          href: 'https://pekanbaruxchange.com/',
          isExternal: true,
        },
      },
      {
        slug: 'fox-hotel-hospitality-competition',
        category: 'fox-hotel',
        categoryLabel: 'FOX Hotel',
        dateDisplay: '11 Oktober 2022',
        dateShort: '11 Okt 2022',
        isoDate: '2022-10-11',
        readTime: '3 menit baca',
        location: 'Pekanbaru, Riau',
        title: 'FOX Hotel Pekanbaru Raih Juara Kedua dalam Acara Hospitality Competition',
        excerpt:
          'Mewakili FOX Hotel Pekanbaru, Chef Moses meraih Juara Kedua kategori Pekerja pada ajang Cooking Competition yang diselenggarakan ICA, IHKA, dan Bartending Community di Pekanbaru.',
        image: '/images/news/news-fox-culinary-award.jpg',
        imageWidth: 1400,
        imageHeight: 934,
        imageAlt: 'Chef profesional menata hidangan kuliner di atas piring saji menggunakan sendok dan ring plating di dapur hotel',
        paragraphs: [
          'PT Halla Mohana yang berada di bawah pengelolaan PT Mahadana Dasha Utama (MahaDasha), melalui propertinya FOX Hotel Pekanbaru, berhasil meraih Juara Kedua dalam ajang Cooking Competition kategori Pekerja dengan menu Appetizer dan Indonesian Dish.',
          'Chef Moses yang mewakili FOX Hotel Pekanbaru meraih penghargaan tersebut melalui sajian Devilled Eggs sebagai menu pembuka dan Grilled Dori Dabu Dabu sebagai menu utama. Kompetisi yang menjadi bagian dari rangkaian Hospitality Competition oleh ICA (Indonesian Chef Association), IHKA (Indonesia Housekeepers Association), dan Bartending Community ini digelar pada 11 Oktober 2022 di Pekanbaru dengan total 23 peserta dari berbagai hotel.',
          'Dalam kompetisi ini, para finalis menggunakan bahan utama Ikan Dori beserta pilihan bahan tambahan dari panitia, dengan penilaian utama pada cita rasa, pemaksimalan bahan, teknik memasak, dan kreasi penyajian.',
          'Terletak strategis di koridor Jalan Riau dengan jarak tempuh 30 menit dari Bandara Sultan Syarif Kasim II serta akses langsung ke Pekanbaru Xchange, FOX Hotel Pekanbaru menghadirkan 225 kamar modern lengkap dengan gym, spa, restoran, dan kolam renang rooftop indoor tertinggi di Pekanbaru.',
        ],
        quoteBlock: {
          quote:
            'Kegiatan Cooking Competition ini merupakan ajang yang sangat baik bagi para chef untuk menunjukkan kemampuan serta kreativitas kuliner terbaik yang mereka miliki.',
          author: 'Andi Grinaldi Mattinetta',
          role: 'General Manager FOX Hotel Pekanbaru',
        },
        relatedPropertyLink: {
          label: 'Kunjungi FOX Hotel Pekanbaru di Discover ASR',
          href: 'https://www.discoverasr.com/id/fox-hotels/indonesia/fox-hotel-pekanbaru',
          isExternal: true,
        },
      },
    ],
  },
}

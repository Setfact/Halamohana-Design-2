import type { HomeLanguage } from '@/lib/home-copy'

export type GalleryCategoryId =
  | 'all'
  | 'fox-hotel'
  | 'pekanbaruxchange'
  | 'events'
  | 'milestones'

export type GalleryFilterTag = Exclude<GalleryCategoryId, 'all'>

export type GallerySortId = 'latest' | 'oldest' | 'az'

export interface GalleryCategoryTab {
  id: GalleryCategoryId
  label: string
  heading: string
}

export interface GalleryPhotoItem {
  id: string
  src: string
  width: number
  height: number
  title: string
  alt: string
  description: string
  metaLine: string
  location: string
  year?: string
  /** Chronological weight used by Sort By (higher = newer). */
  sortOrder: number
  categories: GalleryFilterTag[]
}

export interface GalleryMilestoneEntry {
  id: string
  photoId: string
  year: string
  periodLabel: string
  title: string
  summary: string
  location: string
  sortOrder: number
  src: string
  width: number
  height: number
  alt: string
}

export interface GalleryV2Content {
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
    sortLabel: string
    sortAriaLabel: string
    sortOptions: { id: GallerySortId; label: string }[]
    categories: GalleryCategoryTab[]
    paginationAriaLabel: string
    prevPageLabel: string
    nextPageLabel: string
    viewPhotoLabel: string
    milestonesIntro: string
  }
  items: GalleryPhotoItem[]
  milestones: GalleryMilestoneEntry[]
  lightbox: {
    closeLabel: string
    prevLabel: string
    nextLabel: string
    dialogLabel: string
  }
}

export function isValidGalleryCategory(value: unknown): value is GalleryCategoryId {
  return (
    value === 'all' ||
    value === 'fox-hotel' ||
    value === 'pekanbaruxchange' ||
    value === 'events' ||
    value === 'milestones'
  )
}

export function isValidGallerySort(value: unknown): value is GallerySortId {
  return value === 'latest' || value === 'oldest' || value === 'az'
}

export const galleryV2Data: Record<HomeLanguage, GalleryV2Content> = {
  en: {
    metaTitle: 'Gallery | PT Halla Mohana',
    metaDescription:
      'Explore curated architectural photography, hospitality interiors, mall spaces, corporate events, and key milestones across PT Halla Mohana in Pekanbaru.',
    hero: {
      breadcrumbHome: 'Home',
      breadcrumbCurrent: 'Gallery',
      title: 'Gallery',
      subtitle:
        'Since a picture describes a thousand words, so shall we tell our story as it unfolds here and now.',
      bgImage: '/images/hotel/overview-facade-landscape.jpg',
      bgAlt:
        'Aerial view of PT Halla Mohana integrated complex uniting FOX Hotel Pekanbaru and PekanbaruXchange along Jalan Riau',
    },
    controls: {
      sidebarAriaLabel: 'Gallery categories',
      sortLabel: 'Sort By',
      sortAriaLabel: 'Sort gallery items',
      sortOptions: [
        { id: 'latest', label: 'Latest' },
        { id: 'oldest', label: 'Oldest' },
        { id: 'az', label: 'Title A - Z' },
      ],
      categories: [
        { id: 'all', label: 'All Gallery', heading: 'GALLERY' },
        { id: 'fox-hotel', label: 'FOX Hotel', heading: 'FOX HOTEL' },
        { id: 'pekanbaruxchange', label: 'PekanbaruXchange', heading: 'PEKANBARUXCHANGE' },
        { id: 'events', label: 'Events', heading: 'EVENTS' },
        { id: 'milestones', label: 'Milestones', heading: 'MILESTONES' },
      ],
      paginationAriaLabel: 'Gallery pages',
      prevPageLabel: 'Previous page',
      nextPageLabel: 'Next page',
      viewPhotoLabel: 'Inspect photograph',
      milestonesIntro:
        'Key milestones marking the establishment and growth of PT Halla Mohana on Jalan Riau, Pekanbaru.',
    },
    items: [
      {
        id: 'fox-rooftop-pool',
        src: '/images/New-Asset/Hotel/Pool.png',
        width: 1536,
        height: 1024,
        title: 'Rooftop Infinity Pool & Skyline',
        alt: 'Twilight view across the rooftop infinity pool overlooking the illuminated Pekanbaru skyline at FOX Hotel Pekanbaru',
        description:
          'Signature rooftop infinity swimming pool offering uninterrupted evening vistas across Pekanbaru for business and leisure guests.',
        metaLine: 'FOX Hotel · Rooftop',
        location: 'FOX Hotel Pekanbaru',
        year: '2018',
        sortOrder: 130,
        categories: ['fox-hotel', 'milestones'],
      },
      {
        id: 'px-main-atrium',
        src: '/images/New-Asset/Mall Photo/ATRIUM.png',
        width: 1448,
        height: 1086,
        title: 'Main Atrium & Concierge Hall',
        alt: 'Bright modern atrium corridor and wood-latticed concierge counter inside PekanbaruXchange',
        description:
          'Open light-filled mall atrium connecting retail corridors, community activations, and direct hotel access.',
        metaLine: 'PekanbaruXchange · Events',
        location: 'PekanbaruXchange',
        sortOrder: 120,
        categories: ['pekanbaruxchange', 'events', 'milestones'],
      },
      {
        id: 'fox-conference-hall',
        src: '/images/hotel/ballroom-orange-fox.jpg',
        width: 1600,
        height: 1067,
        title: 'FOX Conference & Seminar Hall',
        alt: 'Theatre-style corporate conference room prepared with presentation screen at FOX Hotel Pekanbaru',
        description:
          'Modular theatre-format convention hall equipped for corporate townhalls, product launches, and institutional conferences.',
        metaLine: 'Events · FOX Hotel MICE',
        location: 'FOX Hotel Pekanbaru',
        sortOrder: 110,
        categories: ['events', 'fox-hotel'],
      },
      {
        id: 'px-cinema-xxi',
        src: '/images/New-Asset/Mall Photo/XXI 2.png',
        width: 1448,
        height: 1086,
        title: 'Cinema XXI Box Office & Concourse',
        alt: 'Spacious Cinema XXI lobby with illuminated box office and refreshment counter at PekanbaruXchange',
        description:
          'Anchor entertainment destination bringing premier cinema screenings and weekend community gatherings to PekanbaruXchange.',
        metaLine: 'PekanbaruXchange · Entertainment',
        location: 'PekanbaruXchange',
        sortOrder: 100,
        categories: ['pekanbaruxchange', 'events'],
      },
      {
        id: 'fox-deluxe-king',
        src: '/images/New-Asset/Hotel/Deluxe.png',
        width: 1448,
        height: 1086,
        title: 'Deluxe King Business Guestroom',
        alt: 'Modern Deluxe King bedroom with warm wood accents and dedicated work desk at FOX Hotel Pekanbaru',
        description:
          'Tailored contemporary guestroom pairing restful bedding with an ergonomic workspace and reliable connectivity.',
        metaLine: 'FOX Hotel · Accommodation',
        location: 'FOX Hotel Pekanbaru',
        sortOrder: 90,
        categories: ['fox-hotel'],
      },
      {
        id: 'fox-wtf-dining',
        src: '/images/New-Asset/Hotel/Restaurant 2.png',
        width: 1448,
        height: 1086,
        title: 'WTF All-Day Dining Restaurant',
        alt: 'Contemporary dining tables and warm timber interior of WTF Restaurant at FOX Hotel Pekanbaru',
        description:
          'Signature all-day dining space serving curated Indonesian and international cuisine for breakfast, business lunches, and evening dining.',
        metaLine: 'FOX Hotel · Culinary',
        location: 'FOX Hotel Pekanbaru',
        sortOrder: 80,
        categories: ['fox-hotel'],
      },
      {
        id: 'px-jco-promenade',
        src: '/images/New-Asset/Mall Photo/J.co.png',
        width: 1448,
        height: 1086,
        title: 'J.CO Coffee & Lifestyle Promenade',
        alt: 'Modern J.CO coffee storefront and sunlit pedestrian walkway inside PekanbaruXchange',
        description:
          'Everyday culinary anchor along the ground-level promenade welcoming morning meetings and casual urban stopovers.',
        metaLine: 'PekanbaruXchange · Dining',
        location: 'PekanbaruXchange',
        sortOrder: 70,
        categories: ['pekanbaruxchange'],
      },
      {
        id: 'fox-roundtable-banquet',
        src: '/images/hotel/meeting-roundtable-fox.jpg',
        width: 1600,
        height: 1067,
        title: 'Executive Roundtable & Banquet',
        alt: 'Roundtable banquet setup inside the function hall at FOX Hotel Pekanbaru',
        description:
          'Versatile banquet layout hosting corporate dinners, leadership forums, and private celebrations.',
        metaLine: 'Events · FOX Hotel MICE',
        location: 'FOX Hotel Pekanbaru',
        sortOrder: 60,
        categories: ['events', 'fox-hotel'],
      },
      {
        id: 'px-kaha-billiard',
        src: '/images/New-Asset/Mall Photo/Kaha Billiard.png',
        width: 1448,
        height: 1086,
        title: 'Kaha Billiard & Recreation Lounge',
        alt: 'Bright modern billiard hall and social recreation lounge inside PekanbaruXchange',
        description:
          'Dedicated urban recreation venue enriching after-hours leisure inside PekanbaruXchange.',
        metaLine: 'PekanbaruXchange · Leisure',
        location: 'PekanbaruXchange',
        sortOrder: 50,
        categories: ['pekanbaruxchange'],
      },
      {
        id: 'px-wingstop',
        src: '/images/New-Asset/Mall Photo/Wingstop.png',
        width: 1448,
        height: 1086,
        title: 'Wingstop Culinary Destination',
        alt: 'Wingstop restaurant facade and modern seating zone at PekanbaruXchange',
        description:
          'Popular national dining brand anchoring the casual culinary experience at PekanbaruXchange.',
        metaLine: 'PekanbaruXchange · Dining',
        location: 'PekanbaruXchange',
        sortOrder: 40,
        categories: ['pekanbaruxchange'],
      },
      {
        id: 'fox-main-lobby',
        src: '/images/New-Asset/Hotel/Lobby.png',
        width: 1536,
        height: 1024,
        title: 'FOX Hotel Pekanbaru Revival & Launch',
        alt: 'Warm timber and marble reception lobby at FOX Hotel Pekanbaru',
        description:
          'Contemporary marble and warm-timber arrival hall marking the 8 March 2018 launch of FOX Hotel Pekanbaru.',
        metaLine: '08 Mar 2018 · FOX Hotel',
        location: 'FOX Hotel Pekanbaru',
        year: '2018',
        sortOrder: 30,
        categories: ['fox-hotel', 'milestones'],
      },
      {
        id: 'px-facade',
        src: '/images/New-Asset/Mall Photo/PX MALL.png',
        width: 1448,
        height: 1086,
        title: 'PekanbaruXchange Mall Opening & Events',
        alt: 'Exterior architectural view of PekanbaruXchange colorful geometric facade and main entrance plaza',
        description:
          'Distinctive polychromatic architectural facade welcoming daily visitors, retail brands, and community mall events since 2017.',
        metaLine: '01 Feb 2017 · PekanbaruXchange',
        location: 'PekanbaruXchange',
        year: '2017',
        sortOrder: 20,
        categories: ['pekanbaruxchange', 'milestones'],
      },
      {
        id: 'jalan-riau-landmark',
        src: '/images/hotel/overview-facade-landscape.jpg',
        width: 1920,
        height: 1200,
        title: 'Jalan Riau Complex Groundbreaking',
        alt: 'Aerial view of the FOX Hotel Pekanbaru tower directly connected to PekanbaruXchange shopping center',
        description:
          'Founded in 2013 under TMT Group and MahaDasha supervision, PT Halla Mohana broke ground on 2 December 2013 to develop its integrated Jalan Riau landmark.',
        metaLine: '02 Dec 2013 · Milestone',
        location: 'Jalan Riau No. 147, Pekanbaru',
        year: '2013',
        sortOrder: 10,
        categories: ['milestones', 'fox-hotel', 'pekanbaruxchange'],
      },
    ],
    milestones: [
      {
        id: 'milestone-present',
        photoId: 'px-main-atrium',
        year: 'Present',
        periodLabel: 'Integrated Landmark',
        title: 'One Connected Address for Business & Community',
        summary:
          'PT Halla Mohana continues to steward FOX Hotel Pekanbaru and PekanbaruXchange as a single address uniting corporate hospitality, everyday dining, and family recreation.',
        location: 'Jalan Riau Corridor, Pekanbaru',
        sortOrder: 50,
        src: '/images/New-Asset/Mall Photo/ATRIUM.png',
        width: 1448,
        height: 1086,
        alt: 'Modern open atrium and concierge hall inside PekanbaruXchange',
      },
      {
        id: 'milestone-2018-skyline',
        photoId: 'fox-rooftop-pool',
        year: '2018+',
        periodLabel: 'Hospitality Flagship',
        title: '225-Room Business Hotel & Rooftop Skyline Deck',
        summary:
          'Raising hospitality standards in Pekanbaru with 225 modern rooms, rooftop infinity pool overlooking the city, WTF Restaurant, lounge bar, and modular MICE conference spaces.',
        location: 'FOX Hotel Pekanbaru',
        sortOrder: 40,
        src: '/images/New-Asset/Hotel/Pool.png',
        width: 1536,
        height: 1024,
        alt: 'Rooftop infinity swimming pool overlooking Pekanbaru at twilight',
      },
      {
        id: 'milestone-2018-launch',
        photoId: 'fox-main-lobby',
        year: '2018',
        periodLabel: '08 March 2018',
        title: 'Revival & Launch of FOX Hotel Pekanbaru',
        summary:
          'FOX Hotel Pekanbaru launched with a four-star contemporary hospitality concept designed for modern business travelers, groups, and corporate guests.',
        location: 'FOX Hotel Pekanbaru',
        sortOrder: 30,
        src: '/images/New-Asset/Hotel/Lobby.png',
        width: 1536,
        height: 1024,
        alt: 'Main arrival lobby of FOX Hotel Pekanbaru',
      },
      {
        id: 'milestone-2017',
        photoId: 'px-facade',
        year: '2017',
        periodLabel: '01 February 2017',
        title: 'PekanbaruXchange Operations & Mall Events',
        summary:
          'PekanbaruXchange opened as an urban lifestyle destination, hosting community events while bringing national retail, culinary anchors, and Cinema XXI together.',
        location: 'PekanbaruXchange',
        sortOrder: 20,
        src: '/images/New-Asset/Mall Photo/PX MALL.png',
        width: 1448,
        height: 1086,
        alt: 'Exterior architectural facade of PekanbaruXchange shopping center',
      },
      {
        id: 'milestone-2013',
        photoId: 'jalan-riau-landmark',
        year: '2013',
        periodLabel: '02 December 2013',
        title: 'Company Establishment & Jalan Riau Groundbreaking',
        summary:
          'Established in 2013 under the Tiara Marga Trakindo (TMT) Group and MahaDasha supervision, PT Halla Mohana officially broke ground on its initial hotel and shopping center project on Jalan Riau.',
        location: 'Jalan Riau No. 147, Pekanbaru',
        sortOrder: 10,
        src: '/images/hotel/overview-facade-landscape.jpg',
        width: 1920,
        height: 1200,
        alt: 'Aerial architectural view of the integrated hotel and shopping center complex on Jalan Riau',
      },
    ],
    lightbox: {
      closeLabel: 'Close photo viewer',
      prevLabel: 'Previous photograph',
      nextLabel: 'Next photograph',
      dialogLabel: 'Gallery photograph viewer',
    },
  },
  id: {
    metaTitle: 'Galeri | PT Halla Mohana',
    metaDescription:
      'Jelajahi dokumentasi arsitektur pilihan, interior perhotelan, ruang mal, acara korporasi, dan tonggak sejarah PT Halla Mohana di Pekanbaru.',
    hero: {
      breadcrumbHome: 'Beranda',
      breadcrumbCurrent: 'Galeri',
      title: 'Galeri',
      subtitle:
        'Karena sebuah gambar melukiskan seribu kata, kami menuturkan perjalanan kami sebagaimana ia berkembang di sini dan saat ini.',
      bgImage: '/images/hotel/overview-facade-landscape.jpg',
      bgAlt:
        'Tampak udara kawasan terpadu PT Halla Mohana yang menyatukan FOX Hotel Pekanbaru dan PekanbaruXchange di Jalan Riau',
    },
    controls: {
      sidebarAriaLabel: 'Kategori galeri',
      sortLabel: 'Urutkan',
      sortAriaLabel: 'Urutkan foto galeri',
      sortOptions: [
        { id: 'latest', label: 'Terbaru' },
        { id: 'oldest', label: 'Terlama' },
        { id: 'az', label: 'Judul A - Z' },
      ],
      categories: [
        { id: 'all', label: 'Semua Galeri', heading: 'GALERI' },
        { id: 'fox-hotel', label: 'FOX Hotel', heading: 'FOX HOTEL' },
        { id: 'pekanbaruxchange', label: 'PekanbaruXchange', heading: 'PEKANBARUXCHANGE' },
        { id: 'events', label: 'Acara', heading: 'ACARA' },
        { id: 'milestones', label: 'Tonggak Sejarah', heading: 'TONGGAK SEJARAH' },
      ],
      paginationAriaLabel: 'Halaman galeri',
      prevPageLabel: 'Halaman sebelumnya',
      nextPageLabel: 'Halaman berikutnya',
      viewPhotoLabel: 'Perbesar foto',
      milestonesIntro:
        'Tonggak penting yang menandai pendirian dan perkembangan PT Halla Mohana di Jalan Riau, Pekanbaru.',
    },
    items: [
      {
        id: 'fox-rooftop-pool',
        src: '/images/New-Asset/Hotel/Pool.png',
        width: 1536,
        height: 1024,
        title: 'Kolam Renang Rooftop Infinity',
        alt: 'Pemandangan senja di kolam renang rooftop infinity menghadap panorama lampu kota Pekanbaru di FOX Hotel',
        description:
          'Kolam renang rooftop infinity ikonik dengan panorama terbuka kota Pekanbaru bagi tamu bisnis maupun wisata.',
        metaLine: 'FOX Hotel · Rooftop',
        location: 'FOX Hotel Pekanbaru',
        year: '2018',
        sortOrder: 130,
        categories: ['fox-hotel', 'milestones'],
      },
      {
        id: 'px-main-atrium',
        src: '/images/New-Asset/Mall Photo/ATRIUM.png',
        width: 1448,
        height: 1086,
        title: 'Atrium Utama & Meja Layanan',
        alt: 'Koridor atrium modern yang terang dan meja concierge bermotif kisi kayu di PekanbaruXchange',
        description:
          'Atrium terbuka bercahaya alami yang menghubungkan koridor ritel, aktivitas komunitas, serta akses langsung menuju hotel.',
        metaLine: 'PekanbaruXchange · Acara',
        location: 'PekanbaruXchange',
        sortOrder: 120,
        categories: ['pekanbaruxchange', 'events', 'milestones'],
      },
      {
        id: 'fox-conference-hall',
        src: '/images/hotel/ballroom-orange-fox.jpg',
        width: 1600,
        height: 1067,
        title: 'Ruang Konferensi & Seminar FOX',
        alt: 'Ruang konferensi korporasi tata letak teater dengan layar presentasi di FOX Hotel Pekanbaru',
        description:
          'Ruang konvensi modular berformat teater untuk seminar korporasi, peluncuran produk, dan forum institusi.',
        metaLine: 'Acara · Area MICE FOX Hotel',
        location: 'FOX Hotel Pekanbaru',
        sortOrder: 110,
        categories: ['events', 'fox-hotel'],
      },
      {
        id: 'px-cinema-xxi',
        src: '/images/New-Asset/Mall Photo/XXI 2.png',
        width: 1448,
        height: 1086,
        title: 'Cinema XXI Box Office & Lobi',
        alt: 'Lobi Cinema XXI yang luas lengkap dengan loket tiket dan konter kudapan di PekanbaruXchange',
        description:
          'Destinasi hiburan unggulan yang menghadirkan pemutaran film terbaru dan suasana akhir pekan di PekanbaruXchange.',
        metaLine: 'PekanbaruXchange · Hiburan',
        location: 'PekanbaruXchange',
        sortOrder: 100,
        categories: ['pekanbaruxchange', 'events'],
      },
      {
        id: 'fox-deluxe-king',
        src: '/images/New-Asset/Hotel/Deluxe.png',
        width: 1448,
        height: 1086,
        title: 'Kamar Bisnis Deluxe King',
        alt: 'Interior kamar Deluxe King modern dengan sentuhan kayu hangat dan meja kerja di FOX Hotel Pekanbaru',
        description:
          'Kamar modern yang memadukan kenyamanan istirahat dengan meja kerja ergonomis dan konektivitas andal.',
        metaLine: 'FOX Hotel · Akomodasi',
        location: 'FOX Hotel Pekanbaru',
        sortOrder: 90,
        categories: ['fox-hotel'],
      },
      {
        id: 'fox-wtf-dining',
        src: '/images/New-Asset/Hotel/Restaurant 2.png',
        width: 1448,
        height: 1086,
        title: 'Restoran Sepanjang Hari WTF',
        alt: 'Interior ruang makan modern dengan meja kayu hangat di Restoran WTF FOX Hotel Pekanbaru',
        description:
          'Ruang kuliner sepanjang hari yang menyajikan hidangan nusantara dan internasional untuk sarapan hingga jamuan bisnis.',
        metaLine: 'FOX Hotel · Kuliner',
        location: 'FOX Hotel Pekanbaru',
        sortOrder: 80,
        categories: ['fox-hotel'],
      },
      {
        id: 'px-jco-promenade',
        src: '/images/New-Asset/Mall Photo/J.co.png',
        width: 1448,
        height: 1086,
        title: 'Promenade Kafe J.CO',
        alt: 'Gerai J.CO modern dan jalur pejalan kaki yang terang di PekanbaruXchange',
        description:
          'Tenant kuliner favorit di lantai dasar untuk pertemuan santai pagi hari dan waktu singgah bersama kolega.',
        metaLine: 'PekanbaruXchange · Kuliner',
        location: 'PekanbaruXchange',
        sortOrder: 70,
        categories: ['pekanbaruxchange'],
      },
      {
        id: 'fox-roundtable-banquet',
        src: '/images/hotel/meeting-roundtable-fox.jpg',
        width: 1600,
        height: 1067,
        title: 'Jamuan Meja Bundar & Forum Eksekutif',
        alt: 'Tata ruang jamuan meja bundar di ruang serbaguna FOX Hotel Pekanbaru',
        description:
          'Tata letak jamuan fleksibel untuk makan malam korporasi, forum pimpinan, maupun perayaan privat.',
        metaLine: 'Acara · Area MICE FOX Hotel',
        location: 'FOX Hotel Pekanbaru',
        sortOrder: 60,
        categories: ['events', 'fox-hotel'],
      },
      {
        id: 'px-kaha-billiard',
        src: '/images/New-Asset/Mall Photo/Kaha Billiard.png',
        width: 1448,
        height: 1086,
        title: 'Kaha Billiard & Ruang Rekreasi',
        alt: 'Arena biliar modern dan ruang rekreasi sosial yang terang di dalam PekanbaruXchange',
        description:
          'Fasilitas rekreasi urban modern yang memperkaya pilihan waktu luang di PekanbaruXchange.',
        metaLine: 'PekanbaruXchange · Rekreasi',
        location: 'PekanbaruXchange',
        sortOrder: 50,
        categories: ['pekanbaruxchange'],
      },
      {
        id: 'px-wingstop',
        src: '/images/New-Asset/Mall Photo/Wingstop.png',
        width: 1448,
        height: 1086,
        title: 'Destinasi Kuliner Wingstop',
        alt: 'Fasad restoran Wingstop dan area duduk modern di PekanbaruXchange',
        description:
          'Salah satu brand kuliner nasional terkemuka yang melengkapi pilihan bersantap di PekanbaruXchange.',
        metaLine: 'PekanbaruXchange · Kuliner',
        location: 'PekanbaruXchange',
        sortOrder: 40,
        categories: ['pekanbaruxchange'],
      },
      {
        id: 'fox-main-lobby',
        src: '/images/New-Asset/Hotel/Lobby.png',
        width: 1536,
        height: 1024,
        title: 'Peluncuran FOX Hotel Pekanbaru',
        alt: 'Lobi resepsionis berlapis kayu hangat dan marmer di FOX Hotel Pekanbaru',
        description:
          'Ruang kedatangan marmer dan kayu hangat yang menandai peluncuran FOX Hotel Pekanbaru pada 8 Maret 2018.',
        metaLine: '08 Mar 2018 · FOX Hotel',
        location: 'FOX Hotel Pekanbaru',
        year: '2018',
        sortOrder: 30,
        categories: ['fox-hotel', 'milestones'],
      },
      {
        id: 'px-facade',
        src: '/images/New-Asset/Mall Photo/PX MALL.png',
        width: 1448,
        height: 1086,
        title: 'Pembukaan & Acara PekanbaruXchange',
        alt: 'Tampak eksterior arsitektur fasad geometris penuh warna dan plaza pintu masuk PekanbaruXchange',
        description:
          'Fasad arsitektur geometris yang menyambut pengunjung harian, brand ritel, dan ragam acara mal sejak 2017.',
        metaLine: '01 Feb 2017 · PekanbaruXchange',
        location: 'PekanbaruXchange',
        year: '2017',
        sortOrder: 20,
        categories: ['pekanbaruxchange', 'milestones'],
      },
      {
        id: 'jalan-riau-landmark',
        src: '/images/hotel/overview-facade-landscape.jpg',
        width: 1920,
        height: 1200,
        title: 'Peletakan Batu Pertama Kawasan Jalan Riau',
        alt: 'Tampak udara menara FOX Hotel Pekanbaru yang terhubung langsung dengan pusat perbelanjaan PekanbaruXchange',
        description:
          'Didirikan pada 2013 di bawah Grup TMT dan supervisi MahaDasha, PT Halla Mohana meresmikan peletakan batu pertama proyek kawasan terpadunya pada 2 Desember 2013.',
        metaLine: '02 Des 2013 · Tonggak Sejarah',
        location: 'Jalan Riau No. 147, Pekanbaru',
        year: '2013',
        sortOrder: 10,
        categories: ['milestones', 'fox-hotel', 'pekanbaruxchange'],
      },
    ],
    milestones: [
      {
        id: 'milestone-present',
        photoId: 'px-main-atrium',
        year: 'Kini',
        periodLabel: 'Kawasan Terpadu',
        title: 'Satu Alamat Terhubung Bagi Bisnis & Komunitas',
        summary:
          'PT Halla Mohana terus mengelola FOX Hotel Pekanbaru dan PekanbaruXchange sebagai satu destinasi yang menyatukan layanan bisnis, kuliner harian, dan rekreasi keluarga.',
        location: 'Koridor Jalan Riau, Pekanbaru',
        sortOrder: 50,
        src: '/images/New-Asset/Mall Photo/ATRIUM.png',
        width: 1448,
        height: 1086,
        alt: 'Atrium terbuka modern dan meja layanan di dalam PekanbaruXchange',
      },
      {
        id: 'milestone-2018-skyline',
        photoId: 'fox-rooftop-pool',
        year: '2018+',
        periodLabel: 'Unggulan Perhotelan',
        title: 'Hotel Bisnis 225 Kamar & Dek Kolam Rooftop',
        summary:
          'Meningkatkan standar perhotelan Pekanbaru melalui 225 kamar modern, kolam renang rooftop infinity menghadap cakrawala kota, Restoran WTF, lounge bar, dan ruang MICE modular.',
        location: 'FOX Hotel Pekanbaru',
        sortOrder: 40,
        src: '/images/New-Asset/Hotel/Pool.png',
        width: 1536,
        height: 1024,
        alt: 'Kolam renang rooftop infinity menghadap pemandangan malam Pekanbaru',
      },
      {
        id: 'milestone-2018-launch',
        photoId: 'fox-main-lobby',
        year: '2018',
        periodLabel: '08 Maret 2018',
        title: 'Peluncuran & Kebangkitan FOX Hotel Pekanbaru',
        summary:
          'FOX Hotel Pekanbaru resmi meluncur dengan konsep hotel bintang empat kontemporer yang menyasar pebisnis modern, rombongan, dan tamu korporasi.',
        location: 'FOX Hotel Pekanbaru',
        sortOrder: 30,
        src: '/images/New-Asset/Hotel/Lobby.png',
        width: 1536,
        height: 1024,
        alt: 'Lobi kedatangan utama FOX Hotel Pekanbaru',
      },
      {
        id: 'milestone-2017',
        photoId: 'px-facade',
        year: '2017',
        periodLabel: '01 Februari 2017',
        title: 'Operasional & Ragam Acara PekanbaruXchange',
        summary:
          'PekanbaruXchange hadir sebagai pusat gaya hidup urban, menyelenggarakan ragam acara komunitas sambil menyatukan tenant ritel nasional, kuliner unggulan, dan Cinema XXI.',
        location: 'PekanbaruXchange',
        sortOrder: 20,
        src: '/images/New-Asset/Mall Photo/PX MALL.png',
        width: 1448,
        height: 1086,
        alt: 'Tampak eksterior arsitektur pusat perbelanjaan PekanbaruXchange',
      },
      {
        id: 'milestone-2013',
        photoId: 'jalan-riau-landmark',
        year: '2013',
        periodLabel: '02 Desember 2013',
        title: 'Pendirian Perusahaan & Peletakan Batu Pertama Jalan Riau',
        summary:
          'Didirikan pada 2013 di bawah naungan Grup Tiara Marga Trakindo (TMT) dan supervisi MahaDasha, PT Halla Mohana meresmikan peletakan batu pertama proyek hotel dan mal perdananya di Jalan Riau.',
        location: 'Jalan Riau No. 147, Pekanbaru',
        sortOrder: 10,
        src: '/images/hotel/overview-facade-landscape.jpg',
        width: 1920,
        height: 1200,
        alt: 'Tampak udara kawasan terpadu hotel dan pusat perbelanjaan di Jalan Riau',
      },
    ],
    lightbox: {
      closeLabel: 'Tutup penampil foto',
      prevLabel: 'Foto sebelumnya',
      nextLabel: 'Foto berikutnya',
      dialogLabel: 'Penampil foto galeri',
    },
  },
}

import type { HomeLanguage } from '@/lib/home-copy'
import { NEW_ASSETS } from '@/lib/home-v1-data'

export interface PropertyGalleryImage {
  src: string
  alt: string
  caption: string
}

export interface PropertyHighlight {
  value: string
  label: string
}

export interface PropertyShowcaseItem {
  id: 'fox-hotel' | 'pekanbaruxchange'
  category: string
  name: string
  tagline: string
  location: string
  phone: string
  phoneHref: string
  websiteUrl: string
  websiteLabel: string
  websiteHint: string
  logoSrc?: string
  accent: 'green' | 'coral'
  layout: 'standard' | 'reversed'
  pitch: string
  highlights: PropertyHighlight[]
  tags: string[]
  gallery: PropertyGalleryImage[]
  morePhotosLabel: string
}

export interface PropertiesV2Content {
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
  properties: PropertyShowcaseItem[]
  lightbox: {
    closeLabel: string
    prevLabel: string
    nextLabel: string
    visitLabel: string
  }
  partnershipCta: {
    title: string
    subtitle: string
    address: string
    primaryLabel: string
    primaryHref: string
    secondaryLabel: string
    secondaryHref: string
  }
}

export const OFFICIAL_PROPERTY_URLS = {
  foxHotel: 'https://www.discoverasr.com/id/fox-hotels/indonesia/fox-hotel-pekanbaru',
  pekanbaruXchange: 'https://pekanbaruxchange.com/',
} as const

export const propertiesV2Data: Record<HomeLanguage, PropertiesV2Content> = {
  en: {
    metaTitle: 'Properties | PT Halla Mohana',
    metaDescription:
      'Explore PT Halla Mohana flagship properties on Jalan Riau, Pekanbaru: FOX Hotel Pekanbaru and PekanbaruXchange lifestyle shopping center.',
    hero: {
      breadcrumbHome: 'Home',
      breadcrumbCurrent: 'Properties',
      title: 'One Address, Two Landmarks.',
      subtitle:
        "A contemporary business hotel and urban lifestyle center connected under one roof on Pekanbaru's Jalan Riau.",
      bgImage: '/images/properties/properties-hero-family.jpg',
      bgAlt: 'Happy family enjoying shopping together at PT Halla Mohana lifestyle destination',
    },
    properties: [
      {
        id: 'fox-hotel',
        category: 'Business Hospitality',
        name: 'FOX Hotel Pekanbaru',
        tagline: 'Elevated stays crowned by Pekanbaru’s highest indoor rooftop sky pool.',
        location: 'Jl. Riau No. 147, Pekanbaru · 30 min from SSK II Airport',
        phone: '+62 761 741 5999',
        phoneHref: 'tel:+627617415999',
        websiteUrl: OFFICIAL_PROPERTY_URLS.foxHotel,
        websiteLabel: 'Visit Official Website',
        websiteHint: 'Book rooms & MICE on Discover ASR',
        accent: 'green',
        layout: 'standard',
        pitch:
          "Designed for modern business travelers and effortless city escapes, FOX Hotel Pekanbaru pairs 225 contemporary rooms with flexible meeting suites, signature dining, and direct indoor access to PekanbaruXchange.",
        highlights: [
          { value: '225', label: 'Contemporary Rooms' },
          { value: 'Sky Pool', label: 'Highest Indoor Rooftop' },
          { value: 'MICE', label: 'Flexible Meeting Suites' },
          { value: 'Direct', label: 'Indoor Mall Access' },
        ],
        tags: [
          'Deluxe & Executive Suites',
          'Indoor Rooftop Pool',
          'All-Day Dining & Lounge',
          'Meeting & Ballroom',
          'Fitness & Spa',
        ],
        morePhotosLabel: '+3 Photos',
        gallery: [
          {
            src: NEW_ASSETS.hotelPool,
            alt: 'Indoor rooftop sky pool overlooking Pekanbaru skyline at FOX Hotel Pekanbaru',
            caption: 'Indoor Rooftop Sky Pool · Panoramic City Skyline',
          },
          {
            src: NEW_ASSETS.hotelDeluxe,
            alt: 'Modern Deluxe guest room interior at FOX Hotel Pekanbaru',
            caption: 'Contemporary Deluxe Guest Room',
          },
          {
            src: NEW_ASSETS.hotelLobby,
            alt: 'Sleek marble arrival lobby at FOX Hotel Pekanbaru',
            caption: 'Main Arrival Lobby & Reception',
          },
          {
            src: NEW_ASSETS.hotelBar,
            alt: 'Illuminated modern bar lounge interior at FOX Hotel Pekanbaru',
            caption: 'Modern Lounge & Bar',
          },
          {
            src: NEW_ASSETS.hotelRestaurant2,
            alt: 'Bright contemporary all-day dining restaurant inside FOX Hotel Pekanbaru',
            caption: 'All-Day Dining & Buffet Hall',
          },
          {
            src: NEW_ASSETS.hotelMeeting,
            alt: 'Corporate roundtable meeting suite at FOX Hotel Pekanbaru',
            caption: 'Flexible MICE & Corporate Meeting Suite',
          },
        ],
      },
      {
        id: 'pekanbaruxchange',
        category: 'Urban Lifestyle Center',
        name: 'PekanbaruXchange',
        tagline: 'Where retail, Cinema XXI, al fresco dining, and family moments converge.',
        location: 'Jl. Riau No. 147, Pekanbaru · Connected to FOX Hotel',
        phone: '+62 761 741 5000',
        phoneHref: 'tel:+627617415000',
        websiteUrl: OFFICIAL_PROPERTY_URLS.pekanbaruXchange,
        websiteLabel: 'Visit Official Website',
        websiteHint: 'Explore directory & events at pekanbaruxchange.com',
        logoSrc: NEW_ASSETS.pxLogo,
        accent: 'coral',
        layout: 'reversed',
        pitch:
          "Standing along Jalan Riau's bustling commercial corridor, PekanbaruXchange brings together premier cinema entertainment, open-air dining, national retail anchors, and direct hotel footfall in one vibrant landmark.",
        highlights: [
          { value: 'Cinema XXI', label: 'Entertainment Anchor' },
          { value: 'Al Fresco', label: 'Open-Air Dining' },
          { value: 'Family Hub', label: 'Lifestyle & Play' },
          { value: 'Connected', label: 'Direct Hotel Bridge' },
        ],
        tags: ['Cinema XXI', 'J.CO Coffee', 'Wingstop', 'MR.DIY', 'Fruit City', 'Kaha Billiard'],
        morePhotosLabel: '+3 Photos',
        gallery: [
          {
            src: NEW_ASSETS.mallFacade,
            alt: 'Contemporary colorful geometric exterior facade of PekanbaruXchange',
            caption: 'PekanbaruXchange · Jalan Riau Landmark Facade',
          },
          {
            src: NEW_ASSETS.mallXxi,
            alt: 'Cinema XXI entertainment theater entrance at PekanbaruXchange',
            caption: 'Cinema XXI · 3rd Floor Entertainment Anchor',
          },
          {
            src: NEW_ASSETS.mallJco,
            alt: 'Al fresco coffee promenade and open-air terrace at PekanbaruXchange',
            caption: 'Ground-Floor Al Fresco Dining & Coffee Promenade',
          },
          {
            src: NEW_ASSETS.mallAtrium,
            alt: 'Spacious illuminated main atrium concourse inside PekanbaruXchange',
            caption: 'Main Atrium & Customer Concierge',
          },
          {
            src: NEW_ASSETS.mallWingstop,
            alt: 'Wingstop culinary dining outlet at PekanbaruXchange',
            caption: 'Culinary & F&B Destinations',
          },
          {
            src: NEW_ASSETS.mallFruitCity,
            alt: 'Fruit City family play and recreation space inside PekanbaruXchange',
            caption: 'Family Play & Recreation Zone',
          },
        ],
      },
    ],
    lightbox: {
      closeLabel: 'Close gallery',
      prevLabel: 'Previous photo',
      nextLabel: 'Next photo',
      visitLabel: 'Visit Official Website',
    },
    partnershipCta: {
      title: 'Leasing, Events & Corporate Partnerships',
      subtitle:
        'Connect directly with our commercial leasing or hospitality team for retail space availability, corporate room blocks, and MICE inquiries.',
      address: 'Jl. Riau No. 147, Pekanbaru, Riau · 30 min from Sultan Syarif Kasim II Airport',
      primaryLabel: 'Contact Our Team',
      primaryHref: '/contact',
      secondaryLabel: 'Call Site Office',
      secondaryHref: 'tel:+627617415999',
    },
  },

  id: {
    metaTitle: 'Properti | PT Halla Mohana',
    metaDescription:
      'Jelajahi properti unggulan PT Halla Mohana di Jalan Riau, Pekanbaru: FOX Hotel Pekanbaru dan pusat gaya hidup PekanbaruXchange.',
    hero: {
      breadcrumbHome: 'Beranda',
      breadcrumbCurrent: 'Properti',
      title: 'Satu Alamat, Dua Destinasi.',
      subtitle:
        'Hotel bisnis modern dan pusat gaya hidup urban yang terhubung langsung di Jalan Riau, Pekanbaru.',
      bgImage: '/images/properties/properties-hero-family.jpg',
      bgAlt: 'Keluarga bahagia menikmati pengalaman berbelanja bersama di pusat gaya hidup PT Halla Mohana',
    },
    properties: [
      {
        id: 'fox-hotel',
        category: 'Hotel Bisnis Modern',
        name: 'FOX Hotel Pekanbaru',
        tagline: 'Pengalaman menginap berkelas dengan kolam renang indoor rooftop tertinggi di Pekanbaru.',
        location: 'Jl. Riau No. 147, Pekanbaru · 30 menit dari Bandara SSK II',
        phone: '+62 761 741 5999',
        phoneHref: 'tel:+627617415999',
        websiteUrl: OFFICIAL_PROPERTY_URLS.foxHotel,
        websiteLabel: 'Kunjungi Website Resmi',
        websiteHint: 'Reservasi kamar & MICE di Discover ASR',
        accent: 'green',
        layout: 'standard',
        pitch:
          'Dirancang bagi pelaku perjalanan bisnis maupun liburan akhir pekan, FOX Hotel Pekanbaru memadukan 225 kamar kontemporer, ruang pertemuan MICE fleksibel, restoran unggulan, serta akses langsung ke PekanbaruXchange.',
        highlights: [
          { value: '225', label: 'Kamar Modern' },
          { value: 'Sky Pool', label: 'Rooftop Indoor Tertinggi' },
          { value: 'MICE', label: 'Ruang Rapat Fleksibel' },
          { value: 'Langsung', label: 'Akses Indoor ke Mal' },
        ],
        tags: [
          'Kamar Deluxe & Executive',
          'Kolam Indoor Rooftop',
          'Restoran & Lounge Bar',
          'Ruang Meeting & Ballroom',
          'Fitness & Spa',
        ],
        morePhotosLabel: '+3 Foto',
        gallery: [
          {
            src: NEW_ASSETS.hotelPool,
            alt: 'Kolam renang indoor rooftop dengan panorama malam kota Pekanbaru di FOX Hotel Pekanbaru',
            caption: 'Kolam Renang Indoor Rooftop · Panorama Kota Pekanbaru',
          },
          {
            src: NEW_ASSETS.hotelDeluxe,
            alt: 'Interior kamar Deluxe modern di FOX Hotel Pekanbaru',
            caption: 'Kamar Deluxe Kontemporer',
          },
          {
            src: NEW_ASSETS.hotelLobby,
            alt: 'Lobi kedatangan marmer modern di FOX Hotel Pekanbaru',
            caption: 'Lobi Kedatangan & Resepsionis Utama',
          },
          {
            src: NEW_ASSETS.hotelBar,
            alt: 'Interior lounge bar modern berbalut cahaya hangat di FOX Hotel Pekanbaru',
            caption: 'Lounge & Bar Modern',
          },
          {
            src: NEW_ASSETS.hotelRestaurant2,
            alt: 'Restoran sepanjang hari kontemporer di FOX Hotel Pekanbaru',
            caption: 'Restoran Sepanjang Hari & Area Prasmanan',
          },
          {
            src: NEW_ASSETS.hotelMeeting,
            alt: 'Ruang rapat korporasi fleksibel di FOX Hotel Pekanbaru',
            caption: 'Ruang Rapat MICE & Korporasi',
          },
        ],
      },
      {
        id: 'pekanbaruxchange',
        category: 'Pusat Gaya Hidup Urban',
        name: 'PekanbaruXchange',
        tagline: 'Perpaduan ritel pilihan, Cinema XXI, kuliner al fresco, dan hiburan keluarga.',
        location: 'Jl. Riau No. 147, Pekanbaru · Terhubung dengan FOX Hotel',
        phone: '+62 761 741 5000',
        phoneHref: 'tel:+627617415000',
        websiteUrl: OFFICIAL_PROPERTY_URLS.pekanbaruXchange,
        websiteLabel: 'Kunjungi Website Resmi',
        websiteHint: 'Jelajahi tenant & acara di pekanbaruxchange.com',
        logoSrc: NEW_ASSETS.pxLogo,
        accent: 'coral',
        layout: 'reversed',
        pitch:
          'Hadir di koridor komersial strategis Jalan Riau, PekanbaruXchange menyatukan bioskop Cinema XXI, promenade kuliner ruang terbuka, tenant ritel nasional, dan arus pengunjung langsung dari FOX Hotel Pekanbaru.',
        highlights: [
          { value: 'Cinema XXI', label: 'Hiburan Utama' },
          { value: 'Al Fresco', label: 'Kuliner Ruang Terbuka' },
          { value: 'Keluarga', label: 'Belanja & Rekreasi' },
          { value: 'Terpadu', label: 'Terhubung ke Hotel' },
        ],
        tags: ['Cinema XXI', 'J.CO Coffee', 'Wingstop', 'MR.DIY', 'Fruit City', 'Kaha Billiard'],
        morePhotosLabel: '+3 Foto',
        gallery: [
          {
            src: NEW_ASSETS.mallFacade,
            alt: 'Tampak fasad geometris modern penuh warna PekanbaruXchange',
            caption: 'PekanbaruXchange · Ikon Arsitektur Jalan Riau',
          },
          {
            src: NEW_ASSETS.mallXxi,
            alt: 'Pintu masuk bioskop Cinema XXI di PekanbaruXchange',
            caption: 'Cinema XXI · Destinasi Hiburan Lantai 3',
          },
          {
            src: NEW_ASSETS.mallJco,
            alt: 'Promenade kafe al fresco di PekanbaruXchange',
            caption: 'Promenade Kuliner & Kafe Al Fresco Lantai Dasar',
          },
          {
            src: NEW_ASSETS.mallAtrium,
            alt: 'Atrium utama yang luas dan terang di PekanbaruXchange',
            caption: 'Atrium Utama & Layanan Pengunjung',
          },
          {
            src: NEW_ASSETS.mallWingstop,
            alt: 'Gerai kuliner Wingstop di PekanbaruXchange',
            caption: 'Destinasi Kuliner & F&B Pilihan',
          },
          {
            src: NEW_ASSETS.mallFruitCity,
            alt: 'Area bermain dan rekreasi keluarga Fruit City di PekanbaruXchange',
            caption: 'Zona Bermain & Rekreasi Keluarga',
          },
        ],
      },
    ],
    lightbox: {
      closeLabel: 'Tutup galeri',
      prevLabel: 'Foto sebelumnya',
      nextLabel: 'Foto berikutnya',
      visitLabel: 'Kunjungi Website Resmi',
    },
    partnershipCta: {
      title: 'Penyewaan Ruang, Acara & Kemitraan Bisnis',
      subtitle:
        'Hubungi tim komersial atau perhotelan kami secara langsung untuk informasi sewa tenant ritel, korporasi, maupun kebutuhan acara MICE.',
      address: 'Jl. Riau No. 147, Pekanbaru, Riau · 30 menit dari Bandara Sultan Syarif Kasim II',
      primaryLabel: 'Hubungi Tim Kami',
      primaryHref: '/contact?lang=id',
      secondaryLabel: 'Hubungi Site Office',
      secondaryHref: 'tel:+627617415999',
    },
  },
}

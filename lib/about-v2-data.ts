import type { HomeLanguage } from '@/lib/home-copy'
import { NEW_ASSETS } from '@/lib/home-v1-data'

export type AboutTabId =
  | 'overviews'
  | 'vision-mission'
  | 'core-values'
  | 'company-structure'
  | 'code-of-ethics'

export interface AboutTabMeta {
  id: AboutTabId
  label: string
  shortLabel: string
}

export interface OverviewStat {
  value: number
  suffix: string
  label: string
}

export interface OverviewChapter {
  kicker: string
  heading: string
  paragraphs: string[]
}

export interface HighlightSegment {
  text: string
  accent?: boolean
}

export interface MissionItem {
  id: string
  icon: 'jobs' | 'growth' | 'solutions' | 'community'
  tag: string
  segments: HighlightSegment[]
}

export interface ValueItem {
  id: string
  icon: 'integrity' | 'development' | 'excellence' | 'proactive' | 'accountability' | 'teamwork'
  title: string
  description: string
}

export interface LeadershipTraitItem {
  id: string
  title: string
  description: string
}

export interface OrgSubsidiary {
  name: string
  role?: string
  accent: 'amber' | 'plum' | 'sky' | 'green' | 'teal' | 'halla' | 'indigo' | 'blue'
  isHallaMohana?: boolean
  isMahaDasha?: boolean
  row: 1 | 2
}

export interface EthicsStakeholder {
  id: string
  icon: 'customers' | 'suppliers' | 'communities' | 'employees'
  title: string
  description: string
}

export interface AboutV2Content {
  metaTitle: string
  metaDescription: string
  hero: {
    breadcrumbHome: string
    breadcrumbCurrent: string
    eyebrow: string
    title: string
    subtitle: string
    watermark: string
    bgImage: string
    bgAlt: string
  }
  tablistLabel: string
  tabs: AboutTabMeta[]
  overviews: {
    eyebrow: string
    leadHeading: string
    tallImage: string
    tallAlt: string
    galleryCaption: string
    miniGallery: { src: string; alt: string; label: string }[]
    stats: OverviewStat[]
    heritageLabel: string
    heritageTitle: string
    heritageNote: string
    chapters: OverviewChapter[]
    ctaLabel: string
    ctaHref: string
  }
  visionMission: {
    visionEyebrow: string
    visionLabel: string
    visionSegments: HighlightSegment[]
    missionEyebrow: string
    missionHeading: string
    missions: MissionItem[]
  }
  coreValues: {
    valuesEyebrow: string
    valuesHeading: string
    valuesLead: string
    valuesInteractiveHint: string
    values: ValueItem[]
    traitsEyebrow: string
    traitsHeading: string
    traitsLead: string
    traits: LeadershipTraitItem[]
  }
  companyStructure: {
    eyebrow: string
    heading: string
    lead: string
    parentName: string
    parentSubtitle: string
    supervisingNoteTitle: string
    supervisingNoteBody: string
    subsidiaries: OrgSubsidiary[]
    assetsHeading: string
    assets: {
      badge: string
      title: string
      address: string
      summary: string
      image: string
      alt: string
      href: string
      ctaLabel: string
    }[]
  }
  codeOfEthics: {
    eyebrow: string
    heading: string
    lead: string
    badge: string
    principles: {
      id: string
      icon: 'fairness' | 'integrity'
      title: string
      body: string
    }[]
    stakeholderHeading: string
    stakeholders: EthicsStakeholder[]
    ctaEyebrow: string
    ctaTitle: string
    ctaBody: string
    primaryCtaLabel: string
    primaryCtaHref: string
    secondaryCtaLabel: string
    secondaryCtaHref: string
  }
}

export const ABOUT_TAB_IDS: AboutTabId[] = [
  'overviews',
  'vision-mission',
  'core-values',
  'company-structure',
  'code-of-ethics',
]

export const aboutV2Data: Record<HomeLanguage, AboutV2Content> = {
  en: {
    metaTitle: 'Corporate Info | PT Halla Mohana',
    metaDescription:
      'Official corporate profile of PT Halla Mohana: company overview, vision and mission, core values, leadership traits, TMT Group company structure, and code of business conduct and ethics.',
    hero: {
      breadcrumbHome: 'Home',
      breadcrumbCurrent: 'Corporate Info',
      eyebrow: 'PT Halla Mohana · TMT Group',
      title: 'Corporate Info',
      subtitle:
        'Commercial property and hospitality development backed by Tiara Marga Trakindo (TMT Group) and supervised by MahaDasha.',
      watermark: 'CORPORATE INFO',
      bgImage: NEW_ASSETS.hotelOverview,
      bgAlt: 'Integrated architectural complex of FOX HARRIS Hotel Pekanbaru and PekanbaruXchange',
    },
    tablistLabel: 'Corporate Info sections',
    tabs: [
      { id: 'overviews', label: 'Halla Mohana Overviews', shortLabel: 'Overviews' },
      { id: 'vision-mission', label: 'Vision & Mission', shortLabel: 'Vision & Mission' },
      {
        id: 'core-values',
        label: 'Core Values & Leadership Traits',
        shortLabel: 'Values & Traits',
      },
      { id: 'company-structure', label: 'Company Structure', shortLabel: 'Structure' },
      {
        id: 'code-of-ethics',
        label: 'Code of Business Conduct & Ethics',
        shortLabel: 'Code of Ethics',
      },
    ],
    overviews: {
      eyebrow: 'Halla Mohana Overviews',
      leadHeading:
        'PT Halla Mohana provides hospitality services that offer enjoyable stays and visits. We provide complete, efficient, and easily accessible facilities for business and lifestyle enjoyment.',
      tallImage: NEW_ASSETS.hotelLobby,
      tallAlt: 'Modern marble arrival lobby at FOX HARRIS Hotel Pekanbaru',
      galleryCaption:
        'Developing integrated hotels and shopping centers designed to serve modern business travelers, urban lifestyles, and families across Indonesia.',
      miniGallery: [
        {
          src: NEW_ASSETS.mallAtrium,
          alt: 'Bright multi-level atrium inside PekanbaruXchange shopping center',
          label: 'PekanbaruXchange Atrium',
        },
        {
          src: NEW_ASSETS.hotelPool,
          alt: 'Rooftop sky pool overlooking Pekanbaru city skyline at FOX HARRIS Hotel',
          label: 'FOX HARRIS Rooftop Pool',
        },
      ],
      stats: [
        { value: 2013, suffix: '', label: 'Year Established' },
        { value: 225, suffix: '', label: 'Hotel Rooms' },
        { value: 2, suffix: '', label: 'Connected Assets' },
      ],
      heritageLabel: 'Group Backing',
      heritageTitle: 'Member of MahaDasha · TMT Group',
      heritageNote:
        'Headquartered at Gedung TMT 1, 1st Floor, Jl. Cilandak KKO No. 1, Jakarta 12560, with flagship mixed-use operations at Jalan Riau No. 147, Pekanbaru.',
      chapters: [
        {
          kicker: 'Group Ecosystem',
          heading: 'Part of MahaDasha & TMT Group',
          paragraphs: [
            "Halla Mohana is a member of MahaDasha (PT Mahadana Dasha Utama), a subsidiary company of the TMT Group that focuses on managing the TMT Group's diversified business portfolio. With an organization comprising of experienced professionals, MahaDasha endeavors to optimize the earnings of its subsidiaries and balance the TMT Group's business portfolio.",
            "MahaDasha provides value-added services that support and strengthen each subsidiary's profitable and sustainable growth. MahaDasha increases shareholder value and creates new opportunities for expansion and growth.",
            'MahaDasha oversees subsidiaries in businesses encompassing integrated transport solutions for selected industries (heavy-duty trucks dealership), lease financing solutions for the heavy machinery segment, comprehensive tire solutions, integrated information technology solutions and property. As business grows, MahaDasha also continues to develop more opportunities to contribute significantly for the TMT Group in the future by entering into consumer retail business and hospitality industry.',
          ],
        },
        {
          kicker: 'Development Focus',
          heading: 'Business Traveler & Family Focus',
          paragraphs: [
            "It is the main goal for us at PT Halla Mohana to develop facilities which meet the demands of the business traveler and urban lifestyle requirement. Our projects include the building of Hotels and Shopping Center across Indonesia. The main objectives here are to provide the perfect place to stay in, shop and dine. Moreover, the importance of upholding business traveler and family values would certainly be a priority in building Hotels and Shopping Center that would suit everyone's needs.",
            "With this vision in mind, we are committed to provide the very best for ultimate expansion and growth of Indonesia's infrastructure especially in delivering a blend of product innovation and services for hospitality business.",
          ],
        },
        {
          kicker: 'Forward Commitment',
          heading: 'Strong Foundation & Fresh Concepts',
          paragraphs: [
            "As a new developer and part of one of Indonesia's largest companies, we believe that we are supported with a strong backbone as we take steady steps to build a secure foundation. With innovative ideas which are up to the minute, delivering fresh concepts will be our main emphasis in all of our establishments.",
            'We invite everyone to embark with us on a special journey that begins now, a journey that will reap successful results, a journey for you and for us.',
          ],
        },
      ],
      ctaLabel: 'Explore Flagship Properties',
      ctaHref: '/properties',
    },
    visionMission: {
      visionEyebrow: 'Corporate Direction',
      visionLabel: 'Vision',
      visionSegments: [
        { text: 'Deliver ' },
        { text: 'innovative products', accent: true },
        { text: ' and ' },
        { text: 'services', accent: true },
        { text: ', in ' },
        { text: 'hospitality business', accent: true },
        { text: ' to create a ' },
        { text: 'positive return', accent: true },
        { text: ' for shareholders.' },
      ],
      missionEyebrow: 'Strategic Mandates',
      missionHeading: 'Mission',
      missions: [
        {
          id: 'jobs',
          icon: 'jobs',
          tag: 'People & Opportunity',
          segments: [
            { text: 'To continually create ' },
            { text: 'meaningful', accent: true },
            { text: ' and ' },
            { text: 'challenging', accent: true },
            { text: ' job opportunities for as many Indonesians as possible.' },
          ],
        },
        {
          id: 'growth',
          icon: 'growth',
          tag: 'Shareholder Value',
          segments: [
            { text: 'To ensure ' },
            { text: 'sustainable', accent: true },
            { text: ' and ' },
            { text: 'profitable growth', accent: true },
            { text: ' that maximizes shareholder value.' },
          ],
        },
        {
          id: 'solutions',
          icon: 'solutions',
          tag: 'Guest Excellence',
          segments: [
            { text: 'To provide ' },
            { text: 'value-added solutions', accent: true },
            { text: ' that will optimize customer satisfaction.' },
          ],
        },
        {
          id: 'community',
          icon: 'community',
          tag: 'Corporate Citizenship',
          segments: [
            { text: 'To actively ' },
            { text: 'engage within communities', accent: true },
            { text: ' as good corporate citizen.' },
          ],
        },
      ],
    },
    coreValues: {
      valuesEyebrow: 'Corporate Culture',
      valuesHeading: 'Our Core Values',
      valuesLead:
        'Six foundational principles guiding daily decisions, guest service excellence, and long-term partnership across PT Halla Mohana.',
      valuesInteractiveHint: 'Select or hover any value to inspect its principle',
      values: [
        {
          id: 'integrity',
          icon: 'integrity',
          title: 'Integrity',
          description:
            'We enforce the highest ethical and moral standards, demonstrating honesty and fairness in all activities.',
        },
        {
          id: 'development',
          icon: 'development',
          title: 'Continuous Development',
          description:
            'We are committed to continuously developing both our companies and employees.',
        },
        {
          id: 'excellence',
          icon: 'excellence',
          title: 'Excellence',
          description: 'We continuously strive to achieve the highest standard of result.',
        },
        {
          id: 'proactive',
          icon: 'proactive',
          title: 'Proactive',
          description:
            'We pursue and adopt new techniques and approaches to improve our business quality.',
        },
        {
          id: 'accountability',
          icon: 'accountability',
          title: 'Accountability',
          description:
            'We assume responsibility to stakeholders for all the decisions and actions taken.',
        },
        {
          id: 'teamwork',
          icon: 'teamwork',
          title: 'Teamwork',
          description:
            'We promote and support a multicultural workforce based on trust and respect, achieving goals by communicating appropriately.',
        },
      ],
      traitsEyebrow: 'People Standard',
      traitsHeading: 'Leadership Traits',
      traitsLead:
        'Five leadership behaviors upheld by managers and professionals across our hospitality and commercial property operations.',
      traits: [
        {
          id: 'competent',
          title: 'Competent',
          description: 'Display leadership competence in making correct decisions.',
        },
        {
          id: 'visionary',
          title: 'Visionary',
          description:
            "Set encompassing goals; have a well-communicated vision that all members of the organization would take into ownership; envision how to succeed and establish priorities based on the company's core values.",
        },
        {
          id: 'inspiring',
          title: 'Inspiring',
          description:
            'Exhibit confidence in all interactions; take charge; demonstrate endurance; communicate, inspire, and empower others to achieve new heights.',
        },
        {
          id: 'self-actualizing',
          title: 'Self-Actualizing',
          description: 'Develop self potential and seek new challenges.',
        },
        {
          id: 'honest-humble',
          title: 'Honest & Humble',
          description:
            'Be sincere, modest, reliable, and straightforward in maintaining trustworthiness.',
        },
      ],
    },
    companyStructure: {
      eyebrow: 'Group Architecture',
      heading: 'Company Structure',
      lead: 'Official corporate structure positioning PT Halla Mohana within the Tiara Marga Trakindo (TMT Group) business ecosystem alongside its sister enterprises.',
      parentName: 'PT Tiara Marga Trakindo',
      parentSubtitle: 'TMT Group · Ultimate Holding',
      supervisingNoteTitle: 'MahaDasha Portfolio Supervision',
      supervisingNoteBody:
        'PT Halla Mohana is a member of MahaDasha (PT Mahadana Dasha Utama), the TMT Group subsidiary focused on managing and strengthening diversified subsidiaries across industrial, technology, retail, and hospitality sectors.',
      subsidiaries: [
        { name: 'PT Trakindo Utama', accent: 'amber', row: 1 },
        {
          name: 'PT Mahadana Dasha Utama',
          role: 'MahaDasha · Portfolio Supervision',
          accent: 'plum',
          isMahaDasha: true,
          row: 1,
        },
        { name: 'PT ABM Investama Tbk.', accent: 'sky', row: 1 },
        { name: 'PT Chandra Sakti Utama Leasing', accent: 'green', row: 1 },
        { name: 'PT Radana Bhaskara Finance Tbk.', accent: 'teal', row: 1 },
        {
          name: 'PT Halla Mohana',
          role: 'Property & Hospitality Development',
          accent: 'halla',
          isHallaMohana: true,
          row: 2,
        },
        { name: 'PT Pastika Nirmala', accent: 'indigo', row: 2 },
        { name: 'PT Karya Kharisma Mandiri', accent: 'blue', row: 2 },
      ],
      assetsHeading: 'Flagship Connected Assets',
      assets: [
        {
          badge: 'Business Hospitality',
          title: 'FOX HARRIS Hotel Pekanbaru',
          address: 'Jl. Riau No. 147, Pekanbaru, Riau',
          summary:
            '225-room modern business hotel featuring rooftop sky pool, MICE meeting facilities, dining venues, and direct indoor access to PekanbaruXchange.',
          image: NEW_ASSETS.hotelDeluxe,
          alt: 'Deluxe guest room interior at FOX HARRIS Hotel Pekanbaru',
          href: '/properties#fox-hotel',
          ctaLabel: 'View Hotel',
        },
        {
          badge: 'Commercial Retail',
          title: 'PekanbaruXchange',
          address: 'Jl. Riau No. 147, Pekanbaru, Riau',
          summary:
            'Contemporary urban lifestyle and family shopping center housing national retail brands, Cinema XXI, culinary promenade, and family recreation.',
          image: NEW_ASSETS.mallFacade,
          alt: 'Exterior architectural facade of PekanbaruXchange shopping center',
          href: '/properties#pekanbaruxchange',
          ctaLabel: 'View Mall',
        },
      ],
    },
    codeOfEthics: {
      eyebrow: 'Governance & Integrity',
      heading: 'Code of Business Conduct & Ethics',
      lead: 'Fairness, impartiality, legal compliance, and unwavering integrity form the non-negotiable standard for every business activity at PT Halla Mohana.',
      badge: 'Official Conduct Standard',
      principles: [
        {
          id: 'fairness',
          icon: 'fairness',
          title: 'Fair, Impartial & Lawful Conduct',
          body: "Halla Mohana will conduct its business fairly, impartially, in an ethical and proper manner, in accordance with the company's values and Code of Conduct, and in full compliance with all laws and regulations.",
        },
        {
          id: 'integrity',
          icon: 'integrity',
          title: 'Integrity Across All Relationships',
          body: "In the course of conducting company business, integrity must underlie all company relationships, including those with customers, suppliers, and communities and among employees. Employees must not engage in conduct or activity that may raise questions as to the company's honesty, impartiality, or reputation.",
        },
      ],
      stakeholderHeading: 'Stakeholder Relationships Upheld by Integrity',
      stakeholders: [
        {
          id: 'customers',
          icon: 'customers',
          title: 'Customers & Guests',
          description:
            'Delivering honest, transparent, and consistent hospitality and retail experiences across every touchpoint.',
        },
        {
          id: 'suppliers',
          icon: 'suppliers',
          title: 'Suppliers & Partners',
          description:
            'Maintaining impartial procurement and fair commercial relationships free from conflicts of interest.',
        },
        {
          id: 'communities',
          icon: 'communities',
          title: 'Communities',
          description:
            'Operating responsibly in full compliance with applicable laws and contributing positively as a corporate citizen.',
        },
        {
          id: 'employees',
          icon: 'employees',
          title: 'Employees',
          description:
            'Upholding ethical workplace standards, mutual respect, and personal accountability across every role.',
        },
      ],
      ctaEyebrow: 'Corporate Transparency',
      ctaTitle: 'Whistle Blowing System & Corporate Inquiries',
      ctaBody:
        'Review our published Whistle Blowing System announcement or contact our Corporate Secretary team directly regarding governance and compliance.',
      primaryCtaLabel: 'Read WBS Announcement',
      primaryCtaHref: '/news/whistle-blowing-system',
      secondaryCtaLabel: 'Contact Corporate Office',
      secondaryCtaHref: '/contact',
    },
  },

  id: {
    metaTitle: 'Info Korporasi | PT Halla Mohana',
    metaDescription:
      'Profil resmi PT Halla Mohana: sekilas perusahaan, visi dan misi, nilai inti, karakter kepemimpinan, struktur perusahaan dalam TMT Group, serta kode etik bisnis.',
    hero: {
      breadcrumbHome: 'Beranda',
      breadcrumbCurrent: 'Info Korporasi',
      eyebrow: 'PT Halla Mohana · TMT Group',
      title: 'Info Korporasi',
      subtitle:
        'Pengembang properti komersial dan perhotelan yang didukung oleh Tiara Marga Trakindo (TMT Group) serta disupervisi oleh MahaDasha.',
      watermark: 'INFO KORPORASI',
      bgImage: NEW_ASSETS.hotelOverview,
      bgAlt: 'Kawasan arsitektur terpadu FOX HARRIS Hotel Pekanbaru dan PekanbaruXchange',
    },
    tablistLabel: 'Bagian Info Korporasi',
    tabs: [
      { id: 'overviews', label: 'Sekilas Halla Mohana', shortLabel: 'Sekilas' },
      { id: 'vision-mission', label: 'Visi & Misi', shortLabel: 'Visi & Misi' },
      {
        id: 'core-values',
        label: 'Nilai Inti & Kepemimpinan',
        shortLabel: 'Nilai & Karakter',
      },
      { id: 'company-structure', label: 'Struktur Perusahaan', shortLabel: 'Struktur' },
      {
        id: 'code-of-ethics',
        label: 'Kode Etik & Perilaku Bisnis',
        shortLabel: 'Kode Etik',
      },
    ],
    overviews: {
      eyebrow: 'Sekilas Halla Mohana',
      leadHeading:
        'PT Halla Mohana menyediakan layanan perhotelan yang menghadirkan pengalaman menginap dan kunjungan yang menyenangkan, dengan fasilitas lengkap, efisien, serta mudah diakses bagi kebutuhan bisnis maupun gaya hidup.',
      tallImage: NEW_ASSETS.hotelLobby,
      tallAlt: 'Lobi kedatangan marmer modern di FOX HARRIS Hotel Pekanbaru',
      galleryCaption:
        'Mengembangkan hotel dan pusat perbelanjaan terpadu yang dirancang untuk memenuhi kebutuhan pelaku bisnis, gaya hidup urban, dan keluarga di Indonesia.',
      miniGallery: [
        {
          src: NEW_ASSETS.mallAtrium,
          alt: 'Atrium terang bertingkat di dalam pusat perbelanjaan PekanbaruXchange',
          label: 'Atrium PekanbaruXchange',
        },
        {
          src: NEW_ASSETS.hotelPool,
          alt: 'Kolam renang rooftop dengan panorama kota Pekanbaru di FOX HARRIS Hotel',
          label: 'Kolam Rooftop FOX HARRIS',
        },
      ],
      stats: [
        { value: 2013, suffix: '', label: 'Tahun Berdiri' },
        { value: 225, suffix: '', label: 'Kamar Hotel' },
        { value: 2, suffix: '', label: 'Aset Terhubung' },
      ],
      heritageLabel: 'Dukungan Grup',
      heritageTitle: 'Anggota MahaDasha · TMT Group',
      heritageNote:
        'Berkantor pusat di Gedung TMT 1, Lantai 1, Jl. Cilandak KKO No. 1, Jakarta 12560, dengan operasi kawasan terpadu utama di Jalan Riau No. 147, Pekanbaru.',
      chapters: [
        {
          kicker: 'Ekosistem Grup',
          heading: 'Bagian dari MahaDasha & TMT Group',
          paragraphs: [
            'Halla Mohana merupakan anggota MahaDasha (PT Mahadana Dasha Utama), anak perusahaan TMT Group yang berfokus mengelola portofolio bisnis terdiversifikasi milik TMT Group. Didukung organisasi yang terdiri atas para profesional berpengalaman, MahaDasha berupaya mengoptimalkan kinerja anak perusahaannya sekaligus menyeimbangkan portofolio bisnis TMT Group.',
            'MahaDasha menyediakan layanan bernilai tambah yang mendukung dan memperkuat pertumbuhan menguntungkan serta berkelanjutan bagi setiap anak perusahaan, meningkatkan nilai bagi pemegang saham, dan membuka peluang ekspansi baru.',
            'MahaDasha menaungi berbagai lini usaha mulai dari solusi transportasi terpadu untuk industri terpilih (keagenan truk berat), pembiayaan sewa guna usaha alat berat, solusi ban terpadu, solusi teknologi informasi terintegrasi, hingga properti. Seiring pertumbuhan bisnis, MahaDasha terus memperluas kontribusinya bagi TMT Group melalui sektor ritel konsumen dan industri perhotelan.',
          ],
        },
        {
          kicker: 'Fokus Pengembangan',
          heading: 'Fokus Pebisnis & Nilai Keluarga',
          paragraphs: [
            'Tujuan utama PT Halla Mohana adalah mengembangkan fasilitas yang menjawab kebutuhan pelaku perjalanan bisnis sekaligus tuntutan gaya hidup perkotaan. Proyek kami mencakup pembangunan hotel dan pusat perbelanjaan di Indonesia dengan tujuan menghadirkan tempat ideal untuk menginap, berbelanja, dan bersantap, seraya menjunjung tinggi kebutuhan pebisnis serta nilai kekeluargaan bagi seluruh pengunjung.',
            'Dengan visi tersebut, kami berkomitmen memberikan yang terbaik bagi pertumbuhan dan pengembangan infrastruktur Indonesia, khususnya dalam menghadirkan perpaduan inovasi produk dan layanan di industri perhotelan.',
          ],
        },
        {
          kicker: 'Komitmen Ke Depan',
          heading: 'Fondasi Kuat & Konsep Segar',
          paragraphs: [
            'Sebagai pengembang yang menjadi bagian dari salah satu grup perusahaan terbesar di Indonesia, kami melangkah mantap membangun fondasi yang kokoh dengan dukungan struktur grup yang kuat. Ide inovatif yang relevan dengan perkembangan zaman dan konsep segar menjadi penekanan utama di setiap properti yang kami bangun.',
            'Kami mengundang seluruh pemangku kepentingan untuk melangkah bersama kami dalam perjalanan istimewa menuju hasil yang sukses dan berkelanjutan.',
          ],
        },
      ],
      ctaLabel: 'Lihat Properti Utama',
      ctaHref: '/properties?lang=id',
    },
    visionMission: {
      visionEyebrow: 'Arah Korporasi',
      visionLabel: 'Visi',
      visionSegments: [
        { text: 'Menghadirkan ' },
        { text: 'produk', accent: true },
        { text: ' dan ' },
        { text: 'layanan inovatif', accent: true },
        { text: ' dalam ' },
        { text: 'bisnis perhotelan', accent: true },
        { text: ' untuk menciptakan ' },
        { text: 'imbal hasil positif', accent: true },
        { text: ' bagi para pemegang saham.' },
      ],
      missionEyebrow: 'Mandat Strategis',
      missionHeading: 'Misi',
      missions: [
        {
          id: 'jobs',
          icon: 'jobs',
          tag: 'Talenta & Kesempatan',
          segments: [
            { text: 'Secara berkesinambungan menciptakan kesempatan kerja yang ' },
            { text: 'bermakna', accent: true },
            { text: ' dan ' },
            { text: 'menantang', accent: true },
            { text: ' bagi sebanyak mungkin masyarakat Indonesia.' },
          ],
        },
        {
          id: 'growth',
          icon: 'growth',
          tag: 'Nilai Pemegang Saham',
          segments: [
            { text: 'Memastikan ' },
            { text: 'pertumbuhan berkelanjutan', accent: true },
            { text: ' dan ' },
            { text: 'menguntungkan', accent: true },
            { text: ' yang memaksimalkan nilai pemegang saham.' },
          ],
        },
        {
          id: 'solutions',
          icon: 'solutions',
          tag: 'Kepuasan Pelanggan',
          segments: [
            { text: 'Menyediakan ' },
            { text: 'solusi bernilai tambah', accent: true },
            { text: ' untuk mengoptimalkan kepuasan pelanggan.' },
          ],
        },
        {
          id: 'community',
          icon: 'community',
          tag: 'Kontribusi Sosial',
          segments: [
            { text: 'Berperan aktif ' },
            { text: 'berkontribusi di tengah masyarakat', accent: true },
            { text: ' sebagai warga korporasi yang baik.' },
          ],
        },
      ],
    },
    coreValues: {
      valuesEyebrow: 'Budaya Perusahaan',
      valuesHeading: 'Nilai Inti Kami',
      valuesLead:
        'Enam nilai dasar resmi yang menjadi pedoman pengambilan keputusan, kualitas layanan, dan kemitraan jangka panjang di PT Halla Mohana.',
      valuesInteractiveHint: 'Arahkan kursor atau pilih nilai untuk melihat prinsipnya',
      values: [
        {
          id: 'integrity',
          icon: 'integrity',
          title: 'Integritas',
          description:
            'Menegakkan standar etika dan moral tertinggi dengan menunjukkan kejujuran dan keadilan dalam setiap aktivitas.',
        },
        {
          id: 'development',
          icon: 'development',
          title: 'Pengembangan Berkelanjutan',
          description:
            'Berkomitmen mengembangkan perusahaan serta seluruh karyawan secara berkesinambungan.',
        },
        {
          id: 'excellence',
          icon: 'excellence',
          title: 'Keunggulan',
          description: 'Terus berupaya mencapai standar hasil kerja tertinggi di setiap lini.',
        },
        {
          id: 'proactive',
          icon: 'proactive',
          title: 'Proaktif',
          description:
            'Terus mencari dan mengadopsi teknik serta pendekatan baru guna meningkatkan kualitas bisnis.',
        },
        {
          id: 'accountability',
          icon: 'accountability',
          title: 'Akuntabilitas',
          description:
            'Bertanggung jawab kepada seluruh pemangku kepentingan atas setiap keputusan dan tindakan yang diambil.',
        },
        {
          id: 'teamwork',
          icon: 'teamwork',
          title: 'Kerja Sama Tim',
          description:
            'Mendorong dan mendukung lingkungan kerja multikultural berbasis kepercayaan serta saling menghormati melalui komunikasi yang tepat.',
        },
      ],
      traitsEyebrow: 'Standar Insan Perusahaan',
      traitsHeading: 'Karakter Kepemimpinan',
      traitsLead:
        'Lima karakter kepemimpinan yang dijunjung oleh jajaran pimpinan dan profesional dalam mengelola aset perhotelan dan properti komersial.',
      traits: [
        {
          id: 'competent',
          title: 'Kompeten',
          description: 'Menunjukkan kompetensi kepemimpinan dalam mengambil keputusan yang tepat.',
        },
        {
          id: 'visionary',
          title: 'Visioner',
          description:
            'Menetapkan tujuan menyeluruh dengan visi yang dikomunikasikan jelas agar dimiliki bersama seluruh organisasi, memetakan jalan menuju keberhasilan, dan menentukan prioritas berlandaskan nilai inti perusahaan.',
        },
        {
          id: 'inspiring',
          title: 'Menginspirasi',
          description:
            'Menunjukkan keyakinan di setiap interaksi, mengambil peran, menjaga ketangguhan, serta berkomunikasi, menginspirasi, dan memberdayakan tim menuju pencapaian lebih tinggi.',
        },
        {
          id: 'self-actualizing',
          title: 'Aktualisasi Diri',
          description: 'Terus mengembangkan potensi diri dan berani menerima tantangan baru.',
        },
        {
          id: 'honest-humble',
          title: 'Jujur & Rendah Hati',
          description:
            'Tulus, bersahaja, dapat diandalkan, dan lugas dalam menjaga kepercayaan.',
        },
      ],
    },
    companyStructure: {
      eyebrow: 'Arsitektur Grup',
      heading: 'Struktur Perusahaan',
      lead: 'Bagan resmi yang memetakan posisi PT Halla Mohana dalam ekosistem usaha Tiara Marga Trakindo (TMT Group) bersama entitas grup lainnya.',
      parentName: 'PT Tiara Marga Trakindo',
      parentSubtitle: 'TMT Group · Perusahaan Induk Utama',
      supervisingNoteTitle: 'Supervisi Portofolio oleh MahaDasha',
      supervisingNoteBody:
        'PT Halla Mohana merupakan bagian dari MahaDasha (PT Mahadana Dasha Utama), anak perusahaan TMT Group yang berfokus mengelola dan memperkuat pertumbuhan bisnis anak usaha di sektor industri, teknologi, ritel, dan perhotelan.',
      subsidiaries: [
        { name: 'PT Trakindo Utama', accent: 'amber', row: 1 },
        {
          name: 'PT Mahadana Dasha Utama',
          role: 'MahaDasha · Supervisi Portofolio',
          accent: 'plum',
          isMahaDasha: true,
          row: 1,
        },
        { name: 'PT ABM Investama Tbk.', accent: 'sky', row: 1 },
        { name: 'PT Chandra Sakti Utama Leasing', accent: 'green', row: 1 },
        { name: 'PT Radana Bhaskara Finance Tbk.', accent: 'teal', row: 1 },
        {
          name: 'PT Halla Mohana',
          role: 'Pengembangan Properti & Perhotelan',
          accent: 'halla',
          isHallaMohana: true,
          row: 2,
        },
        { name: 'PT Pastika Nirmala', accent: 'indigo', row: 2 },
        { name: 'PT Karya Kharisma Mandiri', accent: 'blue', row: 2 },
      ],
      assetsHeading: 'Aset Terpadu Utama',
      assets: [
        {
          badge: 'Perhotelan Bisnis',
          title: 'FOX HARRIS Hotel Pekanbaru',
          address: 'Jl. Riau No. 147, Pekanbaru, Riau',
          summary:
            'Hotel bisnis modern berkapasitas 225 kamar dengan kolam renang rooftop, fasilitas ruang pertemuan MICE, restoran, serta akses langsung ke PekanbaruXchange.',
          image: NEW_ASSETS.hotelDeluxe,
          alt: 'Interior kamar Deluxe di FOX HARRIS Hotel Pekanbaru',
          href: '/properties?lang=id#fox-hotel',
          ctaLabel: 'Detail Hotel',
        },
        {
          badge: 'Ritel Komersial',
          title: 'PekanbaruXchange',
          address: 'Jl. Riau No. 147, Pekanbaru, Riau',
          summary:
            'Pusat gaya hidup urban dan belanja keluarga yang menghadirkan tenant ritel nasional, Cinema XXI, promenade kuliner, serta zona rekreasi keluarga.',
          image: NEW_ASSETS.mallFacade,
          alt: 'Tampak fasad arsitektur pusat perbelanjaan PekanbaruXchange',
          href: '/properties?lang=id#pekanbaruxchange',
          ctaLabel: 'Detail Mal',
        },
      ],
    },
    codeOfEthics: {
      eyebrow: 'Tata Kelola & Integritas',
      heading: 'Kode Etik & Perilaku Bisnis',
      lead: 'Keadilan, ketidakberpihakan, kepatuhan hukum, dan integritas tanpa kompromi merupakan standar baku dalam setiap aktivitas bisnis PT Halla Mohana.',
      badge: 'Standar Perilaku Resmi',
      principles: [
        {
          id: 'fairness',
          icon: 'fairness',
          title: 'Bisnis yang Adil, Imparsial & Patuh Hukum',
          body: 'Halla Mohana menjalankan bisnisnya secara adil, tidak memihak, etis, dan patut, sesuai dengan nilai-nilai perusahaan serta Kode Etik, dan mematuhi sepenuhnya seluruh hukum serta peraturan perundang-undangan yang berlaku.',
        },
        {
          id: 'integrity',
          icon: 'integrity',
          title: 'Integritas dalam Seluruh Hubungan Kerja',
          body: 'Dalam menjalankan kegiatan usaha, integritas wajib mendasari seluruh hubungan perusahaan, termasuk hubungan dengan pelanggan, pemasok, masyarakat, serta antar karyawan. Karyawan tidak diperkenankan terlibat dalam tindakan atau aktivitas yang dapat menimbulkan keraguan atas kejujuran, ketidakberpihakan, maupun reputasi perusahaan.',
        },
      ],
      stakeholderHeading: 'Cakupan Hubungan Berlandaskan Integritas',
      stakeholders: [
        {
          id: 'customers',
          icon: 'customers',
          title: 'Pelanggan & Tamu',
          description:
            'Menghadirkan layanan perhotelan dan pusat perbelanjaan yang jujur, transparan, dan konsisten di setiap interaksi.',
        },
        {
          id: 'suppliers',
          icon: 'suppliers',
          title: 'Pemasok & Mitra',
          description:
            'Menjaga proses pengadaan yang imparsial serta hubungan komersial yang adil dan bebas konflik kepentingan.',
        },
        {
          id: 'communities',
          icon: 'communities',
          title: 'Masyarakat',
          description:
            'Beroperasi secara bertanggung jawab sesuai regulasi yang berlaku dan memberi kontribusi positif sebagai warga korporasi.',
        },
        {
          id: 'employees',
          icon: 'employees',
          title: 'Karyawan',
          description:
            'Menegakkan etika kerja, saling menghormati, dan tanggung jawab pribadi di seluruh jenjang organisasi.',
        },
      ],
      ctaEyebrow: 'Transparansi Korporasi',
      ctaTitle: 'Whistle Blowing System & Pertanyaan Tata Kelola',
      ctaBody:
        'Pelajari publikasi Whistle Blowing System kami atau hubungi tim Corporate Secretary secara langsung untuk pertanyaan terkait tata kelola dan kepatuhan.',
      primaryCtaLabel: 'Baca Informasi WBS',
      primaryCtaHref: '/news/whistle-blowing-system?lang=id',
      secondaryCtaLabel: 'Hubungi Kantor Pusat',
      secondaryCtaHref: '/contact?lang=id',
    },
  },
}

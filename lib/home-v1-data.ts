import type { HomeLanguage } from '@/lib/home-copy'

export const NEW_ASSETS = {
  logoColor: '/images/logo/logo.png',
  logoDarkBg: '/images/logo/logo-dark-bg.png',
  pxLogo: '/images/mall/px-logo.png',
  teamLobby: '/images/home-hero/fox-team-1774.webp',
  hotelPool: '/images/New-Asset/Hotel/Pool.png',
  hotelPoolLounge: '/images/New-Asset/Hotel/Pool%20Lounge.jpg',
  hotelLobby: '/images/New-Asset/Hotel/Lobby.png',
  hotelDeluxe: '/images/New-Asset/Hotel/Deluxe.png',
  hotelDeluxeTwin: '/images/New-Asset/Hotel/Deluxe%20-%20Twin.png',
  hotelRestaurant1: '/images/New-Asset/Hotel/Restaurant%201.png',
  hotelRestaurant2: '/images/New-Asset/Hotel/Restaurant%202.png',
  hotelRestaurant3: '/images/New-Asset/Hotel/Restaurant%203.png',
  hotelBar: '/images/New-Asset/Hotel/bar.png',
  hotelMeeting: '/images/hotel/meeting-boardroom.jpg',
  hotelOverview: '/images/hotel/overview-facade-landscape.jpg',
  mallFacade: '/images/New-Asset/Mall%20Photo/PX%20MALL.png',
  mallAtrium: '/images/New-Asset/Mall%20Photo/ATRIUM.png',
  mallReception: '/images/New-Asset/Mall%20Photo/Customer%20Service.png',
  mallXxi: '/images/New-Asset/Mall%20Photo/XXI%201.png',
  mallJco: '/images/New-Asset/Mall%20Photo/J.co.png',
  mallFruitCity: '/images/New-Asset/Mall%20Photo/FRUIT%20CITY.png',
  mallWingstop: '/images/New-Asset/Mall%20Photo/Wingstop.png',
  mallKaha: '/images/New-Asset/Mall%20Photo/Kaha%20Billiard.png',
  newsWbs: '/images/news/news-wbs-governance.jpg',
  newsPxLaunch: '/images/news/news-px-alfresco-launch.jpg',
  newsFoxCulinary: '/images/news/news-fox-culinary-award.jpg',
} as const

export interface StatItem {
  value: number
  suffix: string
  text: string
}

export interface ExperienceSlide {
  tag: string
  title: string
  text: string
  href: string
  ctaLabel: string
  image: string
  alt: string
}

export interface LookbookFrame {
  src: string
  alt: string
  caption: string
  label: string
}

export interface FlagshipProject {
  badge: string
  title: string
  subtitle: string
  tags: string[]
  ctaLabel: string
  href: string
  bgImage: string
  bgAlt: string
  figureImage: string
  figureAlt: string
  logoSrc?: string
}

export interface ApproachStep {
  step: string
  title: string
  text: string
  image: string
  alt: string
}

export interface GovernancePillar {
  code: string
  title: string
  description: string
}

export interface FaqItem {
  question: string
  answer: string
}

export interface NewsPreviewItem {
  date: string
  category: string
  title: string
  href: string
  image: string
  alt: string
}

export interface FooterNavGroup {
  title: string
  href?: string
  links?: { label: string; href: string }[]
}

export interface FooterColumn {
  groups: FooterNavGroup[]
}

export interface HomeV1Content {
  metaTitle: string
  metaDescription: string
  hero: {
    title: string
    subtitle: string
    ctaLabel: string
    ctaHref: string
    secondaryCtaLabel: string
    secondaryCtaHref: string
    bgAlt: string
    wordmark: string
  }
  about: {
    eyebrow: string
    title: string
    leftAlt: string
    rightAlt: string
    heritageBadgeTitle: string
    heritageTags: string[]
    heritageText: string
    ctaLabel: string
    ctaHref: string
    stats: StatItem[]
    ecosystemHeading: string
    ecosystemBrands: string[]
  }
  experiences: {
    eyebrow: string
    title: string
    subtitle: string
    carouselLabel: string
    prevLabel: string
    nextLabel: string
    dotsLabel: string
    ctaLabel: string
    ctaHref: string
    slides: ExperienceSlide[]
  }
  projects: {
    lookbookLeftWord: string
    lookbookRightWord: string
    lookbookOpenLabel: string
    lookbookTitle: string
    lookbookClose: string
    lookbookPrev: string
    lookbookNext: string
    lookbookPause: string
    lookbookResume: string
    lookbookCoverAlt: string
    lookbookFrames: LookbookFrame[]
    eyebrow: string
    title: string
    items: FlagshipProject[]
  }
  approach: {
    eyebrow: string
    title: string
    tablistLabel: string
    steps: ApproachStep[]
  }
  governanceCareer: {
    careerEyebrow: string
    careerTitle: string
    careerBody: string
    careerCtaLabel: string
    careerCtaHref: string
    careerImageAlt: string
    gcgEyebrow: string
    gcgTitle: string
    gcgPillars: GovernancePillar[]
    wbsEyebrow: string
    wbsTitle: string
    wbsBody: string
    wbsPrimaryCta: string
    wbsPrimaryHref: string
    wbsSecondaryCta: string
    wbsSecondaryHref: string
  }
  faq: {
    eyebrow: string
    title: string
    visitAlt: string
    visitCta: string
    visitHref?: string
    visitText: string
    items: FaqItem[]
  }
  news: {
    eyebrow: string
    title: string
    ctaLabel: string
    ctaHref?: string
    readLabel: string
    items: NewsPreviewItem[]
  }
  inquiry: {
    eyebrow: string
    title: string
    subtitle: string
    emailLabel: string
    phoneJakartaLabel: string
    phonePekanbaruLabel: string
    tablistLabel: string
    tabs: { id: 'corporate' | 'leasing' | 'events'; label: string }[]
    successMessage: string
    resetLabel: string
    fields: {
      firstName: string
      lastName: string
      email: string
      phone: string
      company: string
      spaceType: string
      spaceTypes: string[]
      areaRange: string
      areaRanges: string[]
      eventType: string
      eventTypes: string[]
      eventDate: string
      message: string
      submit: string
      placeholders: {
        firstName: string
        lastName: string
        email: string
        phone: string
        company: string
        eventDate: string
        corporateMessage: string
        leasingMessage: string
        eventsMessage: string
      }
    }
  }
  footer: {
    homeHref: string
    memberPrefix: string
    memberGroup: string
    companyName: string
    offices: {
      heading: string
      lines: string[]
    }[]
    phoneLabel: string
    phoneDisplay: string
    phoneHref: string
    emailLabel: string
    emailDisplay: string
    emailHref: string
    columns: FooterColumn[]
    copyright: string
  }
}

export const homeV1Data: Record<HomeLanguage, HomeV1Content> = {
  en: {
    metaTitle: 'PT Halla Mohana | Commercial Property & Hospitality Development',
    metaDescription:
      'PT Halla Mohana, a subsidiary of PT Tiara Marga Trakindo (TMT Group) supervised by MahaDasha, develops modern commercial and hospitality assets including FOX HARRIS Hotel Pekanbaru and PekanbaruXchange.',
    hero: {
      title: 'Developing Modern Commercial & Hospitality Landmarks',
      subtitle:
        'Uniting contemporary business hospitality, urban lifestyle retail, and family-friendly spaces at one connected address in Pekanbaru.',
      ctaLabel: 'Explore Company Profile',
      ctaHref: '/about',
      secondaryCtaLabel: 'View Properties',
      secondaryCtaHref: '/properties',
      bgAlt: 'Integrated architectural facade of PekanbaruXchange lifestyle mall and FOX HARRIS Hotel Pekanbaru on Jalan Riau',
      wordmark: 'Halla Mohana',
    },
    about: {
      eyebrow: 'About PT Halla Mohana',
      title:
        'A TMT Group Hospitality & Commercial Developer Supervised By MahaDasha, Shaping Integrated Urban Destinations Since 2013.',
      leftAlt: 'Warm geometric timber reception desk inside PekanbaruXchange atrium',
      rightAlt: 'Contemporary marble reception lobby of FOX HARRIS Hotel Pekanbaru',
      heritageBadgeTitle: 'Member of Tiara Marga Trakindo (TMT) Group',
      heritageTags: ['Supervised by MahaDasha', 'PT Tiara Marga Trakindo', 'Est. 2013'],
      heritageText:
        'Trusted under PT Tiara Marga Trakindo and supervised by PT Mahadana Dasha Utama (MahaDasha), PT Halla Mohana develops shopping centers and modern hotels engineered for business travelers and urban communities.',
      ctaLabel: 'Company Overview',
      ctaHref: '/about',
      stats: [
        {
          value: 2013,
          suffix: '',
          text: 'Year PT Halla Mohana was established under TMT Group to develop commercial retail and hospitality assets.',
        },
        {
          value: 225,
          suffix: '',
          text: 'Contemporary guest rooms and suites at FOX HARRIS Hotel Pekanbaru designed for corporate and leisure stays.',
        },
        {
          value: 30,
          suffix: ' min',
          text: 'Direct drive from Sultan Syarif Kasim II International Airport to our integrated Jalan Riau complex.',
        },
      ],
      ecosystemHeading: 'Corporate Heritage & Destination Ecosystem',
      ecosystemBrands: [
        'Tiara Marga Trakindo (TMT)',
        'MahaDasha Group',
        'FOX HARRIS Hotel Pekanbaru',
        'PekanbaruXchange',
        'Cinema XXI',
        'J.CO Donuts & Coffee',
        'Wingstop',
        'MR.D.I.Y.',
        'Fruit City',
      ],
    },
    experiences: {
      eyebrow: 'Core Business & Facilities',
      title: 'Integrated Spaces Built For Business, Retail & Family Life',
      subtitle:
        'Every floor across FOX HARRIS Hotel Pekanbaru and PekanbaruXchange is planned to balance corporate productivity with vibrant everyday living.',
      carouselLabel: 'Halla Mohana core facilities',
      prevLabel: 'Previous facility',
      nextLabel: 'Next facility',
      dotsLabel: 'Facility navigation',
      ctaLabel: 'Explore All Properties',
      ctaHref: '/properties',
      slides: [
        {
          tag: 'Corporate & MICE',
          title: 'Meetings, Boardrooms & Grand Ballroom',
          text: 'Flexible corporate conference rooms, executive roundtable spaces, and grand ballroom facilities engineered for summits, seminars, and gala events.',
          href: '/properties#fox-hotel',
          ctaLabel: 'Explore MICE',
          image: NEW_ASSETS.hotelMeeting,
          alt: 'FOX HARRIS Hotel Pekanbaru corporate meeting room prepared for business conferences',
        },
        {
          tag: 'Commercial Retail',
          title: 'PekanbaruXchange Lifestyle Center',
          text: 'Modern multi-level shopping, specialty coffee promenades, and national retail anchors directly integrated with FOX HARRIS Hotel.',
          href: '/properties#pekanbaruxchange',
          ctaLabel: 'See Mall Details',
          image: NEW_ASSETS.mallFacade,
          alt: 'Exterior architectural facade of PekanbaruXchange shopping center on Jalan Riau',
        },
        {
          tag: 'Hospitality',
          title: 'Rooftop Infinity Pool & Skyline Lounge',
          text: 'Signature rooftop infinity pool overlooking Pekanbaru city lights, offering business travelers and families a calm twilight retreat.',
          href: '/properties#fox-hotel',
          ctaLabel: 'See Hotel Details',
          image: NEW_ASSETS.hotelPool,
          alt: 'FOX HARRIS Hotel Pekanbaru rooftop infinity pool at twilight overlooking the city skyline',
        },
        {
          tag: 'Business Stay',
          title: '225 Contemporary Guest Rooms & Suites',
          text: 'Warm wood finishes, dedicated work desks, and high-speed connectivity tailored to regional executives and extended corporate visits.',
          href: '/properties#fox-hotel',
          ctaLabel: 'View Accommodation',
          image: NEW_ASSETS.hotelDeluxe,
          alt: 'Contemporary Deluxe room interior at FOX HARRIS Hotel Pekanbaru',
        },
        {
          tag: 'Dining & Family',
          title: 'Botanical Terrace, Cinema XXI & Family Hub',
          text: 'All-day culinary dining, architectural lounge bar, Cinema XXI screens, and dedicated family play spaces welcoming Pekanbaru residents.',
          href: '/gallery',
          ctaLabel: 'View Gallery',
          image: NEW_ASSETS.hotelRestaurant3,
          alt: 'Open-air botanical dining terrace with bright green geometric wall at FOX HARRIS Hotel',
        },
      ],
    },
    projects: {
      lookbookLeftWord: 'Explore',
      lookbookRightWord: 'Landmark',
      lookbookOpenLabel: 'Open architectural photo gallery',
      lookbookTitle: 'PT Halla Mohana Architectural Lookbook',
      lookbookClose: 'Close',
      lookbookPrev: 'Previous',
      lookbookNext: 'Next',
      lookbookPause: 'Pause',
      lookbookResume: 'Play',
      lookbookCoverAlt: 'Aerial architectural view of FOX HARRIS Hotel Pekanbaru and PekanbaruXchange integrated complex',
      lookbookFrames: [
        {
          src: NEW_ASSETS.hotelOverview,
          alt: 'Aerial architectural overview of FOX HARRIS Hotel tower and PekanbaruXchange complex on Jalan Riau',
          caption: 'Integrated Mixed-Use Complex, Jalan Riau No. 147',
          label: '01 / 06',
        },
        {
          src: NEW_ASSETS.hotelPool,
          alt: 'FOX HARRIS Hotel Pekanbaru rooftop infinity sky pool overlooking the city at dusk',
          caption: 'Rooftop Infinity Pool, FOX HARRIS Hotel',
          label: '02 / 06',
        },
        {
          src: NEW_ASSETS.hotelLobby,
          alt: 'Marble reception lobby at FOX HARRIS Hotel Pekanbaru',
          caption: 'Main Arrival Lobby, FOX HARRIS Hotel',
          label: '03 / 06',
        },
        {
          src: NEW_ASSETS.hotelRestaurant2,
          alt: 'Contemporary all-day dining hall and hospitality buffet at FOX HARRIS Hotel Pekanbaru',
          caption: 'All-Day Dining & Hospitality Hall, FOX HARRIS Hotel',
          label: '04 / 06',
        },
        {
          src: NEW_ASSETS.mallAtrium,
          alt: 'Spacious bright atrium concourse inside PekanbaruXchange',
          caption: 'Main Atrium Concourse, PekanbaruXchange',
          label: '05 / 06',
        },
        {
          src: NEW_ASSETS.mallJco,
          alt: 'Alfresco coffee promenade and terrace seating at PekanbaruXchange',
          caption: 'Lifestyle F&B Promenade, PekanbaruXchange',
          label: '06 / 06',
        },
      ],
      eyebrow: 'Flagship Portfolio',
      title: 'Two Connected Destinations, One Strategic Address',
      items: [
        {
          badge: 'Hospitality Development',
          title: 'FOX HARRIS Hotel Pekanbaru',
          subtitle: 'Midscale modern business hotel seamlessly connected to PekanbaruXchange on Jalan Riau.',
          tags: ['225 Rooms', 'Rooftop Sky Pool', 'MICE & Ballroom', '30 Min To Airport', 'Direct Mall Access'],
          ctaLabel: 'View Hotel Profile',
          href: '/properties#fox-hotel',
          bgImage: NEW_ASSETS.hotelPool,
          bgAlt: 'Rooftop sky pool overlooking Pekanbaru city skyline at FOX HARRIS Hotel',
          figureImage: NEW_ASSETS.hotelDeluxe,
          figureAlt: 'Modern Deluxe guest room interior at FOX HARRIS Hotel Pekanbaru',
        },
        {
          badge: 'Commercial & Retail',
          title: 'PekanbaruXchange',
          subtitle: 'Contemporary urban lifestyle and family shopping center anchored by national retail and cinema brands.',
          tags: ['Lifestyle Center', 'Cinema XXI', 'F&B Promenade', 'Family Recreation', 'Connected To Hotel'],
          ctaLabel: 'View Mall Profile',
          href: '/properties#pekanbaruxchange',
          bgImage: NEW_ASSETS.mallFacade,
          bgAlt: 'Architectural exterior of PekanbaruXchange shopping center on Jalan Riau',
          figureImage: NEW_ASSETS.mallAtrium,
          figureAlt: 'Bright atrium corridor and customer service concourse at PekanbaruXchange',
          logoSrc: NEW_ASSETS.pxLogo,
        },
        {
          badge: 'Corporate & Events',
          title: 'MICE, Ballroom & Culinary Hub',
          subtitle: 'Purpose-built convention venues, boardrooms, botanical terrace dining, and lounge bar under one roof.',
          tags: ['Grand Ballroom', 'Executive Boardrooms', 'All-Day Dining', 'Botanical Terrace'],
          ctaLabel: 'Explore Gallery',
          href: '/gallery',
          bgImage: NEW_ASSETS.hotelRestaurant2,
          bgAlt: 'Contemporary all-day dining hall and corporate hospitality venue at FOX HARRIS Hotel Pekanbaru',
          figureImage: NEW_ASSETS.hotelBar,
          figureAlt: 'Illuminated modern architectural bar lounge inside FOX HARRIS Hotel',
        },
      ],
    },
    approach: {
      eyebrow: 'Development Approach',
      title: 'Three Disciplines Behind Every Asset We Build',
      tablistLabel: 'Development approach steps',
      steps: [
        {
          step: '01',
          title: 'Strategic Mixed-Use Urban Integration',
          text: 'Selecting prime growth corridors such as Jalan Riau in Pekanbaru to unify hotel hospitality and lifestyle retail into one accessible urban address.',
          image: NEW_ASSETS.mallFacade,
          alt: 'Integrated FOX HARRIS Hotel tower rising above PekanbaruXchange shopping center',
        },
        {
          step: '02',
          title: 'Modern Architecture & Operational Precision',
          text: 'Daylight-filled atriums, contemporary guest rooms, and modular MICE facilities designed for smooth daily operations and long-term asset value.',
          image: NEW_ASSETS.hotelRestaurant1,
          alt: 'Contemporary dining hall featuring geometric green wall panels and warm wood floors',
        },
        {
          step: '03',
          title: 'Community Warmth & Institutional Governance',
          text: 'Guided by Tiara Marga Trakindo (TMT) and MahaDasha governance principles, delivering welcoming environments for business executives and Pekanbaru families.',
          image: NEW_ASSETS.mallXxi,
          alt: 'Cinema XXI entrance and bright family concourse inside PekanbaruXchange',
        },
      ],
    },
    governanceCareer: {
      careerEyebrow: 'People & Career',
      careerTitle: 'Grow Your Career In Hospitality & Property Development',
      careerBody:
        'Our destinations thrive through dedicated hospitality, leasing, engineering, and corporate teams across Jakarta and Pekanbaru. Join an organization backed by TMT Group and MahaDasha\'s professional culture.',
      careerCtaLabel: 'Explore Careers',
      careerCtaHref: '/career',
      careerImageAlt: 'Three PT Halla Mohana professionals collaborating with a tablet in the FOX HARRIS Hotel Pekanbaru lobby',
      gcgEyebrow: 'Good Corporate Governance',
      gcgTitle: 'Built On Integrity, Accountability & Long-Term Stewardship',
      gcgPillars: [
        {
          code: '01',
          title: 'Transparency & Ethics',
          description: 'Open corporate disclosures and a clear Code of Business Conduct guiding every partnership and tenant engagement.',
        },
        {
          code: '02',
          title: 'Accountable Asset Operations',
          description: 'Disciplined operational oversight across hotel hospitality and commercial retail performance in Pekanbaru.',
        },
        {
          code: '03',
          title: 'Stakeholder Responsibility',
          description: 'Creating safe, accessible spaces that deliver lasting economic and social value for guests, tenants, and local communities.',
        },
        {
          code: '04',
          title: 'Independent & Fair Governance',
          description: 'Aligned with PT Tiara Marga Trakindo (TMT) and MahaDasha supervisory standards for sustainable corporate growth.',
        },
      ],
      wbsEyebrow: 'Integrity Channel',
      wbsTitle: 'Whistle Blowing System',
      wbsBody:
        'PT Halla Mohana is committed to running its business professionally and ethically in accordance with TMT Group and MahaDasha corporate culture. Report suspected ethical violations safely and confidentially.',
      wbsPrimaryCta: 'Read WBS Policy',
      wbsPrimaryHref: '/news/whistle-blowing-system',
      wbsSecondaryCta: 'Code of Ethics',
      wbsSecondaryHref: '/about#code-of-ethics',
    },
    faq: {
      eyebrow: 'Corporate FAQ',
      title: 'Frequently Asked Questions',
      visitAlt: 'Modern marble arrival lobby at FOX HARRIS Hotel Pekanbaru',
      visitCta: 'Contact Our Team',
      visitText: 'Jakarta Head Office (Gedung TMT 1) & Pekanbaru Site Office, Monday to Friday',
      items: [
        {
          question: 'How is PT Halla Mohana positioned within TMT Group and MahaDasha?',
          answer:
            'Established in 2013, PT Halla Mohana is a hospitality and commercial property subsidiary of PT Tiara Marga Trakindo (TMT Group) that operates under the supervision of PT Mahadana Dasha Utama (MahaDasha).',
        },
        {
          question: 'Are FOX HARRIS Hotel Pekanbaru and PekanbaruXchange directly connected?',
          answer:
            'Yes. Both flagship assets occupy one integrated mixed-use address on Jalan Riau No. 147, Pekanbaru, giving hotel guests direct indoor access to shopping, dining, and Cinema XXI at PekanbaruXchange.',
        },
        {
          question: 'How far is the complex from Sultan Syarif Kasim II International Airport?',
          answer:
            'The integrated complex on Jalan Riau is approximately 30 minutes by car from Sultan Syarif Kasim II International Airport, making it convenient for regional and national business travelers.',
        },
        {
          question: 'How can brands inquire about retail leasing space at PekanbaruXchange?',
          answer:
            'Retail, culinary, and family entertainment brands can submit inquiries through the Retail Leasing tab below or contact our Pekanbaru commercial leasing office directly.',
        },
        {
          question: 'Does FOX HARRIS Hotel Pekanbaru accommodate corporate MICE and ballroom events?',
          answer:
            'Yes. The hotel offers modular meeting rooms, executive boardrooms, and a grand ballroom supported by 225 modern rooms and dedicated banquet hospitality.',
        },
        {
          question: 'Where are PT Halla Mohana\'s Head Office and Site Office located?',
          answer:
            'Head Office: Gedung TMT 1, 1st Floor, Jl. Cilandak KKO No. 1, Jakarta 12560. Site Office: Jalan Riau No. 147, Pekanbaru, Riau 28292.',
        },
      ],
    },
    news: {
      eyebrow: 'Latest Update',
      title: 'Corporate & Property News',
      ctaLabel: 'See All News',
      ctaHref: '/news',
      readLabel: 'Read Update',
      items: [
        {
          date: '02 Dec 2022',
          category: 'Corporate & GCG',
          title: 'Whistle Blowing System (WBS) Implementation Across PT Halla Mohana',
          href: '/news/whistle-blowing-system',
          image: NEW_ASSETS.newsWbs,
          alt: 'Minimalist corporate executive boardroom with wooden conference table and panoramic windows',
        },
        {
          date: '25 Nov 2022',
          category: 'PekanbaruXchange',
          title: 'Halla Mohana Introduces Pekanbaru Xchange & Sumatra First Wingstop Outlet',
          href: '/news/pekanbaru-xchange-grand-launch',
          image: NEW_ASSETS.newsPxLaunch,
          alt: 'Sunlit open-air alfresco cafe promenade beneath white umbrellas surrounded by greenery and retail storefronts',
        },
        {
          date: '11 Oct 2022',
          category: 'FOX Hotel',
          title: 'FOX Hotel Pekanbaru Secures Second Place at Pekanbaru Hospitality Competition',
          href: '/news/fox-hotel-hospitality-competition',
          image: NEW_ASSETS.newsFoxCulinary,
          alt: 'Professional chef carefully plating fine dining dish with spoon and plating ring in a hotel kitchen',
        },
      ],
    },
    inquiry: {
      eyebrow: 'Connect With Us',
      title: 'Start A Conversation With PT Halla Mohana',
      subtitle:
        'Reach our Jakarta Head Office or Pekanbaru commercial team for corporate partnerships, retail leasing, or MICE event reservations.',
      emailLabel: 'Corporate Email',
      phoneJakartaLabel: 'Jakarta Head Office (Gedung TMT 1)',
      phonePekanbaruLabel: 'Pekanbaru Site Office (Jl. Riau)',
      tablistLabel: 'Inquiry category',
      tabs: [
        { id: 'corporate', label: 'Partnership' },
        { id: 'leasing', label: 'Retail Leasing' },
        { id: 'events', label: 'MICE & Hotel' },
      ],
      successMessage:
        'Thank you for reaching out. Our PT Halla Mohana team has received your inquiry and will respond within one business day.',
      resetLabel: 'Send another inquiry',
      fields: {
        firstName: 'First Name',
        lastName: 'Last Name',
        email: 'Business Email',
        phone: 'Phone Number',
        company: 'Company / Brand Name',
        spaceType: 'Retail Category',
        spaceTypes: ['Food & Beverage', 'Fashion & Lifestyle', 'Family Entertainment', 'Specialty Retail / Services'],
        areaRange: 'Estimated Area',
        areaRanges: ['Under 50 sqm', '50 - 150 sqm', '150 - 400 sqm', 'Anchor Space (> 400 sqm)'],
        eventType: 'Event / Stay Type',
        eventTypes: ['Corporate Meeting / MICE', 'Ballroom / Gala Dinner', 'Group Room Block', 'Wedding / Celebration'],
        eventDate: 'Target Schedule',
        message: 'Inquiry Details',
        submit: 'Submit Inquiry',
        placeholders: {
          firstName: 'Andi',
          lastName: 'Pratama',
          email: 'name@company.co.id',
          phone: '+62 812 0000 0000',
          company: 'PT Example Indonesia',
          eventDate: 'e.g. Q3 2026',
          corporateMessage: 'Share your development partnership, corporate, or institutional inquiry',
          leasingMessage: 'Tell us about your brand concept, preferred floor, and target opening date',
          eventsMessage: 'Estimated attendees, room requirements, or special MICE arrangements',
        },
      },
    },
    footer: {
      homeHref: '/',
      memberPrefix: 'Member of',
      memberGroup: 'Tiara Marga Trakindo',
      companyName: 'PT Halla Mohana',
      offices: [
        {
          heading: 'Jakarta Head Office',
          lines: [
            'Gedung TMT 1, 1st Floor',
            'Jl. Cilandak KKO No. 1',
            'Jakarta 12560, Indonesia',
          ],
        },
        {
          heading: 'Pekanbaru Site Office',
          lines: [
            'Jl. Riau No. 147',
            'Pekanbaru, Riau 28292, Indonesia',
          ],
        },
      ],
      phoneLabel: 'T.',
      phoneDisplay: '+62-21-2997-6700',
      phoneHref: 'tel:+622129976700',
      emailLabel: 'E.',
      emailDisplay: 'info@hallamohana.co.id',
      emailHref: 'mailto:info@hallamohana.co.id',
      columns: [
        {
          groups: [
            {
              title: 'About Us',
              links: [
                { label: 'Company Overview', href: '/about#overviews' },
                { label: 'Vision & Mission', href: '/about#vision-mission' },
                { label: 'Core Values & Traits', href: '/about#core-values' },
                { label: 'Company Structure', href: '/about#company-structure' },
              ],
            },
            {
              title: 'Governance',
              links: [
                { label: 'Code of Ethics', href: '/about#code-of-ethics' },
                { label: 'Whistle Blowing System', href: '/news/whistle-blowing-system' },
              ],
            },
          ],
        },
        {
          groups: [
            {
              title: 'Properties',
              links: [
                { label: 'All Properties', href: '/properties' },
                { label: 'FOX HARRIS Hotel Pekanbaru', href: '/properties#fox-hotel' },
                { label: 'PekanbaruXchange', href: '/properties#pekanbaruxchange' },
              ],
            },
          ],
        },
        {
          groups: [
            {
              title: 'Media Room',
              links: [
                { label: 'Corporate News', href: '/news' },
                { label: 'Photo Gallery', href: '/gallery' },
              ],
            },
          ],
        },
        {
          groups: [
            {
              title: 'Career',
              href: '/career',
            },
            {
              title: 'Contact Us',
              href: '/contact',
            },
          ],
        },
      ],
      copyright: '© Copyright 2026 PT Halla Mohana. All Rights Reserved.',
    },
  },
  id: {
    metaTitle: 'PT Halla Mohana | Pengembangan Properti Komersial & Perhotelan',
    metaDescription:
      'PT Halla Mohana, anak perusahaan PT Tiara Marga Trakindo (TMT Group) di bawah supervisi MahaDasha, mengembangkan properti komersial dan perhotelan modern termasuk FOX HARRIS Hotel Pekanbaru dan PekanbaruXchange.',
    hero: {
      title: 'Mengembangkan Kawasan Komersial & Perhotelan Modern',
      subtitle:
        'Memadukan akomodasi bisnis kontemporer, pusat gaya hidup urban, dan ruang ramah keluarga dalam satu alamat terpadu di Pekanbaru.',
      ctaLabel: 'Profil Perusahaan',
      ctaHref: '/about?lang=id',
      secondaryCtaLabel: 'Lihat Properti',
      secondaryCtaHref: '/properties?lang=id',
      bgAlt: 'Fasad arsitektur terpadu mal gaya hidup PekanbaruXchange dan FOX HARRIS Hotel Pekanbaru di Jalan Riau',
      wordmark: 'Halla Mohana',
    },
    about: {
      eyebrow: 'Tentang PT Halla Mohana',
      title:
        'Pengembang Properti Komersial & Perhotelan Grup TMT Di Bawah Supervisi MahaDasha Yang Membangun Destinasi Urban Sejak 2013.',
      leftAlt: 'Meja layanan informasi berpola kayu geometris di atrium PekanbaruXchange',
      rightAlt: 'Lobi resepsionis marmer modern FOX HARRIS Hotel Pekanbaru',
      heritageBadgeTitle: 'Anggota Grup Tiara Marga Trakindo (TMT)',
      heritageTags: ['Supervisi MahaDasha', 'PT Tiara Marga Trakindo', 'Berdiri 2013'],
      heritageText:
        'Berada di bawah PT Tiara Marga Trakindo dan disupervisi oleh PT Mahadana Dasha Utama (MahaDasha), PT Halla Mohana mengembangkan pusat perbelanjaan dan hotel modern bagi pebisnis serta masyarakat urban.',
      ctaLabel: 'Profil Lengkap',
      ctaHref: '/about?lang=id',
      stats: [
        {
          value: 2013,
          suffix: '',
          text: 'Tahun berdirinya PT Halla Mohana di bawah TMT Group untuk mengembangkan aset komersial dan perhotelan.',
        },
        {
          value: 225,
          suffix: '',
          text: 'Kamar dan suite kontemporer di FOX HARRIS Hotel Pekanbaru untuk perjalanan bisnis maupun rekreasi.',
        },
        {
          value: 30,
          suffix: ' mnt',
          text: 'Waktu tempuh dari Bandara Internasional Sultan Syarif Kasim II menuju kawasan terpadu Jalan Riau.',
        },
      ],
      ecosystemHeading: 'Naungan Grup Korporasi & Ekosistem Destinasi',
      ecosystemBrands: [
        'Tiara Marga Trakindo (TMT)',
        'MahaDasha Group',
        'FOX HARRIS Hotel Pekanbaru',
        'PekanbaruXchange',
        'Cinema XXI',
        'J.CO Donuts & Coffee',
        'Wingstop',
        'MR.D.I.Y.',
        'Fruit City',
      ],
    },
    experiences: {
      eyebrow: 'Lini Bisnis & Fasilitas',
      title: 'Ruang Terpadu Untuk Bisnis, Ritel & Kehangatan Keluarga',
      subtitle:
        'Setiap lantai di FOX HARRIS Hotel Pekanbaru dan PekanbaruXchange dirancang untuk menyeimbangkan produktivitas bisnis dengan gaya hidup modern.',
      carouselLabel: 'Fasilitas utama Halla Mohana',
      prevLabel: 'Fasilitas sebelumnya',
      nextLabel: 'Fasilitas berikutnya',
      dotsLabel: 'Navigasi fasilitas',
      ctaLabel: 'Jelajahi Semua Properti',
      ctaHref: '/properties?lang=id',
      slides: [
        {
          tag: 'Korporasi & MICE',
          title: 'Ruang Rapat, Boardroom & Grand Ballroom',
          text: 'Ruang konferensi fleksibel, boardroom eksekutif, dan grand ballroom berkapasitas besar untuk rapat perusahaan, seminar, hingga perayaan.',
          href: '/properties#fox-hotel',
          ctaLabel: 'Lihat MICE',
          image: NEW_ASSETS.hotelMeeting,
          alt: 'Ruang rapat korporasi FOX HARRIS Hotel Pekanbaru untuk pertemuan bisnis',
        },
        {
          tag: 'Ritel Komersial',
          title: 'Pusat Gaya Hidup PekanbaruXchange',
          text: 'Pusat perbelanjaan modern bertingkat dengan promenade kafe, kuliner pilihan, dan tenant nasional yang terhubung langsung ke hotel.',
          href: '/properties#pekanbaruxchange',
          ctaLabel: 'Detail Mal',
          image: NEW_ASSETS.mallFacade,
          alt: 'Tampak luar arsitektur pusat perbelanjaan PekanbaruXchange di Jalan Riau',
        },
        {
          tag: 'Perhotelan',
          title: 'Kolam Renang Rooftop & Skyline Lounge',
          text: 'Kolam renang infinity di lantai atas dengan panorama senja kota Pekanbaru bagi tamu bisnis maupun keluarga.',
          href: '/properties#fox-hotel',
          ctaLabel: 'Detail Hotel',
          image: NEW_ASSETS.hotelPool,
          alt: 'Kolam renang rooftop infinity FOX HARRIS Hotel Pekanbaru di senja hari',
        },
        {
          tag: 'Akomodasi Bisnis',
          title: '225 Kamar & Suite Kontemporer',
          text: 'Sentuhan kayu hangat, meja kerja fungsional, dan konektivitas andal yang dirancang bagi mobilitas eksekutif dan perjalanan dinas.',
          href: '/properties#fox-hotel',
          ctaLabel: 'Lihat Kamar',
          image: NEW_ASSETS.hotelDeluxe,
          alt: 'Interior kamar Deluxe modern di FOX HARRIS Hotel Pekanbaru',
        },
        {
          tag: 'Kuliner & Keluarga',
          title: 'Teras Botanikal, Cinema XXI & Zona Keluarga',
          text: 'Restoran sepanjang hari, bar lounge modern, Cinema XXI, serta area bermain keluarga yang nyaman bagi masyarakat Pekanbaru.',
          href: '/gallery?lang=id',
          ctaLabel: 'Lihat Galeri',
          image: NEW_ASSETS.hotelRestaurant3,
          alt: 'Teras makan terbuka bergaya botanikal di FOX HARRIS Hotel Pekanbaru',
        },
      ],
    },
    projects: {
      lookbookLeftWord: 'Jelajahi',
      lookbookRightWord: 'Kawasan',
      lookbookOpenLabel: 'Buka galeri foto arsitektur',
      lookbookTitle: 'Galeri Visual Arsitektur PT Halla Mohana',
      lookbookClose: 'Tutup',
      lookbookPrev: 'Sebelumnya',
      lookbookNext: 'Berikutnya',
      lookbookPause: 'Jeda',
      lookbookResume: 'Putar',
      lookbookCoverAlt: 'Tampak udara kawasan terpadu FOX HARRIS Hotel Pekanbaru dan PekanbaruXchange di Jalan Riau',
      lookbookFrames: [
        {
          src: NEW_ASSETS.hotelOverview,
          alt: 'Tampak udara arsitektur menara FOX HARRIS Hotel dan PekanbaruXchange di Jalan Riau',
          caption: 'Kawasan Terpadu Mixed-Use, Jalan Riau No. 147',
          label: '01 / 06',
        },
        {
          src: NEW_ASSETS.hotelPool,
          alt: 'Kolam renang rooftop infinity FOX HARRIS Hotel Pekanbaru di waktu senja',
          caption: 'Kolam Renang Rooftop, FOX HARRIS Hotel',
          label: '02 / 06',
        },
        {
          src: NEW_ASSETS.hotelLobby,
          alt: 'Lobi resepsionis marmer FOX HARRIS Hotel Pekanbaru',
          caption: 'Lobi Kedatangan Utama, FOX HARRIS Hotel',
          label: '03 / 06',
        },
        {
          src: NEW_ASSETS.hotelRestaurant2,
          alt: 'Ruang makan sepanjang hari dan area jamuan modern di FOX HARRIS Hotel Pekanbaru',
          caption: 'Restoran & Area Jamuan Modern, FOX HARRIS Hotel',
          label: '04 / 06',
        },
        {
          src: NEW_ASSETS.mallAtrium,
          alt: 'Koridor atrium luas dan terang di dalam PekanbaruXchange',
          caption: 'Atrium Utama, PekanbaruXchange',
          label: '05 / 06',
        },
        {
          src: NEW_ASSETS.mallJco,
          alt: 'Promenade kafe dan area duduk terbuka di PekanbaruXchange',
          caption: 'Promenade Kuliner & Gaya Hidup, PekanbaruXchange',
          label: '06 / 06',
        },
      ],
      eyebrow: 'Portofolio Utama',
      title: 'Dua Destinasi Terhubung Dalam Satu Alamat Strategis',
      items: [
        {
          badge: 'Pengembangan Perhotelan',
          title: 'FOX HARRIS Hotel Pekanbaru',
          subtitle: 'Hotel bisnis modern kelas menengah atas yang terhubung langsung dengan PekanbaruXchange di Jalan Riau.',
          tags: ['225 Kamar', 'Kolam Rooftop', 'MICE & Ballroom', '30 Menit Ke Bandara', 'Akses Langsung Mal'],
          ctaLabel: 'Detail Hotel',
          href: '/properties?lang=id#fox-hotel',
          bgImage: NEW_ASSETS.hotelPool,
          bgAlt: 'Kolam renang rooftop dengan panorama malam kota Pekanbaru di FOX HARRIS Hotel',
          figureImage: NEW_ASSETS.hotelDeluxe,
          figureAlt: 'Interior kamar Deluxe modern di FOX HARRIS Hotel Pekanbaru',
        },
        {
          badge: 'Komersial & Ritel',
          title: 'PekanbaruXchange',
          subtitle: 'Pusat gaya hidup urban dan destinasi belanja keluarga dengan tenant nasional serta bioskop Cinema XXI.',
          tags: ['Pusat Gaya Hidup', 'Cinema XXI', 'Promenade Kuliner', 'Zona Keluarga', 'Terhubung Ke Hotel'],
          ctaLabel: 'Detail Mal',
          href: '/properties?lang=id#pekanbaruxchange',
          bgImage: NEW_ASSETS.mallFacade,
          bgAlt: 'Tampak luar arsitektur pusat perbelanjaan PekanbaruXchange di Jalan Riau',
          figureImage: NEW_ASSETS.mallAtrium,
          figureAlt: 'Koridor atrium luas dan meja informasi PekanbaruXchange',
          logoSrc: NEW_ASSETS.pxLogo,
        },
        {
          badge: 'Korporasi & Acara',
          title: 'Pusat MICE, Ballroom & Kuliner',
          subtitle: 'Ruang konvensi modern, boardroom eksekutif, teras botanikal, dan lounge bar dalam satu kawasan.',
          tags: ['Grand Ballroom', 'Boardroom Eksekutif', 'Restoran Sepanjang Hari', 'Teras Botanikal'],
          ctaLabel: 'Jelajahi Galeri',
          href: '/gallery?lang=id',
          bgImage: NEW_ASSETS.hotelRestaurant2,
          bgAlt: 'Ruang makan sepanjang hari dan area jamuan korporasi modern di FOX HARRIS Hotel Pekanbaru',
          figureImage: NEW_ASSETS.hotelBar,
          figureAlt: 'Interior lounge bar modern berbalut cahaya hangat di FOX HARRIS Hotel',
        },
      ],
    },
    approach: {
      eyebrow: 'Filosofi Pengembangan',
      title: 'Tiga Prinsip Di Balik Setiap Aset Yang Kami Bangun',
      tablistLabel: 'Tahapan filosofi pengembangan',
      steps: [
        {
          step: '01',
          title: 'Integrasi Lokasi Mixed-Use Yang Strategis',
          text: 'Memilih koridor pertumbuhan utama seperti Jalan Riau Pekanbaru untuk menyatukan hotel dan pusat ritel gaya hidup di satu alamat yang mudah diakses.',
          image: NEW_ASSETS.mallFacade,
          alt: 'Menara FOX HARRIS Hotel yang berdiri terpadu di atas PekanbaruXchange',
        },
        {
          step: '02',
          title: 'Arsitektur Modern & Presisi Operasional',
          text: 'Atrium bercahaya alami, kamar kontemporer, dan ruang MICE modular yang dirancang demi kelancaran operasional serta nilai aset jangka panjang.',
          image: NEW_ASSETS.hotelRestaurant1,
          alt: 'Ruang makan kontemporer dengan panel dinding geometris hijau dan lantai kayu hangat',
        },
        {
          step: '03',
          title: 'Kehangatan Komunitas & Tata Kelola Grup',
          text: 'Berlandaskan tata kelola Tiara Marga Trakindo (TMT) dan supervisi MahaDasha untuk menghadirkan ruang hangat bagi pebisnis maupun keluarga.',
          image: NEW_ASSETS.mallXxi,
          alt: 'Pintu masuk Cinema XXI dan koridor terang ramah keluarga di PekanbaruXchange',
        },
      ],
    },
    governanceCareer: {
      careerEyebrow: 'SDM & Karier',
      careerTitle: 'Kembangkan Karier Anda Di Industri Properti & Perhotelan',
      careerBody:
        'Keberhasilan setiap properti kami digerakkan oleh insan perhotelan, leasing, teknis, dan korporasi yang berdedikasi di Jakarta serta Pekanbaru. Bergabunglah bersama budaya kerja profesional Grup TMT dan MahaDasha.',
      careerCtaLabel: 'Lihat Lowongan Karier',
      careerCtaHref: '/career?lang=id',
      careerImageAlt: 'Tiga profesional PT Halla Mohana berdiskusi menggunakan tablet di lobi FOX HARRIS Hotel Pekanbaru',
      gcgEyebrow: 'Tata Kelola Perusahaan (GCG)',
      gcgTitle: 'Dibangun Atas Integritas, Akuntabilitas & Keberlanjutan',
      gcgPillars: [
        {
          code: '01',
          title: 'Transparansi & Etika Bisnis',
          description: 'Keterbukaan informasi korporasi dan Kode Etik Bisnis yang menjadi pedoman setiap kemitraan serta hubungan tenant.',
        },
        {
          code: '02',
          title: 'Pengelolaan Aset Akuntabel',
          description: 'Pengawasan operasional yang disiplin atas kinerja perhotelan maupun pusat ritel komersial di Pekanbaru.',
        },
        {
          code: '03',
          title: 'Tanggung Jawab Pemangku Kepentingan',
          description: 'Menghadirkan ruang aman dan mudah diakses yang memberi nilai ekonomi serta sosial berkelanjutan bagi masyarakat.',
        },
        {
          code: '04',
          title: 'Independensi & Kewajaran',
          description: 'Selaras dengan standar tata kelola PT Tiara Marga Trakindo (TMT) dan supervisi MahaDasha demi pertumbuhan jangka panjang.',
        },
      ],
      wbsEyebrow: 'Saluran Integritas',
      wbsTitle: 'Whistle Blowing System',
      wbsBody:
        'PT Halla Mohana berkomitmen menjalankan bisnis secara profesional dan berintegritas sesuai nilai budaya perusahaan Grup TMT dan MahaDasha. Laporkan dugaan pelanggaran etika secara aman dan rahasia.',
      wbsPrimaryCta: 'Pelajari Kebijakan WBS',
      wbsPrimaryHref: '/news/whistle-blowing-system?lang=id',
      wbsSecondaryCta: 'Kode Etik Perusahaan',
      wbsSecondaryHref: '/about?lang=id#code-of-ethics',
    },
    faq: {
      eyebrow: 'Tanya Jawab Korporasi',
      title: 'Pertanyaan Yang Sering Diajukan',
      visitAlt: 'Lobi kedatangan modern berbalut marmer di FOX HARRIS Hotel Pekanbaru',
      visitCta: 'Hubungi Tim Kami',
      visitHref: '/contact?lang=id',
      visitText: 'Kantor Pusat Jakarta (Gedung TMT 1) & Site Office Pekanbaru, Senin hingga Jumat',
      items: [
        {
          question: 'Bagaimana posisi PT Halla Mohana di dalam TMT Group dan MahaDasha?',
          answer:
            'Didirikan pada 2013, PT Halla Mohana merupakan anak perusahaan PT Tiara Marga Trakindo (TMT Group) di bidang properti komersial dan perhotelan yang berada di bawah supervisi PT Mahadana Dasha Utama (MahaDasha).',
        },
        {
          question: 'Apakah FOX HARRIS Hotel Pekanbaru terhubung langsung dengan PekanbaruXchange?',
          answer:
            'Ya. Kedua aset unggulan ini berada dalam satu kawasan terpadu di Jalan Riau No. 147, Pekanbaru, sehingga tamu hotel memiliki akses langsung ke area belanja, kuliner, dan Cinema XXI di PekanbaruXchange.',
        },
        {
          question: 'Seberapa jauh lokasi kawasan dari Bandara Internasional Sultan Syarif Kasim II?',
          answer:
            'Kawasan terpadu di Jalan Riau ini berjarak sekitar 30 menit berkendara dari Bandara Internasional Sultan Syarif Kasim II, sangat strategis bagi pelaku perjalanan bisnis.',
        },
        {
          question: 'Bagaimana cara brand mengajukan sewa ruang ritel di PekanbaruXchange?',
          answer:
            'Brand ritel, F&B, maupun hiburan keluarga dapat mengirimkan pengajuan melalui tab Sewa Ritel di bawah atau menghubungi tim komersial kami di Pekanbaru.',
        },
        {
          question: 'Apakah FOX HARRIS Hotel Pekanbaru menyediakan fasilitas MICE dan ballroom?',
          answer:
            'Ya. Tersedia ruang rapat modular, boardroom eksekutif, hingga grand ballroom yang didukung 225 kamar modern serta layanan jamuan profesional.',
        },
        {
          question: 'Di mana lokasi Kantor Pusat dan Site Office PT Halla Mohana?',
          answer:
            'Kantor Pusat: Gedung TMT 1, Lantai 1, Jl. Cilandak KKO No. 1, Jakarta 12560. Site Office: Jalan Riau No. 147, Pekanbaru, Riau 28292.',
        },
      ],
    },
    news: {
      eyebrow: 'Kabar Terbaru',
      title: 'Berita Korporasi & Properti',
      ctaLabel: 'Lihat Semua Berita',
      ctaHref: '/news?lang=id',
      readLabel: 'Baca Kabar',
      items: [
        {
          date: '02 Des 2022',
          category: 'Korporasi & GCG',
          title: 'Whistle Blowing System (WBS) di Lingkungan PT Halla Mohana',
          href: '/news/whistle-blowing-system?lang=id',
          image: NEW_ASSETS.newsWbs,
          alt: 'Ruang rapat dewan eksekutif minimalis dengan meja konferensi kayu dan jendela panorama',
        },
        {
          date: '25 Nov 2022',
          category: 'PekanbaruXchange',
          title: 'Halla Mohana Hadirkan Pekanbaru Xchange & Gerai Pertama Wingstop di Sumatra',
          href: '/news/pekanbaru-xchange-grand-launch?lang=id',
          image: NEW_ASSETS.newsPxLaunch,
          alt: 'Suasana promenade kafe alfresco terbuka di bawah payung putih dengan pepohonan rindang dan deretan gerai ritel',
        },
        {
          date: '11 Okt 2022',
          category: 'FOX Hotel',
          title: 'FOX Hotel Pekanbaru Raih Juara Kedua dalam Acara Hospitality Competition',
          href: '/news/fox-hotel-hospitality-competition?lang=id',
          image: NEW_ASSETS.newsFoxCulinary,
          alt: 'Chef profesional menata hidangan kuliner di atas piring saji menggunakan sendok dan ring plating di dapur hotel',
        },
      ],
    },
    inquiry: {
      eyebrow: 'Hubungi Kami',
      title: 'Mulai Kolaborasi Bersama PT Halla Mohana',
      subtitle:
        'Hubungi Kantor Pusat Jakarta atau tim komersial Pekanbaru untuk kemitraan korporasi, sewa ruang ritel, maupun reservasi acara MICE.',
      emailLabel: 'Email Korporasi',
      phoneJakartaLabel: 'Kantor Pusat Jakarta (Gedung TMT 1)',
      phonePekanbaruLabel: 'Site Office Pekanbaru (Jl. Riau)',
      tablistLabel: 'Kategori pesan',
      tabs: [
        { id: 'corporate', label: 'Kemitraan' },
        { id: 'leasing', label: 'Sewa Ritel' },
        { id: 'events', label: 'MICE & Hotel' },
      ],
      successMessage:
        'Terima kasih telah menghubungi kami. Tim PT Halla Mohana telah menerima pesan Anda dan akan menindaklanjuti dalam satu hari kerja.',
      resetLabel: 'Kirim pesan lainnya',
      fields: {
        firstName: 'Nama Depan',
        lastName: 'Nama Belakang',
        email: 'Email Bisnis',
        phone: 'Nomor Telepon',
        company: 'Perusahaan / Nama Brand',
        spaceType: 'Kategori Ritel',
        spaceTypes: ['Kuliner & F&B', 'Fesyen & Gaya Hidup', 'Hiburan Keluarga', 'Ritel Khusus / Layanan'],
        areaRange: 'Estimasi Luas',
        areaRanges: ['Di bawah 50 m2', '50 - 150 m2', '150 - 400 m2', 'Anchor Tenant (> 400 m2)'],
        eventType: 'Jenis Acara / Kebutuhan',
        eventTypes: ['Rapat Korporasi / MICE', 'Ballroom / Gala Dinner', 'Pemesanan Grup Kamar', 'Pernikahan / Perayaan'],
        eventDate: 'Perkiraan Jadwal',
        message: 'Detail Kebutuhan',
        submit: 'Kirim Pesan',
        placeholders: {
          firstName: 'Andi',
          lastName: 'Pratama',
          email: 'nama@perusahaan.co.id',
          phone: '+62 812 0000 0000',
          company: 'PT Contoh Indonesia',
          eventDate: 'mis. Kuartal III 2026',
          corporateMessage: 'Sampaikan rencana kemitraan, pengembangan properti, atau keperluan korporasi Anda',
          leasingMessage: 'Jelaskan konsep brand, estimasi luas ruang, dan rencana jadwal pembukaan',
          eventsMessage: 'Perkiraan jumlah peserta, kebutuhan kamar, atau detail acara MICE Anda',
        },
      },
    },
    footer: {
      homeHref: '/?lang=id',
      memberPrefix: 'Anggota Grup',
      memberGroup: 'Tiara Marga Trakindo',
      companyName: 'PT Halla Mohana',
      offices: [
        {
          heading: 'Kantor Pusat Jakarta',
          lines: [
            'Gedung TMT 1, Lantai 1',
            'Jl. Cilandak KKO No. 1',
            'Jakarta 12560, Indonesia',
          ],
        },
        {
          heading: 'Site Office Pekanbaru',
          lines: [
            'Jl. Riau No. 147',
            'Pekanbaru, Riau 28292, Indonesia',
          ],
        },
      ],
      phoneLabel: 'T.',
      phoneDisplay: '+62-21-2997-6700',
      phoneHref: 'tel:+622129976700',
      emailLabel: 'E.',
      emailDisplay: 'info@hallamohana.co.id',
      emailHref: 'mailto:info@hallamohana.co.id',
      columns: [
        {
          groups: [
            {
              title: 'Tentang Kami',
              links: [
                { label: 'Profil Perusahaan', href: '/about?lang=id#overviews' },
                { label: 'Visi & Misi', href: '/about?lang=id#vision-mission' },
                { label: 'Nilai Inti & Karakter', href: '/about?lang=id#core-values' },
                { label: 'Struktur Perusahaan', href: '/about?lang=id#company-structure' },
              ],
            },
            {
              title: 'Tata Kelola',
              links: [
                { label: 'Kode Etik', href: '/about?lang=id#code-of-ethics' },
                { label: 'Whistle Blowing System', href: '/news/whistle-blowing-system?lang=id' },
              ],
            },
          ],
        },
        {
          groups: [
            {
              title: 'Properti',
              links: [
                { label: 'Semua Properti', href: '/properties?lang=id' },
                { label: 'FOX HARRIS Hotel Pekanbaru', href: '/properties?lang=id#fox-hotel' },
                { label: 'PekanbaruXchange', href: '/properties?lang=id#pekanbaruxchange' },
              ],
            },
          ],
        },
        {
          groups: [
            {
              title: 'Ruang Media',
              links: [
                { label: 'Berita Korporasi', href: '/news?lang=id' },
                { label: 'Galeri Foto', href: '/gallery?lang=id' },
              ],
            },
          ],
        },
        {
          groups: [
            {
              title: 'Karier',
              href: '/career?lang=id',
            },
            {
              title: 'Hubungi Kami',
              href: '/contact?lang=id',
            },
          ],
        },
      ],
      copyright: '© Copyright 2026 PT Halla Mohana. Seluruh Hak Cipta Dilindungi.',
    },
  },
}

import type { HomeLanguage } from '@/lib/home-copy'

export type CareerUnitId = 'all' | 'fox-hotel' | 'pekanbaruxchange'
export type CareerTargetUnitId = Exclude<CareerUnitId, 'all'>

export type CareerDepartmentId =
  | 'all'
  | 'operations'
  | 'marketing'
  | 'culinary'

/**
 * Dedicated HRD WhatsApp numbers for each operating unit.
 * Update these two numbers whenever final live HRD WhatsApp numbers are confirmed.
 */
export const CAREER_HRD_WHATSAPP: Record<
  CareerTargetUnitId,
  {
    number: string
    display: string
    hrdLabelEn: string
    hrdLabelId: string
    unitName: string
  }
> = {
  'fox-hotel': {
    number: '6281176005999',
    display: '+62 811-7600-5999',
    hrdLabelEn: 'HRD FOX HARRIS Hotel Pekanbaru',
    hrdLabelId: 'HRD FOX HARRIS Hotel Pekanbaru',
    unitName: 'FOX HARRIS Hotel Pekanbaru',
  },
  pekanbaruxchange: {
    number: '6281176005000',
    display: '+62 811-7600-5000',
    hrdLabelEn: 'HRD PekanbaruXchange',
    hrdLabelId: 'HRD PekanbaruXchange',
    unitName: 'PekanbaruXchange',
  },
}

export function buildCareerWhatsAppUrl(unit: CareerTargetUnitId, message: string): string {
  const target = CAREER_HRD_WHATSAPP[unit]
  return `https://wa.me/${target.number}?text=${encodeURIComponent(message)}`
}

export interface CareerJobItem {
  id: string
  title: string
  unit: CareerTargetUnitId
  department: Exclude<CareerDepartmentId, 'all'>
  departmentLabel: string
  locationLabel: string
  entity: string
  employmentType: string
  hrdLabel: string
  hrdPhoneDisplay: string
  summary: string
  responsibilities: string[]
  qualifications: string[]
}

export interface CareerV2Content {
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
  culture: {
    heading: string
    missionQuote: string
    closingStatement: string
  }
  vacancies: {
    heading: string
    unitPlaceholder: string
    departmentPlaceholder: string
    searchPlaceholder: string
    searchAriaLabel: string
    resetFiltersLabel: string
    emptyTitle: string
    emptySubtitle: string
    applyCtaLabel: string
    units: { id: CareerUnitId; label: string }[]
    departments: { id: CareerDepartmentId; label: string }[]
    jobs: CareerJobItem[]
  }
  talentPool: {
    heading: string
    body: string
    foxHotelCtaLabel: string
    mallCtaLabel: string
    foxHotelDirectMessage: string
    mallDirectMessage: string
    generalRoleValue: string
    disclaimer: string
  }
  dialog: {
    overviewTab: string
    applyTab: string
    responsibilitiesHeading: string
    qualificationsHeading: string
    hrdDirectNote: string
    chatWhatsappLabel: string
    proceedToApplyLabel: string
    closeLabel: string
    formHeading: string
    unitLabel: string
    fullNameLabel: string
    fullNamePlaceholder: string
    emailLabel: string
    emailPlaceholder: string
    phoneLabel: string
    phonePlaceholder: string
    positionLabel: string
    positionPlaceholder: string
    noteLabel: string
    notePlaceholder: string
    cvReminderNote: string
    submitLabel: string
    successTitle: string
    successBody: string
    openWhatsappAgainLabel: string
    doneLabel: string
  }
}

export const careerV2Data: Record<HomeLanguage, CareerV2Content> = {
  en: {
    metaTitle: 'Career | PT Halla Mohana',
    metaDescription:
      'Build a meaningful career at FOX HARRIS Hotel Pekanbaru or PekanbaruXchange Mall under PT Halla Mohana.',
    hero: {
      breadcrumbHome: 'Home',
      breadcrumbCurrent: 'Career',
      title: 'Career',
      subtitle:
        'Creating meaningful and challenging opportunities across commercial property and modern hospitality.',
      bgImage: '/images/career/career-hero-team.jpg',
      bgAlt: 'PT Halla Mohana team members smiling together in the corporate lobby',
    },
    culture: {
      heading: 'Working at Halla Mohana',
      missionQuote:
        'It is our main mission at Halla Mohana to continuously create meaningful and challenging job opportunities for as many locals as possible.',
      closingStatement:
        'Explore open opportunities across our two operating units in Pekanbaru — FOX HARRIS Hotel Pekanbaru and PekanbaruXchange — and connect directly with the respective HRD team via WhatsApp.',
    },
    vacancies: {
      heading: 'Open Positions',
      unitPlaceholder: 'All Units',
      departmentPlaceholder: 'All Departments',
      searchPlaceholder: 'Search position or keyword',
      searchAriaLabel: 'Search open positions',
      resetFiltersLabel: 'Reset filters',
      emptyTitle: 'No matching positions found',
      emptySubtitle:
        'Try adjusting your unit, department, or search keyword, or contact the respective HRD team directly via WhatsApp below.',
      applyCtaLabel: 'Apply via WhatsApp',
      units: [
        { id: 'all', label: 'All Units' },
        { id: 'fox-hotel', label: 'FOX HARRIS Hotel Pekanbaru' },
        { id: 'pekanbaruxchange', label: 'PekanbaruXchange (Mall)' },
      ],
      departments: [
        { id: 'all', label: 'All Departments' },
        { id: 'operations', label: 'Operations' },
        { id: 'marketing', label: 'Commercial & Marketing' },
        { id: 'culinary', label: 'Culinary & F&B' },
      ],
      jobs: [
        {
          id: 'front-office-manager',
          title: 'Front Office Manager',
          unit: 'fox-hotel',
          department: 'operations',
          departmentLabel: 'Operations',
          locationLabel: 'Pekanbaru',
          entity: 'FOX HARRIS Hotel Pekanbaru',
          employmentType: 'Full-time',
          hrdLabel: CAREER_HRD_WHATSAPP['fox-hotel'].hrdLabelEn,
          hrdPhoneDisplay: CAREER_HRD_WHATSAPP['fox-hotel'].display,
          summary:
            'Lead daily front desk, concierge, and guest relations operations across our 225-room business hotel.',
          responsibilities: [
            'Supervise front desk arrival, check-in, guest service, and night audit workflows to maintain four-star service standards.',
            'Coordinate room inventory allocation closely with Housekeeping and Sales teams for corporate and MICE groups.',
            'Coach front-line hospitality staff on service recovery, upselling, and guest satisfaction metrics.',
          ],
          qualifications: [
            'Minimum 3 years experience as Front Office Manager or Assistant FOM in a 4-star hotel.',
            'Strong command of hotel PMS systems, guest relations, and English communication.',
            'Willing to be based in Pekanbaru, Riau.',
          ],
        },
        {
          id: 'retail-leasing-marketing',
          title: 'Retail Leasing & Marketing Executive',
          unit: 'pekanbaruxchange',
          department: 'marketing',
          departmentLabel: 'Commercial & Marketing',
          locationLabel: 'Pekanbaru',
          entity: 'PekanbaruXchange',
          employmentType: 'Full-time',
          hrdLabel: CAREER_HRD_WHATSAPP.pekanbaruxchange.hrdLabelEn,
          hrdPhoneDisplay: CAREER_HRD_WHATSAPP.pekanbaruxchange.display,
          summary:
            'Drive tenant acquisition, commercial partnerships, and seasonal community activations across PekanbaruXchange.',
          responsibilities: [
            'Identify and negotiate with national and local F&B, fashion, and lifestyle brands to strengthen tenant mix.',
            'Plan and execute mall promotional campaigns, atrium events, and digital engagement programs.',
            'Maintain strong commercial relationships with existing tenants to support occupancy and footfall growth.',
          ],
          qualifications: [
            'Bachelor degree in Marketing, Business Management, or Communications.',
            'Minimum 2 years experience in mall leasing, commercial property, or retail marketing.',
            'Strong presentation, negotiation, and relationship management skills.',
          ],
        },
        {
          id: 'chef-de-cuisine',
          title: 'Chef de Cuisine',
          unit: 'fox-hotel',
          department: 'culinary',
          departmentLabel: 'Culinary & F&B',
          locationLabel: 'Pekanbaru',
          entity: 'FOX HARRIS Hotel Pekanbaru',
          employmentType: 'Full-time',
          hrdLabel: CAREER_HRD_WHATSAPP['fox-hotel'].hrdLabelEn,
          hrdPhoneDisplay: CAREER_HRD_WHATSAPP['fox-hotel'].display,
          summary:
            'Direct culinary standards, seasonal menu innovation, and banquet execution at WTF Restaurant and MICE venues.',
          responsibilities: [
            'Lead kitchen brigade operations covering daily buffet breakfast, all-day a la carte dining, and corporate banquet functions.',
            'Develop contemporary Indonesian and international menus maintaining food quality, hygiene, and food-cost targets.',
            'Mentor culinary team members to uphold consistent plating excellence and hospitality competition standards.',
          ],
          qualifications: [
            'Minimum 4 years leadership experience in a 4-star hotel kitchen or high-volume restaurant.',
            'Deep expertise in Indonesian and Western cuisine alongside HACCP food safety standards.',
            'Strong leadership, inventory control, and banquet planning capabilities.',
          ],
        },
        {
          id: 'building-engineering-supervisor',
          title: 'Building & Facilities Engineering Supervisor',
          unit: 'pekanbaruxchange',
          department: 'operations',
          departmentLabel: 'Operations',
          locationLabel: 'Pekanbaru',
          entity: 'PekanbaruXchange',
          employmentType: 'Full-time',
          hrdLabel: CAREER_HRD_WHATSAPP.pekanbaruxchange.hrdLabelEn,
          hrdPhoneDisplay: CAREER_HRD_WHATSAPP.pekanbaruxchange.display,
          summary:
            'Oversee preventive MEP maintenance, building safety systems, and energy reliability across PekanbaruXchange Mall.',
          responsibilities: [
            'Manage preventive maintenance schedules for HVAC, electrical, plumbing, fire safety, and elevator systems.',
            'Coordinate rapid technical response supporting uninterrupted mall retail operations and tenant readiness.',
            'Ensure workplace safety compliance and vendor supervision during repair or tenant fit-out projects.',
          ],
          qualifications: [
            'Diploma or Bachelor degree in Mechanical, Electrical, or Building Engineering.',
            'Minimum 3 years supervisory experience in shopping mall or commercial building maintenance.',
            'Proficient in MEP troubleshooting, safety standards, and energy management.',
          ],
        },
      ],
    },
    talentPool: {
      heading: 'Do not see a matching position yet?',
      body: 'Choose your preferred unit below to contact the dedicated HRD team directly via WhatsApp for general applications and upcoming vacancies.',
      foxHotelCtaLabel: 'WhatsApp HRD FOX Hotel',
      mallCtaLabel: 'WhatsApp HRD PekanbaruXchange',
      foxHotelDirectMessage:
        'Hello HRD FOX HARRIS Hotel Pekanbaru, I would like to submit a general application and inquire about upcoming career opportunities at FOX HARRIS Hotel Pekanbaru.',
      mallDirectMessage:
        'Hello HRD PekanbaruXchange, I would like to submit a general application and inquire about upcoming career opportunities at PekanbaruXchange Mall.',
      generalRoleValue: 'General Application',
      disclaimer:
        'Recruitment Notice: PT Halla Mohana never charges candidates any fee for interviews, administration, or travel at any stage of the recruitment process.',
    },
    dialog: {
      overviewTab: 'Role Details',
      applyTab: 'Apply via WhatsApp',
      responsibilitiesHeading: 'Key Responsibilities',
      qualificationsHeading: 'Qualifications',
      hrdDirectNote: 'Dedicated HRD WhatsApp',
      chatWhatsappLabel: 'Direct WhatsApp HRD',
      proceedToApplyLabel: 'Fill Details & Open WhatsApp',
      closeLabel: 'Close career dialog',
      formHeading: 'Apply via WhatsApp HRD',
      unitLabel: 'Target Unit',
      fullNameLabel: 'Full Name',
      fullNamePlaceholder: 'Your full name',
      emailLabel: 'Email Address',
      emailPlaceholder: 'name@email.com',
      phoneLabel: 'WhatsApp / Phone Number',
      phonePlaceholder: '+62 812 0000 0000',
      positionLabel: 'Position Applied',
      positionPlaceholder: 'Select a position',
      noteLabel: 'Brief Introduction',
      notePlaceholder: 'Share relevant experience and availability',
      cvReminderNote:
        'Submitting this form opens WhatsApp directly to the unit HRD with your application summary pre-filled. You can attach your PDF CV directly inside the WhatsApp chat.',
      submitLabel: 'Continue to WhatsApp HRD',
      successTitle: 'Redirecting to WhatsApp HRD',
      successBody:
        'Your application summary is ready in WhatsApp. Please send the message and attach your CV directly to the HRD chat.',
      openWhatsappAgainLabel: 'Open WhatsApp HRD',
      doneLabel: 'Done',
    },
  },
  id: {
    metaTitle: 'Karier | PT Halla Mohana',
    metaDescription:
      'Bangun karier bermakna di FOX HARRIS Hotel Pekanbaru atau Mal PekanbaruXchange di bawah PT Halla Mohana.',
    hero: {
      breadcrumbHome: 'Beranda',
      breadcrumbCurrent: 'Karier',
      title: 'Karier',
      subtitle:
        'Menciptakan peluang kerja yang bermakna dan menantang di industri properti komersial serta perhotelan modern.',
      bgImage: '/images/career/career-hero-team.jpg',
      bgAlt: 'Tim PT Halla Mohana berfoto bersama di lobi korporasi',
    },
    culture: {
      heading: 'Berkarya di PT Halla Mohana',
      missionQuote:
        'Menjadi misi utama kami di Halla Mohana untuk senantiasa menciptakan peluang kerja yang bermakna dan menantang bagi sebanyak mungkin talenta lokal.',
      closingStatement:
        'Jelajahi peluang karier pada dua unit operasional kami di Pekanbaru — FOX HARRIS Hotel Pekanbaru dan PekanbaruXchange — lalu hubungi langsung tim HRD masing-masing melalui WhatsApp.',
    },
    vacancies: {
      heading: 'Lowongan Tersedia',
      unitPlaceholder: 'Semua Unit',
      departmentPlaceholder: 'Semua Departemen',
      searchPlaceholder: 'Cari posisi atau kata kunci',
      searchAriaLabel: 'Cari lowongan tersedia',
      resetFiltersLabel: 'Reset filter',
      emptyTitle: 'Belum ada posisi yang sesuai',
      emptySubtitle:
        'Coba ubah filter unit, departemen, atau kata kunci pencarian, atau hubungi tim HRD masing-masing lewat WhatsApp di bawah ini.',
      applyCtaLabel: 'Lamar via WhatsApp',
      units: [
        { id: 'all', label: 'Semua Unit' },
        { id: 'fox-hotel', label: 'FOX HARRIS Hotel Pekanbaru' },
        { id: 'pekanbaruxchange', label: 'PekanbaruXchange (Mal)' },
      ],
      departments: [
        { id: 'all', label: 'Semua Departemen' },
        { id: 'operations', label: 'Operasional' },
        { id: 'marketing', label: 'Komersial & Pemasaran' },
        { id: 'culinary', label: 'Kuliner & F&B' },
      ],
      jobs: [
        {
          id: 'front-office-manager',
          title: 'Front Office Manager',
          unit: 'fox-hotel',
          department: 'operations',
          departmentLabel: 'Operasional',
          locationLabel: 'Pekanbaru',
          entity: 'FOX HARRIS Hotel Pekanbaru',
          employmentType: 'Penuh Waktu',
          hrdLabel: CAREER_HRD_WHATSAPP['fox-hotel'].hrdLabelId,
          hrdPhoneDisplay: CAREER_HRD_WHATSAPP['fox-hotel'].display,
          summary:
            'Memimpin operasional harian front desk, concierge, dan layanan tamu pada hotel bisnis 225 kamar kami.',
          responsibilities: [
            'Mengawasi kelancaran kedatangan tamu, proses check-in, layanan pelanggan, serta night audit sesuai standar bintang empat.',
            'Berkoordinasi erat dengan tim Housekeeping dan Sales dalam pengelolaan alokasi kamar untuk rombongan korporasi dan MICE.',
            'Membimbing tim garis depan dalam penanganan keluhan tamu, upselling, dan pencapaian skor kepuasan tamu.',
          ],
          qualifications: [
            'Pengalaman minimal 3 tahun sebagai Front Office Manager atau Assistant FOM di hotel bintang 4.',
            'Menguasai sistem PMS perhotelan, standar layanan tamu, serta komunikasi bahasa Inggris yang baik.',
            'Bersedia ditempatkan di Pekanbaru, Riau.',
          ],
        },
        {
          id: 'retail-leasing-marketing',
          title: 'Retail Leasing & Marketing Executive',
          unit: 'pekanbaruxchange',
          department: 'marketing',
          departmentLabel: 'Komersial & Pemasaran',
          locationLabel: 'Pekanbaru',
          entity: 'PekanbaruXchange',
          employmentType: 'Penuh Waktu',
          hrdLabel: CAREER_HRD_WHATSAPP.pekanbaruxchange.hrdLabelId,
          hrdPhoneDisplay: CAREER_HRD_WHATSAPP.pekanbaruxchange.display,
          summary:
            'Mengembangkan akuisisi tenant, kemitraan komersial, serta program aktivasi komunitas di PekanbaruXchange.',
          responsibilities: [
            'Mengidentifikasi dan bernegosiasi dengan brand kuliner, fesyen, dan gaya hidup nasional maupun lokal untuk memperkaya tenant mix.',
            'Merancang dan mengeksekusi kampanye promosi mal, acara atrium, serta program keterlibatan pengunjung.',
            'Menjaga hubungan komersial yang kuat bersama tenant guna mendukung tingkat okupansi dan kunjungan mal.',
          ],
          qualifications: [
            'Sarjana (S1) Pemasaran, Manajemen Bisnis, atau Ilmu Komunikasi.',
            'Pengalaman minimal 2 tahun di bidang leasing mal, properti komersial, atau pemasaran ritel.',
            'Memiliki kemampuan presentasi, negosiasi, dan pengelolaan relasi bisnis yang kuat.',
          ],
        },
        {
          id: 'chef-de-cuisine',
          title: 'Chef de Cuisine',
          unit: 'fox-hotel',
          department: 'culinary',
          departmentLabel: 'Kuliner & F&B',
          locationLabel: 'Pekanbaru',
          entity: 'FOX HARRIS Hotel Pekanbaru',
          employmentType: 'Penuh Waktu',
          hrdLabel: CAREER_HRD_WHATSAPP['fox-hotel'].hrdLabelId,
          hrdPhoneDisplay: CAREER_HRD_WHATSAPP['fox-hotel'].display,
          summary:
            'Memimpin standar kuliner, inovasi menu musiman, serta eksekusi jamuan di Restoran WTF dan area MICE.',
          responsibilities: [
            'Memimpin tim dapur untuk operasional sarapan prasmanan, santap sepanjang hari, serta acara jamuan korporasi.',
            'Merancang menu nusantara dan internasional kontemporer dengan menjaga mutu bahan, higienitas, dan food cost.',
            'Membina tim kuliner agar konsisten menjaga kualitas penyajian dan kreativitas masakan.',
          ],
          qualifications: [
            'Pengalaman kepemimpinan dapur minimal 4 tahun di hotel bintang 4 atau restoran berkapasitas besar.',
            'Menguasai hidangan Indonesia dan Western serta standar keamanan pangan HACCP.',
            'Unggul dalam kepemimpinan tim, pengendalian stok bahan, dan perencanaan banquet.',
          ],
        },
        {
          id: 'building-engineering-supervisor',
          title: 'Building & Facilities Engineering Supervisor',
          unit: 'pekanbaruxchange',
          department: 'operations',
          departmentLabel: 'Operasional',
          locationLabel: 'Pekanbaru',
          entity: 'PekanbaruXchange',
          employmentType: 'Penuh Waktu',
          hrdLabel: CAREER_HRD_WHATSAPP.pekanbaruxchange.hrdLabelId,
          hrdPhoneDisplay: CAREER_HRD_WHATSAPP.pekanbaruxchange.display,
          summary:
            'Mengawasi pemeliharaan preventif MEP, sistem keselamatan gedung, serta keandalan utilitas Mal PekanbaruXchange.',
          responsibilities: [
            'Mengelola jadwal pemeliharaan preventif untuk sistem HVAC, kelistrikan, perpipaan, proteksi kebakaran, dan lift.',
            'Mengoordinasikan respons teknis cepat demi kelancaran operasional tenant mal serta kesiapan area komersial.',
            'Memastikan kepatuhan keselamatan kerja (K3) dan pengawasan vendor selama proyek perbaikan maupun fit-out tenant.',
          ],
          qualifications: [
            'Diploma atau Sarjana Teknik Mesin, Teknik Elektro, atau Teknik Bangunan.',
            'Pengalaman supervisi minimal 3 tahun di bidang pemeliharaan gedung mal atau properti komersial.',
            'Menguasai troubleshooting MEP, standar keselamatan gedung, serta manajemen energi.',
          ],
        },
      ],
    },
    talentPool: {
      heading: 'Belum menemukan posisi yang sesuai?',
      body: 'Pilih unit penempatan tujuan Anda untuk langsung menghubungi tim HRD terkait melalui WhatsApp guna lamaran umum maupun informasi lowongan mendatang.',
      foxHotelCtaLabel: 'WhatsApp HRD FOX Hotel',
      mallCtaLabel: 'WhatsApp HRD PekanbaruXchange',
      foxHotelDirectMessage:
        'Halo HRD FOX HARRIS Hotel Pekanbaru, saya ingin mengajukan lamaran umum dan menanyakan informasi lowongan kerja di FOX HARRIS Hotel Pekanbaru.',
      mallDirectMessage:
        'Halo HRD PekanbaruXchange, saya ingin mengajukan lamaran umum dan menanyakan informasi lowongan kerja di Mal PekanbaruXchange.',
      generalRoleValue: 'Lamaran Umum',
      disclaimer:
        'Pemberitahuan Rekrutmen: PT Halla Mohana tidak pernah memungut biaya apa pun dari kandidat untuk wawancara, administrasi, maupun perjalanan pada seluruh tahapan seleksi.',
    },
    dialog: {
      overviewTab: 'Detail Posisi',
      applyTab: 'Lamar via WhatsApp',
      responsibilitiesHeading: 'Tanggung Jawab Utama',
      qualificationsHeading: 'Kualifikasi',
      hrdDirectNote: 'WhatsApp HRD Unit',
      chatWhatsappLabel: 'Chat Langsung WhatsApp HRD',
      proceedToApplyLabel: 'Isi Data & Lanjut ke WhatsApp',
      closeLabel: 'Tutup dialog karier',
      formHeading: 'Lamar via WhatsApp HRD',
      unitLabel: 'Unit Tujuan',
      fullNameLabel: 'Nama Lengkap',
      fullNamePlaceholder: 'Nama lengkap Anda',
      emailLabel: 'Alamat Email',
      emailPlaceholder: 'nama@email.com',
      phoneLabel: 'Nomor WhatsApp / Telepon',
      phonePlaceholder: '+62 812 0000 0000',
      positionLabel: 'Posisi yang Dilamar',
      positionPlaceholder: 'Pilih posisi',
      noteLabel: 'Pengantar Singkat',
      notePlaceholder: 'Ceritakan pengalaman relevan dan kesiapan bergabung Anda',
      cvReminderNote:
        'Setelah dikirim, WhatsApp akan terbuka langsung ke nomor HRD unit terkait dengan ringkasan lamaran Anda. Lampirkan CV (PDF) langsung di chat WhatsApp.',
      submitLabel: 'Lanjutkan ke WhatsApp HRD',
      successTitle: 'Mengarahkan ke WhatsApp HRD',
      successBody:
        'Ringkasan lamaran Anda sudah siap di WhatsApp. Silakan kirim pesan dan lampirkan CV Anda langsung di chat HRD.',
      openWhatsappAgainLabel: 'Buka WhatsApp HRD',
      doneLabel: 'Selesai',
    },
  },
}

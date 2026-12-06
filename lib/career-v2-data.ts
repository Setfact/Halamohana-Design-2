import type { HomeLanguage } from '@/lib/home-copy'

export type CareerDepartmentId =
  | 'all'
  | 'operations'
  | 'marketing'
  | 'finance'
  | 'culinary'

export type CareerLocationId = 'all' | 'jakarta' | 'pekanbaru'

export interface CareerJobItem {
  id: string
  title: string
  department: Exclude<CareerDepartmentId, 'all'>
  departmentLabel: string
  location: Exclude<CareerLocationId, 'all'>
  locationLabel: string
  entity: string
  employmentType: string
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
    departmentPlaceholder: string
    locationPlaceholder: string
    searchPlaceholder: string
    searchAriaLabel: string
    resetFiltersLabel: string
    emptyTitle: string
    emptySubtitle: string
    applyCtaLabel: string
    departments: { id: CareerDepartmentId; label: string }[]
    locations: { id: CareerLocationId; label: string }[]
    jobs: CareerJobItem[]
  }
  talentPool: {
    heading: string
    body: string
    ctaLabel: string
    generalRoleValue: string
    disclaimer: string
  }
  dialog: {
    overviewTab: string
    applyTab: string
    responsibilitiesHeading: string
    qualificationsHeading: string
    proceedToApplyLabel: string
    closeLabel: string
    formHeading: string
    fullNameLabel: string
    fullNamePlaceholder: string
    emailLabel: string
    emailPlaceholder: string
    phoneLabel: string
    phonePlaceholder: string
    positionLabel: string
    positionPlaceholder: string
    cvLabel: string
    cvPrompt: string
    cvBrowse: string
    cvHint: string
    noteLabel: string
    notePlaceholder: string
    submitLabel: string
    successTitle: string
    successBody: string
    doneLabel: string
  }
}

export const careerV2Data: Record<HomeLanguage, CareerV2Content> = {
  en: {
    metaTitle: 'Career | PT Halla Mohana',
    metaDescription:
      'Build a meaningful career in hospitality and commercial property development with PT Halla Mohana in Jakarta and Pekanbaru.',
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
        'Join our team across Jakarta and Pekanbaru to build meaningful hospitality and commercial spaces. Stay posted for available and upcoming vacancies.',
    },
    vacancies: {
      heading: 'Open Positions',
      departmentPlaceholder: 'All Departments',
      locationPlaceholder: 'All Locations',
      searchPlaceholder: 'Search position or keyword',
      searchAriaLabel: 'Search open positions',
      resetFiltersLabel: 'Reset filters',
      emptyTitle: 'No matching positions found',
      emptySubtitle:
        'Try adjusting your department, location, or search keyword, or submit a general application below.',
      applyCtaLabel: 'Apply Now',
      departments: [
        { id: 'all', label: 'All Departments' },
        { id: 'operations', label: 'Operations' },
        { id: 'marketing', label: 'Commercial & Marketing' },
        { id: 'finance', label: 'Finance' },
        { id: 'culinary', label: 'Culinary & F&B' },
      ],
      locations: [
        { id: 'all', label: 'All Locations' },
        { id: 'pekanbaru', label: 'Pekanbaru' },
        { id: 'jakarta', label: 'Jakarta' },
      ],
      jobs: [
        {
          id: 'front-office-manager',
          title: 'Front Office Manager',
          department: 'operations',
          departmentLabel: 'Operations',
          location: 'pekanbaru',
          locationLabel: 'Pekanbaru',
          entity: 'FOX Hotel Pekanbaru',
          employmentType: 'Full-time',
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
          department: 'marketing',
          departmentLabel: 'Commercial & Marketing',
          location: 'pekanbaru',
          locationLabel: 'Pekanbaru',
          entity: 'PekanbaruXchange',
          employmentType: 'Full-time',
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
          id: 'fpa-analyst',
          title: 'Financial Planning & Analysis (FP&A) Analyst',
          department: 'finance',
          departmentLabel: 'Finance',
          location: 'jakarta',
          locationLabel: 'Jakarta',
          entity: 'PT Halla Mohana · Head Office',
          employmentType: 'Full-time',
          summary:
            'Deliver management reporting, budgeting, and operational performance insights aligned with TMT Group standards.',
          responsibilities: [
            'Prepare monthly financial performance dashboards, budget variance analysis, and rolling forecasts.',
            'Partner with Pekanbaru hotel and mall finance teams to monitor revenue, capex, and operating efficiency.',
            'Support corporate governance reporting and strategic investment modeling under MahaDasha supervision.',
          ],
          qualifications: [
            'Bachelor degree in Accounting, Finance, or Economics.',
            'Minimum 2 years experience in FP&A, financial reporting, or corporate finance (hospitality/property is a plus).',
            'Advanced financial modeling skills and strong analytical precision.',
          ],
        },
        {
          id: 'chef-de-cuisine',
          title: 'Chef de Cuisine',
          department: 'culinary',
          departmentLabel: 'Culinary & F&B',
          location: 'pekanbaru',
          locationLabel: 'Pekanbaru',
          entity: 'FOX Hotel Pekanbaru',
          employmentType: 'Full-time',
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
          department: 'operations',
          departmentLabel: 'Operations',
          location: 'pekanbaru',
          locationLabel: 'Pekanbaru',
          entity: 'PekanbaruXchange & FOX Hotel',
          employmentType: 'Full-time',
          summary:
            'Oversee preventive MEP maintenance, building safety systems, and energy reliability across our integrated complex.',
          responsibilities: [
            'Manage preventive maintenance schedules for HVAC, electrical, plumbing, fire safety, and elevator systems.',
            'Coordinate rapid technical response supporting uninterrupted mall retail operations and hotel guest comfort.',
            'Ensure workplace safety compliance and vendor supervision during repair or fit-out projects.',
          ],
          qualifications: [
            'Diploma or Bachelor degree in Mechanical, Electrical, or Building Engineering.',
            'Minimum 3 years supervisory experience in hotel, shopping mall, or commercial building maintenance.',
            'Proficient in MEP troubleshooting, safety standards, and energy management.',
          ],
        },
      ],
    },
    talentPool: {
      heading: 'Do not see a matching position yet?',
      body: 'We welcome driven professionals in hospitality, retail leasing, engineering, and corporate functions. Submit your CV to our talent pool for upcoming openings.',
      ctaLabel: 'Submit General Application',
      generalRoleValue: 'General Talent Pool',
      disclaimer:
        'Recruitment Notice: PT Halla Mohana never charges candidates any fee for interviews, administration, or travel at any stage of the recruitment process.',
    },
    dialog: {
      overviewTab: 'Role Details',
      applyTab: 'Application Form',
      responsibilitiesHeading: 'Key Responsibilities',
      qualificationsHeading: 'Qualifications',
      proceedToApplyLabel: 'Proceed to Application',
      closeLabel: 'Close career dialog',
      formHeading: 'Submit Your Application',
      fullNameLabel: 'Full Name',
      fullNamePlaceholder: 'Your full name',
      emailLabel: 'Email Address',
      emailPlaceholder: 'name@email.com',
      phoneLabel: 'Phone Number',
      phonePlaceholder: '+62 812 0000 0000',
      positionLabel: 'Position Applied',
      positionPlaceholder: 'Select a position',
      cvLabel: 'Resume / CV',
      cvPrompt: 'Drag and drop your CV here, or',
      cvBrowse: 'browse file',
      cvHint: 'PDF, DOC, DOCX up to 5 MB',
      noteLabel: 'Brief Introduction',
      notePlaceholder: 'Share relevant experience, availability, or why you would like to join PT Halla Mohana',
      submitLabel: 'Submit Application',
      successTitle: 'Application Received',
      successBody:
        'Thank you for applying to PT Halla Mohana. Our recruitment team will review your profile and reach out to shortlisted candidates.',
      doneLabel: 'Done',
    },
  },
  id: {
    metaTitle: 'Karier | PT Halla Mohana',
    metaDescription:
      'Bangun karier bermakna di bidang perhotelan dan pengembangan properti komersial bersama PT Halla Mohana di Jakarta dan Pekanbaru.',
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
        'Bergabunglah bersama tim kami di Jakarta dan Pekanbaru untuk menghadirkan ruang perhotelan serta properti komersial modern. Pantau terus lowongan yang tersedia maupun peluang mendatang.',
    },
    vacancies: {
      heading: 'Lowongan Tersedia',
      departmentPlaceholder: 'Semua Departemen',
      locationPlaceholder: 'Semua Lokasi',
      searchPlaceholder: 'Cari posisi atau kata kunci',
      searchAriaLabel: 'Cari lowongan tersedia',
      resetFiltersLabel: 'Reset filter',
      emptyTitle: 'Belum ada posisi yang sesuai',
      emptySubtitle:
        'Coba ubah filter departemen, lokasi, atau kata kunci pencarian, atau kirimkan lamaran umum di bawah ini.',
      applyCtaLabel: 'Lamar Sekarang',
      departments: [
        { id: 'all', label: 'Semua Departemen' },
        { id: 'operations', label: 'Operasional' },
        { id: 'marketing', label: 'Komersial & Pemasaran' },
        { id: 'finance', label: 'Keuangan' },
        { id: 'culinary', label: 'Kuliner & F&B' },
      ],
      locations: [
        { id: 'all', label: 'Semua Lokasi' },
        { id: 'pekanbaru', label: 'Pekanbaru' },
        { id: 'jakarta', label: 'Jakarta' },
      ],
      jobs: [
        {
          id: 'front-office-manager',
          title: 'Front Office Manager',
          department: 'operations',
          departmentLabel: 'Operasional',
          location: 'pekanbaru',
          locationLabel: 'Pekanbaru',
          entity: 'FOX Hotel Pekanbaru',
          employmentType: 'Penuh Waktu',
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
          department: 'marketing',
          departmentLabel: 'Komersial & Pemasaran',
          location: 'pekanbaru',
          locationLabel: 'Pekanbaru',
          entity: 'PekanbaruXchange',
          employmentType: 'Penuh Waktu',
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
          id: 'fpa-analyst',
          title: 'Financial Planning & Analysis (FP&A) Analyst',
          department: 'finance',
          departmentLabel: 'Keuangan',
          location: 'jakarta',
          locationLabel: 'Jakarta',
          entity: 'PT Halla Mohana · Kantor Pusat',
          employmentType: 'Penuh Waktu',
          summary:
            'Menyusun laporan manajemen, penganggaran, dan analisis kinerja operasional sesuai standar Grup TMT.',
          responsibilities: [
            'Menyusun dashboard kinerja keuangan bulanan, analisis varians anggaran, serta proyeksi berkala.',
            'Berkolaborasi dengan tim keuangan hotel dan mal di Pekanbaru untuk memantau pendapatan, capex, dan efisiensi biaya.',
            'Mendukung pelaporan tata kelola korporasi dan pemodelan investasi di bawah supervisi MahaDasha.',
          ],
          qualifications: [
            'Sarjana (S1) Akuntansi, Keuangan, atau Ilmu Ekonomi.',
            'Pengalaman minimal 2 tahun di bidang FP&A, pelaporan keuangan, atau keuangan korporasi.',
            'Mahir dalam pemodelan keuangan dengan ketelitian analitis yang tinggi.',
          ],
        },
        {
          id: 'chef-de-cuisine',
          title: 'Chef de Cuisine',
          department: 'culinary',
          departmentLabel: 'Kuliner & F&B',
          location: 'pekanbaru',
          locationLabel: 'Pekanbaru',
          entity: 'FOX Hotel Pekanbaru',
          employmentType: 'Penuh Waktu',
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
          department: 'operations',
          departmentLabel: 'Operasional',
          location: 'pekanbaru',
          locationLabel: 'Pekanbaru',
          entity: 'PekanbaruXchange & FOX Hotel',
          employmentType: 'Penuh Waktu',
          summary:
            'Mengawasi pemeliharaan preventif MEP, sistem keselamatan gedung, serta keandalan utilitas kawasan terpadu.',
          responsibilities: [
            'Mengelola jadwal pemeliharaan preventif untuk sistem HVAC, kelistrikan, perpipaan, proteksi kebakaran, dan lift.',
            'Mengoordinasikan respons teknis cepat demi kelancaran operasional tenant mal serta kenyamanan tamu hotel.',
            'Memastikan kepatuhan keselamatan kerja (K3) dan pengawasan vendor selama proyek perbaikan maupun fit-out.',
          ],
          qualifications: [
            'Diploma atau Sarjana Teknik Mesin, Teknik Elektro, atau Teknik Bangunan.',
            'Pengalaman supervisi minimal 3 tahun di bidang pemeliharaan gedung hotel, mal, atau properti komersial.',
            'Menguasai troubleshooting MEP, standar keselamatan gedung, serta manajemen energi.',
          ],
        },
      ],
    },
    talentPool: {
      heading: 'Belum menemukan posisi yang sesuai?',
      body: 'Kami selalu terbuka bagi profesional berdedikasi di bidang perhotelan, leasing ritel, teknik bangunan, maupun fungsi korporasi. Kirimkan CV Anda ke talent pool kami untuk peluang mendatang.',
      ctaLabel: 'Kirim Lamaran Umum',
      generalRoleValue: 'Talent Pool Umum',
      disclaimer:
        'Pemberitahuan Rekrutmen: PT Halla Mohana tidak pernah memungut biaya apa pun dari kandidat untuk wawancara, administrasi, maupun perjalanan pada seluruh tahapan seleksi.',
    },
    dialog: {
      overviewTab: 'Detail Posisi',
      applyTab: 'Formulir Lamaran',
      responsibilitiesHeading: 'Tanggung Jawab Utama',
      qualificationsHeading: 'Kualifikasi',
      proceedToApplyLabel: 'Lanjut ke Formulir Lamaran',
      closeLabel: 'Tutup dialog karier',
      formHeading: 'Kirim Lamaran Anda',
      fullNameLabel: 'Nama Lengkap',
      fullNamePlaceholder: 'Nama lengkap Anda',
      emailLabel: 'Alamat Email',
      emailPlaceholder: 'nama@email.com',
      phoneLabel: 'Nomor Telepon',
      phonePlaceholder: '+62 812 0000 0000',
      positionLabel: 'Posisi yang Dilamar',
      positionPlaceholder: 'Pilih posisi',
      cvLabel: 'Resume / CV',
      cvPrompt: 'Tarik dan lepas file CV di sini, atau',
      cvBrowse: 'pilih file',
      cvHint: 'PDF, DOC, DOCX maksimal 5 MB',
      noteLabel: 'Pengantar Singkat',
      notePlaceholder: 'Ceritakan pengalaman relevan, kesiapan bergabung, atau motivasi Anda melamar ke PT Halla Mohana',
      submitLabel: 'Kirim Lamaran',
      successTitle: 'Lamaran Diterima',
      successBody:
        'Terima kasih telah melamar di PT Halla Mohana. Tim rekrutmen kami akan meninjau profil Anda dan menghubungi kandidat yang memenuhi kualifikasi.',
      doneLabel: 'Selesai',
    },
  },
}

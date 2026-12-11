'use client'

import { useState, useEffect, useCallback } from 'react'
import type {
  GeneralConfig,
  UserProfile,
  AdminUser,
  AdminRole,
  ActivityLog,
  PageAdminItem,
  MediaImage,
  MediaDocument,
  BannerItem,
  NewsItem,
  CorporateInfoItem,
  ProjectItem,
  ContactUsItem,
  GalleryItem,
  CareerItem,
  CareerApplicant,
  CMSBackupPayload,
  CMSModuleName,
  RolePermission,
} from './cms-types'

export const STORAGE_KEY_PREFIX = 'hm_cms_v2_'
const CMS_SYNC_EVENT = 'hm-cms-v2-sync'

export const ALL_CMS_KEYS = [
  'general_config',
  'user_profile',
  'admin_users',
  'admin_roles',
  'active_role_name',
  'activity_logs',
  'pages',
  'media_images',
  'media_documents',
  'banners',
  'news',
  'corporate_info',
  'projects',
  'contact_us',
  'gallery',
  'careers',
  'applicants',
] as const

// Curated built-in verified public image library for instant picker access
export const BUILTIN_PUBLIC_IMAGES: { name: string; url: string; group: string }[] = [
  { name: 'PT Halla Mohana Logo (Color)', url: '/images/logo/logo.png', group: 'Brand' },
  { name: 'PT Halla Mohana Logo (Dark BG)', url: '/images/logo/logo-dark-bg.png', group: 'Brand' },
  { name: 'PekanbaruXchange Logo', url: '/images/mall/px-logo.png', group: 'Brand' },
  { name: 'TMT & MahaDasha Company Structure', url: '/images/governance/company-structure-mahadasha.jpg', group: 'Governance' },
  { name: 'FOX Hotel Modern Lobby', url: '/images/New-Asset/Hotel/Lobby.png', group: 'FOX Hotel' },
  { name: 'FOX Hotel Infinity Pool', url: '/images/New-Asset/Hotel/Pool.png', group: 'FOX Hotel' },
  { name: 'FOX Hotel Deluxe Room', url: '/images/New-Asset/Hotel/Deluxe.png', group: 'FOX Hotel' },
  { name: 'FOX Hotel Deluxe Twin', url: '/images/New-Asset/Hotel/Deluxe%20-%20Twin.png', group: 'FOX Hotel' },
  { name: 'FOX Hotel Restaurant', url: '/images/New-Asset/Hotel/Restaurant%201.png', group: 'FOX Hotel' },
  { name: 'FOX Hotel Facade Landscape', url: '/images/hotel/overview-facade-landscape.jpg', group: 'FOX Hotel' },
  { name: 'FOX Hotel Ballroom', url: '/images/hotel/ballroom-orange-fox.jpg', group: 'FOX Hotel' },
  { name: 'FOX Hotel Meeting Boardroom', url: '/images/hotel/meeting-boardroom.jpg', group: 'FOX Hotel' },
  { name: 'PekanbaruXchange Facade', url: '/images/New-Asset/Mall%20Photo/PX%20MALL.png', group: 'PekanbaruXchange' },
  { name: 'PekanbaruXchange Atrium', url: '/images/New-Asset/Mall%20Photo/ATRIUM.png', group: 'PekanbaruXchange' },
  { name: 'PekanbaruXchange Cinema XXI', url: '/images/New-Asset/Mall%20Photo/XXI%201.png', group: 'PekanbaruXchange' },
  { name: 'PekanbaruXchange Alfresco', url: '/images/mall/alfresco-dining.jpg', group: 'PekanbaruXchange' },
  { name: 'PekanbaruXchange Integrated Facade', url: '/images/mall/px-facade-integrated.jpg', group: 'PekanbaruXchange' },
  { name: 'News — Whistle Blowing System', url: '/images/news/news-wbs-governance.jpg', group: 'News' },
  { name: 'News — PX Alfresco Launch', url: '/images/news/news-px-alfresco-launch.jpg', group: 'News' },
  { name: 'News — FOX Culinary Award', url: '/images/news/news-fox-culinary-award.jpg', group: 'News' },
  { name: 'Career Hero Team', url: '/images/career/career-hero-team.jpg', group: 'People' },
]

// ==================== CLEAN INITIAL DATASETS (ZERO 404s, 100% ALIGNED WITH LIVE SITE) ====================

export const initialGeneralConfig: GeneralConfig = {
  status: 'active',
  maintenanceMessage:
    'Website PT Halla Mohana sedang dalam pemeliharaan terjadwal. Untuk keperluan mendesak, hubungi tim kami melalui WhatsApp atau email resmi.',
  logo: '/images/logo/logo.png',
  footerLogo: '/images/logo/logo.png',
  companyStructureImage: '/images/governance/company-structure-mahadasha.jpg',
  copyright: '© Copyright 2026 PT Halla Mohana. All Rights Reserved.',
  checkIpLogin: false,
  allowedIps: ['127.0.0.1', '192.168.1.100', '10.0.4.15'],
  officeInfo: {
    address: 'Gedung TMT 1, 1st Floor, Jl. Cilandak KKO No. 1, Jakarta 12560, Indonesia',
    phone: '+62-21-2997-6700',
    fax: '+62-21-2997-6708',
  },
  sideOfficeInfo: {
    address: 'Jl. Riau No. 147, Pekanbaru, Riau 28292, Indonesia',
    phone: '+62 761 741 5999',
    fax: '+62 761 741 5000',
  },
  whatsappContacts: {
    corporate: '6281176006700',
    corporateDisplay: '+62 811-7600-6700',
    foxHotel: '6281176005999',
    foxHotelDisplay: '+62 811-7600-5999',
    pekanbaruXchange: '6281176005000',
    pekanbaruXchangeDisplay: '+62 811-7600-5000',
  },
  autoSendEmail: {
    sendContactUs: 'info@hallamohana.co.id',
    sendCareerApplicationTo: 'hrd@hallamohana.co.id',
  },
}

export const initialUserProfile: UserProfile = {
  id: 'usr-1',
  fullName: 'Calvin Umboh',
  email: 'calvin@hallamohana.co.id',
  role: 'Super Administrator',
  avatar: '/images/governance/director-utama.svg',
  phone: '+62 812 3456 7890',
  bio: 'Lead Platform Architect & Content Administrator at PT Halla Mohana.',
}

export const initialAdminUsers: AdminUser[] = [
  {
    id: 'usr-1',
    name: 'Calvin Umboh',
    email: 'calvin@hallamohana.co.id',
    role: 'Super Administrator',
    status: 'active',
    lastLogin: '2026-12-11 08:15',
    createdAt: '2025-01-10',
  },
  {
    id: 'usr-2',
    name: 'Amanda Rahmawati',
    email: 'amanda@hallamohana.co.id',
    role: 'Editor & Marketing',
    status: 'active',
    lastLogin: '2026-12-10 16:42',
    createdAt: '2025-03-14',
  },
  {
    id: 'usr-3',
    name: 'Budi Santoso',
    email: 'budi.hr@hallamohana.co.id',
    role: 'HR Specialist',
    status: 'active',
    lastLogin: '2026-12-10 11:20',
    createdAt: '2025-05-20',
  },
  {
    id: 'usr-4',
    name: 'Denny Kusuma',
    email: 'denny.viewer@hallamohana.co.id',
    role: 'Viewer',
    status: 'active',
    lastLogin: '2026-12-09 09:12',
    createdAt: '2025-08-01',
  },
]

export const initialRoles: AdminRole[] = [
  {
    id: 'role-1',
    name: 'Super Administrator',
    description: 'Full unconstrained privileges across all website modules, WhatsApp routing, and CMS settings.',
    userCount: 1,
    permissions: [
      { module: 'General Config', canView: true, canCreate: true, canEdit: true, canDelete: true, canToggleVisibility: true },
      { module: 'User Management', canView: true, canCreate: true, canEdit: true, canDelete: true, canToggleVisibility: true },
      { module: 'Page Navigation', canView: true, canCreate: true, canEdit: true, canDelete: true, canToggleVisibility: true },
      { module: 'Media Library', canView: true, canCreate: true, canEdit: true, canDelete: true, canToggleVisibility: true },
      { module: 'Banners', canView: true, canCreate: true, canEdit: true, canDelete: true, canToggleVisibility: true },
      { module: 'News & Media', canView: true, canCreate: true, canEdit: true, canDelete: true, canToggleVisibility: true },
      { module: 'Corporate Info', canView: true, canCreate: true, canEdit: true, canDelete: true, canToggleVisibility: true },
      { module: 'Manage Project', canView: true, canCreate: true, canEdit: true, canDelete: true, canToggleVisibility: true },
      { module: 'Contact Inquiries', canView: true, canCreate: true, canEdit: true, canDelete: true, canToggleVisibility: true },
      { module: 'Gallery', canView: true, canCreate: true, canEdit: true, canDelete: true, canToggleVisibility: true },
      { module: 'Careers', canView: true, canCreate: true, canEdit: true, canDelete: true, canToggleVisibility: true },
    ],
  },
  {
    id: 'role-2',
    name: 'Editor & Marketing',
    description: 'Can manage and publish news, banners, media, corporate info, gallery, and projects.',
    userCount: 1,
    permissions: [
      { module: 'General Config', canView: true, canCreate: false, canEdit: false, canDelete: false, canToggleVisibility: false },
      { module: 'User Management', canView: false, canCreate: false, canEdit: false, canDelete: false, canToggleVisibility: false },
      { module: 'Page Navigation', canView: true, canCreate: false, canEdit: true, canDelete: false, canToggleVisibility: true },
      { module: 'Media Library', canView: true, canCreate: true, canEdit: true, canDelete: true, canToggleVisibility: true },
      { module: 'Banners', canView: true, canCreate: true, canEdit: true, canDelete: false, canToggleVisibility: true },
      { module: 'News & Media', canView: true, canCreate: true, canEdit: true, canDelete: true, canToggleVisibility: true },
      { module: 'Corporate Info', canView: true, canCreate: true, canEdit: true, canDelete: false, canToggleVisibility: true },
      { module: 'Manage Project', canView: true, canCreate: true, canEdit: true, canDelete: false, canToggleVisibility: true },
      { module: 'Contact Inquiries', canView: true, canCreate: false, canEdit: true, canDelete: false, canToggleVisibility: true },
      { module: 'Gallery', canView: true, canCreate: true, canEdit: true, canDelete: true, canToggleVisibility: true },
      { module: 'Careers', canView: true, canCreate: false, canEdit: false, canDelete: false, canToggleVisibility: false },
    ],
  },
  {
    id: 'role-3',
    name: 'HR Specialist',
    description: 'Dedicated recruitment role for FOX HARRIS Hotel Pekanbaru and PekanbaruXchange vacancies & applicants.',
    userCount: 1,
    permissions: [
      { module: 'General Config', canView: true, canCreate: false, canEdit: false, canDelete: false, canToggleVisibility: false },
      { module: 'User Management', canView: false, canCreate: false, canEdit: false, canDelete: false, canToggleVisibility: false },
      { module: 'Page Navigation', canView: false, canCreate: false, canEdit: false, canDelete: false, canToggleVisibility: false },
      { module: 'Media Library', canView: true, canCreate: true, canEdit: false, canDelete: false, canToggleVisibility: false },
      { module: 'Banners', canView: false, canCreate: false, canEdit: false, canDelete: false, canToggleVisibility: false },
      { module: 'News & Media', canView: true, canCreate: false, canEdit: false, canDelete: false, canToggleVisibility: false },
      { module: 'Corporate Info', canView: false, canCreate: false, canEdit: false, canDelete: false, canToggleVisibility: false },
      { module: 'Manage Project', canView: false, canCreate: false, canEdit: false, canDelete: false, canToggleVisibility: false },
      { module: 'Contact Inquiries', canView: false, canCreate: false, canEdit: false, canDelete: false, canToggleVisibility: false },
      { module: 'Gallery', canView: false, canCreate: false, canEdit: false, canDelete: false, canToggleVisibility: false },
      { module: 'Careers', canView: true, canCreate: true, canEdit: true, canDelete: true, canToggleVisibility: true },
    ],
  },
  {
    id: 'role-4',
    name: 'Viewer',
    description: 'Read-only access across content modules for auditing and stakeholder preview.',
    userCount: 1,
    permissions: [
      { module: 'General Config', canView: true, canCreate: false, canEdit: false, canDelete: false, canToggleVisibility: false },
      { module: 'User Management', canView: true, canCreate: false, canEdit: false, canDelete: false, canToggleVisibility: false },
      { module: 'Page Navigation', canView: true, canCreate: false, canEdit: false, canDelete: false, canToggleVisibility: false },
      { module: 'Media Library', canView: true, canCreate: false, canEdit: false, canDelete: false, canToggleVisibility: false },
      { module: 'Banners', canView: true, canCreate: false, canEdit: false, canDelete: false, canToggleVisibility: false },
      { module: 'News & Media', canView: true, canCreate: false, canEdit: false, canDelete: false, canToggleVisibility: false },
      { module: 'Corporate Info', canView: true, canCreate: false, canEdit: false, canDelete: false, canToggleVisibility: false },
      { module: 'Manage Project', canView: true, canCreate: false, canEdit: false, canDelete: false, canToggleVisibility: false },
      { module: 'Contact Inquiries', canView: true, canCreate: false, canEdit: false, canDelete: false, canToggleVisibility: false },
      { module: 'Gallery', canView: true, canCreate: false, canEdit: false, canDelete: false, canToggleVisibility: false },
      { module: 'Careers', canView: true, canCreate: false, canEdit: false, canDelete: false, canToggleVisibility: false },
    ],
  },
]

export const initialActivityLogs: ActivityLog[] = [
  {
    id: 'log-1',
    userId: 'usr-1',
    userName: 'Calvin Umboh',
    action: 'Updated WhatsApp HRD & Corporate Routing',
    module: 'General Config',
    ipAddress: '127.0.0.1',
    timestamp: '2026-12-11 20:20',
    status: 'success',
    details: 'Configured separate HRD WhatsApp contacts for FOX Hotel and PekanbaruXchange.',
  },
  {
    id: 'log-2',
    userId: 'usr-1',
    userName: 'Calvin Umboh',
    action: 'Updated Company Structure Chart',
    module: 'General Config',
    ipAddress: '127.0.0.1',
    timestamp: '2026-12-11 20:08',
    status: 'success',
    details: 'Set official TMT Group & MahaDasha organizational structure chart image.',
  },
  {
    id: 'log-3',
    userId: 'usr-2',
    userName: 'Amanda Rahmawati',
    action: 'Published News Article',
    module: 'News & Media',
    ipAddress: '192.168.1.100',
    timestamp: '2026-12-10 15:40',
    status: 'success',
    details: 'Verified "Whistle Blowing System" corporate governance notice.',
  },
  {
    id: 'log-4',
    userId: 'usr-3',
    userName: 'Budi Santoso',
    action: 'Updated Career Units',
    module: 'Careers',
    ipAddress: '10.0.4.15',
    timestamp: '2026-12-10 10:25',
    status: 'success',
    details: 'Aligned open positions strictly to FOX HARRIS Hotel Pekanbaru and PekanbaruXchange.',
  },
]

export const initialPages: PageAdminItem[] = [
  { id: 'page-1', no: 1, title: 'Home', titleId: 'Beranda', navigation: '/', createdTime: '2025-01-01', updated: '2026-12-11', visibility: true, order: 1 },
  { id: 'page-2', no: 2, title: 'About', titleId: 'Tentang', navigation: '/about', createdTime: '2025-01-01', updated: '2026-12-11', visibility: true, order: 2 },
  { id: 'page-3', no: 3, title: 'Properties', titleId: 'Properti', navigation: '/properties', createdTime: '2025-01-01', updated: '2026-12-11', visibility: true, order: 3 },
  { id: 'page-4', no: 4, title: 'Gallery', titleId: 'Galeri', navigation: '/gallery', createdTime: '2025-01-01', updated: '2026-12-11', visibility: true, order: 4 },
  { id: 'page-5', no: 5, title: 'News', titleId: 'Berita', navigation: '/news', createdTime: '2025-01-01', updated: '2026-12-11', visibility: true, order: 5 },
  { id: 'page-6', no: 6, title: 'Career', titleId: 'Karier', navigation: '/career', createdTime: '2025-01-01', updated: '2026-12-11', visibility: true, order: 6 },
]

export const initialMediaImages: MediaImage[] = [
  {
    id: 'img-1',
    name: 'logo.png',
    directory: '/images/logo/',
    url: '/images/logo/logo.png',
    size: '42 KB',
    dimensions: '600x567',
    uploadedBy: 'Calvin Umboh',
    uploadedAt: '2026-12-01 10:15',
    connectedToCarousel: false,
  },
  {
    id: 'img-2',
    name: 'company-structure-mahadasha.jpg',
    directory: '/images/governance/',
    url: '/images/governance/company-structure-mahadasha.jpg',
    size: '714 KB',
    dimensions: '4182x2480',
    uploadedBy: 'Calvin Umboh',
    uploadedAt: '2026-12-11 20:06',
    connectedToCarousel: false,
  },
  {
    id: 'img-3',
    name: 'Lobby.png',
    directory: '/images/New-Asset/Hotel/',
    url: '/images/New-Asset/Hotel/Lobby.png',
    size: '1.6 MB',
    dimensions: '1920x1280',
    uploadedBy: 'Amanda Rahmawati',
    uploadedAt: '2026-12-05 14:20',
    connectedToCarousel: true,
  },
  {
    id: 'img-4',
    name: 'ATRIUM.png',
    directory: '/images/New-Asset/Mall Photo/',
    url: '/images/New-Asset/Mall%20Photo/ATRIUM.png',
    size: '1.8 MB',
    dimensions: '1920x1280',
    uploadedBy: 'Amanda Rahmawati',
    uploadedAt: '2026-12-05 14:35',
    connectedToCarousel: true,
  },
  {
    id: 'img-5',
    name: 'overview-facade-landscape.jpg',
    directory: '/images/hotel/',
    url: '/images/hotel/overview-facade-landscape.jpg',
    size: '1.9 MB',
    dimensions: '2560x1440',
    uploadedBy: 'Calvin Umboh',
    uploadedAt: '2026-12-01 08:00',
    connectedToCarousel: true,
  },
  {
    id: 'img-6',
    name: 'Pool.png',
    directory: '/images/New-Asset/Hotel/',
    url: '/images/New-Asset/Hotel/Pool.png',
    size: '1.3 MB',
    dimensions: '1920x1280',
    uploadedBy: 'Amanda Rahmawati',
    uploadedAt: '2026-12-06 09:30',
    connectedToCarousel: true,
  },
]

export const initialMediaDocuments: MediaDocument[] = [
  {
    id: 'doc-1',
    name: 'PT_Halla_Mohana_Code_of_Business_Conduct.pdf',
    directory: '/docs/governance/',
    url: '/about#code-of-ethics',
    size: '1.2 MB',
    fileType: 'PDF Document',
    uploadedBy: 'Calvin Umboh',
    uploadedAt: '2026-11-12 11:20',
    downloadCount: 89,
  },
  {
    id: 'doc-2',
    name: 'Whistle_Blowing_System_Policy_TMT_MahaDasha.pdf',
    directory: '/docs/governance/',
    url: '/news/whistle-blowing-system',
    size: '1.1 MB',
    fileType: 'PDF Document',
    uploadedBy: 'Calvin Umboh',
    uploadedAt: '2026-11-18 16:00',
    downloadCount: 142,
  },
  {
    id: 'doc-3',
    name: 'PekanbaruXchange_Retail_Leasing_Fact_Sheet_2026.pdf',
    directory: '/docs/commercial/',
    url: '/properties#pekanbaruxchange',
    size: '2.4 MB',
    fileType: 'PDF Document',
    uploadedBy: 'Amanda Rahmawati',
    uploadedAt: '2026-12-02 09:40',
    downloadCount: 67,
  },
]

export const initialBanners: BannerItem[] = [
  {
    id: 'bnr-1',
    title: 'Kawasan Terpadu Jl. Riau No. 147',
    subtitle: 'Uniting contemporary business hospitality, urban lifestyle retail, and family spaces in Pekanbaru.',
    mediaType: 'image',
    mediaUrl: '/images/hotel/overview-facade-landscape.jpg',
    targetUrl: '/properties',
    ctaText: 'View Properties',
    order: 1,
    visibility: true,
    createdTime: '2025-01-10',
    updated: '2026-12-10',
  },
  {
    id: 'bnr-2',
    title: 'FOX HARRIS Hotel Pekanbaru',
    subtitle: 'Four-star modern business hotel with 225 rooms, ballroom MICE venues, and rooftop infinity pool.',
    mediaType: 'image',
    mediaUrl: '/images/New-Asset/Hotel/Lobby.png',
    targetUrl: '/properties#fox-hotel',
    ctaText: 'Explore FOX Hotel',
    order: 2,
    visibility: true,
    createdTime: '2025-01-10',
    updated: '2026-12-10',
  },
  {
    id: 'bnr-3',
    title: 'PekanbaruXchange',
    subtitle: 'Vibrant urban lifestyle mall seamlessly connected with FOX HARRIS Hotel Pekanbaru.',
    mediaType: 'image',
    mediaUrl: '/images/New-Asset/Mall%20Photo/ATRIUM.png',
    targetUrl: '/properties#pekanbaruxchange',
    ctaText: 'Explore PekanbaruXchange',
    order: 3,
    visibility: true,
    createdTime: '2025-01-10',
    updated: '2026-12-10',
  },
]

export const initialNews: NewsItem[] = [
  {
    id: 'news-1',
    no: 1,
    title: 'Whistle Blowing System',
    url: 'whistle-blowing-system',
    category: 'corporate',
    location: 'Jakarta',
    date: '2022-12-02',
    excerpt: 'PT Halla Mohana upholds ethical business governance under TMT Group and MahaDasha through a confidential Whistle Blowing System.',
    description:
      '<p>PT Halla Mohana is committed to conducting business professionally and ethically in accordance with the corporate culture and Code of Ethics of <strong>Tiara Marga Trakindo (TMT) Group</strong> and <strong>MahaDasha</strong>.</p><p>Our Whistle Blowing System provides a secure, independent, and confidential channel for employees, tenants, vendors, and stakeholders to report suspected violations of law, policy, or business conduct.</p>',
    thumbnail: '/images/news/news-wbs-governance.jpg',
    createTime: '2022-12-02',
    updated: '2026-12-01',
    visibility: true,
    author: 'Corporate Secretary',
  },
  {
    id: 'news-2',
    no: 2,
    title: 'PekanbaruXchange Expands Lifestyle Dining & Alfresco Experience',
    url: 'pekanbaruxchange-alfresco-lifestyle',
    category: 'pekanbaruxchange',
    location: 'Pekanbaru',
    date: '2025-06-18',
    excerpt: 'New national culinary anchors, alfresco promenade dining, and Cinema XXI solidify PekanbaruXchange as Pekanbaru’s preferred urban lifestyle hub.',
    description:
      '<p><strong>PekanbaruXchange</strong> continues to elevate urban retail and family dining along Jalan Riau No. 147 with an expanded tenant mix featuring Cinema XXI, J.CO, Wingstop, Fruit City, and dedicated outdoor alfresco spaces.</p>',
    thumbnail: '/images/news/news-px-alfresco-launch.jpg',
    createTime: '2025-06-18',
    updated: '2026-10-12',
    visibility: true,
    author: 'Mall Marketing & Leasing',
  },
  {
    id: 'news-3',
    no: 3,
    title: 'FOX HARRIS Hotel Pekanbaru Celebrates Hospitality & Culinary Excellence',
    url: 'fox-hotel-hospitality-recognition',
    category: 'fox-hotel',
    location: 'Pekanbaru',
    date: '2025-09-10',
    excerpt: 'Our 225-room hotel team continues setting regional service and culinary benchmarks for corporate MICE guests and business travelers.',
    description:
      '<p><strong>FOX HARRIS Hotel Pekanbaru</strong> achieved new milestones in guest satisfaction, culinary presentation at WTF Restaurant, and corporate MICE hospitality across Riau.</p>',
    thumbnail: '/images/news/news-fox-culinary-award.jpg',
    createTime: '2025-09-10',
    updated: '2026-10-20',
    visibility: true,
    author: 'Hospitality Communications',
  },
]

export const initialCorporateInfo: CorporateInfoItem[] = [
  {
    id: 'corp-1',
    no: 1,
    date: '2026-01-15',
    title: 'Annual General Meeting of Shareholders 2025 Notice',
    url: 'agm-notice-2025',
    createTime: '2026-01-15',
    updated: '2026-01-15',
    visibility: true,
    category: 'Shareholder Announcement',
    description: 'Pemberitahuan Rapat Umum Pemegang Saham Tahunan PT Halla Mohana Tahun Buku 2025.',
  },
  {
    id: 'corp-2',
    no: 2,
    date: '2025-11-10',
    title: 'Good Corporate Governance (GCG) Implementation Report',
    url: 'gcg-report-2025',
    createTime: '2025-11-10',
    updated: '2025-11-10',
    visibility: true,
    category: 'Governance & Compliance',
    description: 'Laporan komprehensif kepatuhan dan implementasi GCG (TARIF) di seluruh unit bisnis.',
  },
  {
    id: 'corp-3',
    no: 3,
    date: '2025-07-01',
    title: 'Board Resolution on Energy Efficiency & Sustainable Operations',
    url: 'sustainability-roadmap-resolution',
    createTime: '2025-07-01',
    updated: '2025-07-01',
    visibility: true,
    category: 'Board Resolution',
    description: 'Keputusan Direksi terkait efisiensi energi dan pengelolaan gedung ramah lingkungan di kompleks terpadu Pekanbaru.',
  },
]

export const initialProjects: ProjectItem[] = [
  {
    id: 'proj-1',
    no: 1,
    slug: 'fox-hotel',
    title: 'FOX HARRIS Hotel Pekanbaru',
    category: 'Hotel',
    location: 'Jl. Riau No. 147, Pekanbaru, Riau',
    image: '/images/New-Asset/Hotel/Lobby.png',
    createTime: '2024-01-10',
    updated: '2026-12-10',
    visibility: true,
    description:
      'Contemporary 4-star business hotel featuring 225 rooms, grand ballroom & MICE facilities, WTF Restaurant, and rooftop infinity sky pool.',
  },
  {
    id: 'proj-2',
    no: 2,
    slug: 'pekanbaruxchange',
    title: 'PekanbaruXchange',
    category: 'Mall & Retail',
    location: 'Jl. Riau No. 147, Pekanbaru, Riau',
    image: '/images/New-Asset/Mall%20Photo/PX%20MALL.png',
    createTime: '2024-02-14',
    updated: '2026-12-10',
    visibility: true,
    description:
      'Modern lifestyle shopping mall seamlessly connected with FOX HARRIS Hotel Pekanbaru, anchored by Cinema XXI, national F&B brands, and family entertainment.',
  },
]

export const initialContactUs: ContactUsItem[] = [
  {
    id: 'msg-1',
    no: 1,
    fullName: 'Robert Tan',
    company: 'Sumatra Equity Partners',
    topic: 'corporate',
    phone: '+62 811 9876 543',
    email: 'robert.tan@investments.sg',
    subject: 'Corporate Partnership Inquiry',
    message: 'We represent a regional investment group interested in strategic hospitality collaborations with PT Halla Mohana.',
    createTime: '2026-12-10 14:32',
    visibility: false, // unread
  },
  {
    id: 'msg-2',
    no: 2,
    fullName: 'Siti Sarah',
    company: 'Riau Corporate Events',
    topic: 'hospitality',
    phone: '+62 812 4455 6677',
    email: 'siti.sarah@eventorganizer.id',
    subject: 'FOX Hotel Pekanbaru MICE & Group Booking',
    message: 'Requesting quotation and ballroom layout for an annual corporate summit for 350 attendees in Q1 2027.',
    createTime: '2026-12-09 10:15',
    visibility: true, // read
  },
  {
    id: 'msg-3',
    no: 3,
    fullName: 'David Wijaya',
    company: 'Kopi Nusantara Group',
    topic: 'leasing',
    phone: '+62 813 7788 9900',
    email: 'david@retailbrands.com',
    subject: 'PekanbaruXchange Retail Leasing Inquiry',
    message: 'Inquiring availability of ground floor F&B retail space at PekanbaruXchange for our specialty coffee flagship outlet.',
    createTime: '2026-12-08 16:50',
    visibility: true,
  },
]

export const initialGallery: GalleryItem[] = [
  {
    id: 'gal-1',
    no: 1,
    fullName: 'PT Halla Mohana Media',
    phone: '+62 761 741 5999',
    email: 'info@hallamohana.co.id',
    title: 'FOX HARRIS Hotel — Rooftop Infinity Sky Pool',
    image: '/images/New-Asset/Hotel/Pool.png',
    category: 'fox-hotel',
    createTime: '2026-11-10',
    visibility: true,
  },
  {
    id: 'gal-2',
    no: 2,
    fullName: 'PT Halla Mohana Media',
    phone: '+62 761 741 5000',
    email: 'info@hallamohana.co.id',
    title: 'PekanbaruXchange — Main Illuminated Atrium',
    image: '/images/New-Asset/Mall%20Photo/ATRIUM.png',
    category: 'pekanbaruxchange',
    createTime: '2026-11-15',
    visibility: true,
  },
  {
    id: 'gal-3',
    no: 3,
    fullName: 'PT Halla Mohana Media',
    phone: '+62 761 741 5999',
    email: 'info@hallamohana.co.id',
    title: 'FOX HARRIS Hotel — Deluxe Room Interior',
    image: '/images/New-Asset/Hotel/Deluxe.png',
    category: 'fox-hotel',
    createTime: '2026-11-22',
    visibility: true,
  },
  {
    id: 'gal-4',
    no: 4,
    fullName: 'PT Halla Mohana Media',
    phone: '+62 761 741 5000',
    email: 'info@hallamohana.co.id',
    title: 'PekanbaruXchange — Cinema XXI Lounge',
    image: '/images/New-Asset/Mall%20Photo/XXI%201.png',
    category: 'pekanbaruxchange',
    createTime: '2026-11-25',
    visibility: true,
  },
  {
    id: 'gal-5',
    no: 5,
    fullName: 'PT Halla Mohana Media',
    phone: '+62 761 741 5999',
    email: 'info@hallamohana.co.id',
    title: 'FOX HARRIS Hotel — Grand Ballroom & MICE Events',
    image: '/images/hotel/wedding-ballroom.jpg',
    category: 'events',
    createTime: '2026-11-28',
    visibility: true,
  },
  {
    id: 'gal-6',
    no: 6,
    fullName: 'PT Halla Mohana Media',
    phone: '+62 761 741 5000',
    email: 'info@hallamohana.co.id',
    title: 'PekanbaruXchange — Alfresco Dining Promenade',
    image: '/images/mall/alfresco-dining.jpg',
    category: 'events',
    createTime: '2026-12-01',
    visibility: true,
  },
]

export const initialCareers: CareerItem[] = [
  {
    id: 'front-office-manager',
    no: 1,
    title: 'Front Office Manager',
    unit: 'fox-hotel',
    department: 'operations',
    location: 'Pekanbaru',
    type: 'Full-time',
    createTime: '2026-11-01',
    updated: '2026-12-10',
    visibility: true,
    applicantCount: 14,
    description:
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
    no: 2,
    title: 'Retail Leasing & Marketing Executive',
    unit: 'pekanbaruxchange',
    department: 'marketing',
    location: 'Pekanbaru',
    type: 'Full-time',
    createTime: '2026-11-05',
    updated: '2026-12-10',
    visibility: true,
    applicantCount: 18,
    description:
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
    no: 3,
    title: 'Chef de Cuisine',
    unit: 'fox-hotel',
    department: 'culinary',
    location: 'Pekanbaru',
    type: 'Full-time',
    createTime: '2026-11-12',
    updated: '2026-12-10',
    visibility: true,
    applicantCount: 9,
    description:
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
    no: 4,
    title: 'Building & Facilities Engineering Supervisor',
    unit: 'pekanbaruxchange',
    department: 'operations',
    location: 'Pekanbaru',
    type: 'Full-time',
    createTime: '2026-11-18',
    updated: '2026-12-10',
    visibility: true,
    applicantCount: 11,
    description:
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
]

export const initialApplicants: CareerApplicant[] = [
  {
    id: 'app-1',
    jobId: 'front-office-manager',
    jobTitle: 'Front Office Manager',
    unit: 'fox-hotel',
    fullName: 'Yusuf Maulana',
    email: 'yusuf.m@gmail.com',
    phone: '+62 812 1111 2222',
    note: '4 years Front Office Supervisor experience at 4-star business hotel in Riau.',
    submittedAt: '2026-12-09 11:30',
    status: 'Interview',
  },
  {
    id: 'app-2',
    jobId: 'retail-leasing-marketing',
    jobTitle: 'Retail Leasing & Marketing Executive',
    unit: 'pekanbaruxchange',
    fullName: 'Nadia Putri',
    email: 'nadia.putri@yahoo.co.id',
    phone: '+62 813 3333 4444',
    note: '3 years mall tenant relations & event activation experience in Pekanbaru.',
    submittedAt: '2026-12-10 14:15',
    status: 'Pending',
  },
]

// ==================== LOW-LEVEL REACTIVE STORAGE HELPERS ====================

export function readCMSItem<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY_PREFIX + key)
    if (!raw) return fallback
    return JSON.parse(raw) as T
  } catch {
    return fallback
  }
}

function scheduleCMSSync(key: string) {
  if (typeof window === 'undefined') return
  window.setTimeout(() => {
    window.dispatchEvent(new CustomEvent(CMS_SYNC_EVENT, { detail: { key } }))
  }, 0)
}

export function writeCMSItem<T>(key: string, value: T): boolean {
  if (typeof window === 'undefined') return false
  try {
    window.localStorage.setItem(STORAGE_KEY_PREFIX + key, JSON.stringify(value))
    scheduleCMSSync(key)
    return true
  } catch {
    return false
  }
}

export function formatLocalTimestamp(date = new Date()): string {
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}`
}

export function appendActivityLog(entry: {
  action: string
  module: string
  details?: string
  status?: ActivityLog['status']
}) {
  if (typeof window === 'undefined') return
  const profile = readCMSItem<UserProfile>('user_profile', initialUserProfile)
  const existing = readCMSItem<ActivityLog[]>('activity_logs', initialActivityLogs)
  const nextLog: ActivityLog = {
    id: `log-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    userId: profile.id,
    userName: profile.fullName,
    action: entry.action,
    module: entry.module,
    ipAddress: '127.0.0.1',
    timestamp: formatLocalTimestamp(),
    status: entry.status ?? 'success',
    details: entry.details,
  }
  writeCMSItem('activity_logs', [nextLog, ...existing].slice(0, 120))
}

export function appendContactInquiryFromPublic(payload: {
  fullName: string
  company?: string
  topic?: ContactUsItem['topic']
  phone: string
  email: string
  subject?: string
  message: string
}) {
  if (typeof window === 'undefined') return
  const existing = readCMSItem<ContactUsItem[]>('contact_us', initialContactUs)
  const nextItem: ContactUsItem = {
    id: `msg-${Date.now()}`,
    no: existing.length + 1,
    fullName: payload.fullName,
    company: payload.company,
    topic: payload.topic,
    phone: payload.phone,
    email: payload.email,
    subject: payload.subject,
    message: payload.message,
    createTime: formatLocalTimestamp(),
    visibility: false, // unread
  }
  writeCMSItem('contact_us', [nextItem, ...existing])
}

export function appendCareerApplicantFromPublic(payload: {
  jobId: string
  jobTitle: string
  unit: CareerApplicant['unit']
  fullName: string
  email: string
  phone: string
  note?: string
}) {
  if (typeof window === 'undefined') return
  const existing = readCMSItem<CareerApplicant[]>('applicants', initialApplicants)
  const nextApp: CareerApplicant = {
    id: `app-${Date.now()}`,
    jobId: payload.jobId,
    jobTitle: payload.jobTitle,
    unit: payload.unit,
    fullName: payload.fullName,
    email: payload.email,
    phone: payload.phone,
    note: payload.note,
    submittedAt: formatLocalTimestamp(),
    status: 'Pending',
  }
  writeCMSItem('applicants', [nextApp, ...existing])

  const careers = readCMSItem<CareerItem[]>('careers', initialCareers)
  const updatedCareers = careers.map((c) =>
    c.id === payload.jobId || c.title === payload.jobTitle
      ? { ...c, applicantCount: (c.applicantCount || 0) + 1 }
      : c
  )
  writeCMSItem('careers', updatedCareers)
}

export function exportCMSBackup(): CMSBackupPayload {
  const data: Record<string, unknown> = {}
  if (typeof window !== 'undefined') {
    for (const key of ALL_CMS_KEYS) {
      const raw = window.localStorage.getItem(STORAGE_KEY_PREFIX + key)
      if (raw) {
        try {
          data[key] = JSON.parse(raw)
        } catch {
          // skip corrupt entry
        }
      }
    }
  }
  return {
    version: '2.0',
    exportedAt: new Date().toISOString(),
    data,
  }
}

export function importCMSBackup(rawJson: string): { ok: boolean; count: number; error?: string } {
  if (typeof window === 'undefined') return { ok: false, count: 0, error: 'Browser unavailable' }
  try {
    const parsed = JSON.parse(rawJson) as Partial<CMSBackupPayload>
    if (!parsed || typeof parsed !== 'object' || !parsed.data || typeof parsed.data !== 'object') {
      return { ok: false, count: 0, error: 'Invalid CMS backup JSON format.' }
    }
    let count = 0
    for (const key of ALL_CMS_KEYS) {
      if (key in parsed.data) {
        writeCMSItem(key, parsed.data[key])
        count += 1
      }
    }
    appendActivityLog({
      action: 'Imported CMS Backup',
      module: 'General Config',
      details: `Restored ${count} CMS data collections from JSON backup.`,
    })
    return { ok: true, count }
  } catch {
    return { ok: false, count: 0, error: 'Could not parse JSON file.' }
  }
}

export function resetAllCMSData() {
  if (typeof window === 'undefined') return
  for (const key of ALL_CMS_KEYS) {
    window.localStorage.removeItem(STORAGE_KEY_PREFIX + key)
    scheduleCMSSync(key)
  }
}

// ==================== REACTIVE HOOKS (HYDRATION-SAFE + CROSS-TAB SYNC) ====================

export function useCMSState<T>(
  key: string,
  initialValue: T
): [T, (val: T | ((prev: T) => T)) => void, boolean] {
  const [data, setData] = useState<T>(initialValue)
  const [hydrated, setHydrated] = useState(false)

  useEffect(() => {
    if (typeof window === 'undefined') return

    const syncFromStorage = () => {
      setData(readCMSItem<T>(key, initialValue))
    }

    syncFromStorage()
    setHydrated(true)

    const onCustomSync = (event: Event) => {
      const custom = event as CustomEvent<{ key?: string }>
      if (!custom.detail?.key || custom.detail.key === key) {
        syncFromStorage()
      }
    }

    const onStorage = (event: StorageEvent) => {
      if (event.key === null || event.key === STORAGE_KEY_PREFIX + key) {
        syncFromStorage()
      }
    }

    window.addEventListener(CMS_SYNC_EVENT, onCustomSync)
    window.addEventListener('storage', onStorage)
    return () => {
      window.removeEventListener(CMS_SYNC_EVENT, onCustomSync)
      window.removeEventListener('storage', onStorage)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key])

  const updateData = useCallback(
    (val: T | ((prev: T) => T)) => {
      setData((prev) => {
        const current = hydrated ? prev : readCMSItem<T>(key, initialValue)
        const nextVal = typeof val === 'function' ? (val as (prev: T) => T)(current) : val
        writeCMSItem(key, nextVal)
        return nextVal
      })
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [key, hydrated]
  )

  return [hydrated ? data : initialValue, updateData, hydrated]
}

const FULL_ACCESS: RolePermission = {
  module: 'General Config',
  canView: true,
  canCreate: true,
  canEdit: true,
  canDelete: true,
  canToggleVisibility: true,
}

export function useActiveCMSRole() {
  const [roles] = useCMSState<AdminRole[]>('admin_roles', initialRoles)
  const [activeRoleName, setActiveRoleName] = useCMSState<string>(
    'active_role_name',
    'Super Administrator'
  )

  const activeRole = roles.find((r) => r.name === activeRoleName) ?? roles[0]

  const getPermission = useCallback(
    (module: CMSModuleName): RolePermission => {
      if (!activeRole) return { ...FULL_ACCESS, module }
      const found = activeRole.permissions.find((p) => p.module === module)
      if (!found) return { ...FULL_ACCESS, module }
      return found
    },
    [activeRole]
  )

  return {
    roles,
    activeRole,
    activeRoleName: activeRole?.name ?? 'Super Administrator',
    setActiveRoleName,
    getPermission,
  }
}

export function useModulePermission(module: CMSModuleName): RolePermission {
  const { getPermission } = useActiveCMSRole()
  return getPermission(module)
}

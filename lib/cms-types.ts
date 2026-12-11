export interface GeneralConfig {
  status: 'active' | 'maintenance'
  maintenanceMessage: string
  logo: string
  footerLogo: string
  companyStructureImage: string
  copyright: string
  checkIpLogin: boolean
  allowedIps: string[]
  officeInfo: {
    address: string
    phone: string
    fax: string
  }
  sideOfficeInfo: {
    address: string
    phone: string
    fax: string
  }
  whatsappContacts: {
    corporate: string
    corporateDisplay: string
    foxHotel: string
    foxHotelDisplay: string
    pekanbaruXchange: string
    pekanbaruXchangeDisplay: string
  }
  autoSendEmail: {
    sendContactUs: string
    sendCareerApplicationTo: string
  }
}

export interface UserProfile {
  id: string
  fullName: string
  email: string
  role: string
  avatar: string
  phone: string
  bio: string
}

export interface AdminUser {
  id: string
  name: string
  email: string
  role: string
  status: 'active' | 'inactive' | 'suspended'
  lastLogin: string
  createdAt: string
}

export type CMSModuleName =
  | 'General Config'
  | 'User Management'
  | 'Page Navigation'
  | 'Media Library'
  | 'Banners'
  | 'News & Media'
  | 'Corporate Info'
  | 'Manage Project'
  | 'Contact Inquiries'
  | 'Gallery'
  | 'Careers'

export interface RolePermission {
  module: CMSModuleName | string
  canView: boolean
  canCreate: boolean
  canEdit: boolean
  canDelete: boolean
  canToggleVisibility: boolean
}

export interface AdminRole {
  id: string
  name: string
  description: string
  userCount: number
  permissions: RolePermission[]
}

export interface ActivityLog {
  id: string
  userId: string
  userName: string
  action: string
  module: string
  ipAddress: string
  timestamp: string
  status: 'success' | 'warning' | 'error'
  details?: string
}

export interface PageAdminItem {
  id: string
  no: number
  title: string
  titleId?: string
  navigation: string
  createdTime: string
  updated: string
  visibility: boolean
  order: number
}

export interface MediaImage {
  id: string
  name: string
  directory: string
  url: string
  size: string
  dimensions: string
  uploadedBy: string
  uploadedAt: string
  connectedToCarousel: boolean
}

export interface MediaDocument {
  id: string
  name: string
  directory: string
  url: string
  size: string
  fileType: string
  uploadedBy: string
  uploadedAt: string
  downloadCount: number
}

export interface BannerItem {
  id: string
  title: string
  subtitle: string
  mediaType: 'image' | 'video'
  mediaUrl: string
  targetUrl: string
  ctaText: string
  order: number
  visibility: boolean
  createdTime: string
  updated: string
}

export type CMSNewsCategory = 'corporate' | 'pekanbaruxchange' | 'fox-hotel'

export interface NewsItem {
  id: string
  no: number
  title: string
  url: string // slug
  category: CMSNewsCategory
  location: string
  date: string
  excerpt: string
  description: string // rich text HTML
  thumbnail: string
  createTime: string
  updated: string
  visibility: boolean
  author: string
}

export interface CorporateInfoItem {
  id: string
  no: number
  date: string
  title: string
  url: string
  createTime: string
  updated: string
  visibility: boolean
  category: string
  description?: string
}

export interface ProjectItem {
  id: string
  no: number
  slug?: 'fox-hotel' | 'pekanbaruxchange' | string
  title: string
  category: string
  location: string
  image: string
  createTime: string
  updated: string
  visibility: boolean
  description?: string
}

export type CMSContactTopic = 'corporate' | 'leasing' | 'hospitality'

export interface ContactUsItem {
  id: string
  no: number
  fullName: string
  company?: string
  topic?: CMSContactTopic
  phone: string
  email: string
  subject?: string
  message: string
  createTime: string
  visibility: boolean // true = read, false = unread
}

export type CMSGalleryCategory = 'fox-hotel' | 'pekanbaruxchange' | 'events'

export interface GalleryItem {
  id: string
  no: number
  fullName: string
  phone: string
  email: string
  title: string
  image: string
  category: CMSGalleryCategory | string
  createTime: string
  visibility: boolean
}

export type CMSCareerUnit = 'fox-hotel' | 'pekanbaruxchange'

export interface CareerItem {
  id: string
  no: number
  title: string
  unit: CMSCareerUnit
  department: 'operations' | 'marketing' | 'culinary' | string
  location: string
  type: string
  createTime: string
  updated: string
  visibility: boolean
  description?: string
  responsibilities?: string[]
  qualifications?: string[]
  applicantCount: number
}

export interface CareerApplicant {
  id: string
  jobId: string
  jobTitle: string
  unit?: CMSCareerUnit
  fullName: string
  email: string
  phone: string
  note?: string
  resumeUrl?: string
  submittedAt: string
  status: 'Pending' | 'Interview' | 'Accepted' | 'Rejected'
}

export interface CMSBackupPayload {
  version: '2.0'
  exportedAt: string
  data: Record<string, unknown>
}

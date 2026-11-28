export type ServiceCategory =
  | 'Lashes'
  | 'Brows'
  | 'Facials'
  | 'Aesthetics'
  | 'Waxing'
  | 'Permanent Makeup';

export type ServiceGroup =
  | 'Eyelash Extensions'
  | 'Lash Lifts'
  | 'Brow Lamination'
  | 'Threading'
  | 'Tinting'
  | 'Body Waxing'
  | 'Facials'
  | 'Microneedling'
  | 'Skin Rejuvenation'
  | 'Permanent Makeup';

export type ServiceIconKey =
  | 'sparkles'
  | 'eye'
  | 'feather'
  | 'scissors'
  | 'droplet'
  | 'flower'
  | 'sun'
  | 'heart';

export interface TreatmentService {
  id: string;
  slug: string;
  name: string;
  /** Public pricing category (Lashes, Brows, Facials, Aesthetics, Waxing, Permanent Makeup) */
  category: ServiceCategory;
  /** Granular 10-category treatment classification */
  serviceGroup: ServiceGroup;
  shortDescription: string;
  fullDescription: string;
  benefits: string[];
  treatmentSteps: string[];
  aftercareNotes: string[];
  image: string;
  imageAlt: string;
  icon: ServiceIconKey;
  /** Null/empty displays "Price information coming soon." on the public website */
  priceLabel: string | null;
  promoPriceLabel?: string | null;
  durationLabel?: string | null;
  pricingNotes?: string | null;
  featured: boolean;
  active: boolean;
  sortOrder?: number;
}

export type GalleryCategory =
  | 'All'
  | 'Before & After Results'
  | 'Facial Treatments'
  | 'Skin Rejuvenation'
  | 'Eyelash Lifts'
  | 'Brow Treatments'
  | 'Lashes'
  | 'Brows'
  | 'Facials & Skin'
  | 'Salon Environment'
  | 'Permanent Makeup';

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  caption: string;
  itemType: 'standard' | 'before_after';
  image: string;
  beforeImage?: string;
  imageAlt: string;
  isPlaceholder: boolean;
  visible: boolean;
}

export interface GalleryVideoItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  caption: string;
  videoUrl: string;
  ariaLabel: string;
  isBeforeAfter?: boolean;
}

export interface ClientReview {
  id: string;
  clientName: string;
  treatment: string;
  rating: number;
  comment: string;
  dateLabel: string;
  verifiedSource: string;
  published: boolean;
}

export type EnquiryStatus = 'New' | 'Read' | 'Resolved';

export interface ContactEnquiry {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  treatmentInterest: string;
  message: string;
  createdAt: string;
  status: EnquiryStatus;
}

export type BookingIntegrationMode =
  | 'external_link'
  | 'embedded_widget'
  | 'api_ready';

export interface BusinessConfig {
  brandName: string;
  tagline: string;
  businessDescription: string;
  logoUrl: string;
  phoneDisplay: string;
  phoneHref: string;
  whatsappDigits: string;
  whatsappCta: string;
  whatsappPrefill: string;
  email: string;
  addressConfirmed: boolean;
  addressText: string;
  openingHoursConfirmed: boolean;
  openingHoursText: string;
  bookingUrlConfigured: boolean;
  bookingUrl: string;
  bookingProviderLabel: string;
  bookingIntegrationMode: BookingIntegrationMode;
  allowBookingEmbed: boolean;
  instagramConfigured: boolean;
  instagramHandle: string;
  instagramUrl: string;
  reviewPlatformConfigured: boolean;
  reviewPlatformName: string;
  reviewPlatformUrl: string;
  emailNotificationsEnabled: boolean;
  notificationEmail: string;
}

export interface WebsiteContent {
  heroLabel: string;
  heroHeading: string;
  heroDescription: string;
  aboutLabel: string;
  aboutHeading: string;
  aboutIntro: string;
  aboutExtended: string;
  experienceHighlight: string;
  servicesHeading: string;
  whyChooseHeading: string;
  galleryHeading: string;
  reviewsHeading: string;
  pricingHeading: string;
  bookingHeading: string;
  contactHeading: string;
}

export interface QualificationRecord {
  id: string;
  title: string;
  institution: string;
  categoryLabel: string;
  description: string;
  expectedFileName: string;
  /** Root-relative static path or download URL to the original certificate image/document */
  documentUrl: string;
  /** Optional root-relative static path to the printable PDF edition of the original certificate */
  pdfUrl?: string;
  documentType: 'pdf' | 'image';
  /** Original uploaded file name (e.g. "VTCT-Level-3-Diploma.pdf") */
  uploadedFileName?: string;
  /** Storage or public asset path */
  storagePath?: string;
  /** MIME type of the uploaded file ("application/pdf", "image/jpeg", "image/png", "image/webp") */
  mimeType?: string;
  /** Uploaded file size in bytes */
  fileSize?: number;
  /** ISO timestamp when the certificate file was uploaded */
  uploadedAt?: string;
  altText: string;
  sortOrder: number;
}

export type AppRoute =
  | { page: 'home' }
  | { page: 'about' }
  | { page: 'services'; category?: ServiceCategory }
  | { page: 'service-detail'; slug: string }
  | { page: 'gallery' }
  | { page: 'pricing' }
  | { page: 'reviews' }
  | { page: 'contact'; preselectedTreatment?: string }
  | { page: 'privacy-policy' }
  | { page: 'terms-and-conditions' };

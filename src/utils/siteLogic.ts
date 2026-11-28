import type {
  AppRoute,
  BusinessConfig,
  ContactEnquiry,
  GalleryCategory,
  GalleryItem,
  GalleryVideoItem,
  QualificationRecord,
  ServiceCategory,
  TreatmentService,
} from '../types/site';

export const PRICE_COMING_SOON = 'Price information coming soon.';

export const PRICING_CATEGORIES: ServiceCategory[] = [
  'Lashes',
  'Brows',
  'Facials',
  'Aesthetics',
  'Waxing',
  'Permanent Makeup',
];

export interface ContactFormInput {
  fullName: string;
  email: string;
  phone: string;
  treatmentInterest: string;
  message: string;
  consent: boolean;
}

export interface ContactValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof ContactFormInput, string>>;
}

export function formatServicePrice(priceLabel: string | null | undefined): string {
  const trimmed = (priceLabel ?? '').trim();
  return trimmed.length > 0 ? trimmed : PRICE_COMING_SOON;
}

export function slugifyTreatmentName(name: string): string {
  const base = name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 80);
  return base.length >= 2 ? base : `treatment-${Date.now()}`;
}

export function buildWhatsAppUrl(
  whatsappDigits: string,
  prefillMessage: string,
  treatmentName?: string
): string {
  const cleanDigits = whatsappDigits.replace(/[^\d]/g, '');
  const message = treatmentName
    ? `Hi Richaa, I'd like to enquire about ${treatmentName} at Richaa's Beauty & Aesthetic.`
    : prefillMessage;
  return `https://wa.me/${cleanDigits}?text=${encodeURIComponent(message)}`;
}

export const OFFICIAL_TREATWELL_BOOKING_URL =
  'https://trea.tw/GFZVuQsjsSWT9dcBn';

export function isValidExternalHttpUrl(url: string): boolean {
  const trimmed = url.trim();
  if (!trimmed) return false;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function normalizeTreatwellBookingUrl(url?: string | null): string {
  const trimmed = (url ?? '').trim();
  if (!trimmed || !isValidExternalHttpUrl(trimmed)) {
    return OFFICIAL_TREATWELL_BOOKING_URL;
  }
  try {
    const parsed = new URL(trimmed);
    const hostname = parsed.hostname.toLowerCase();
    // Always enforce the exact official Beauty By Richaa Treatwell booking URL
    // if a legacy/malformed Treatwell URL was stored in settings.
    if (
      hostname === 'treatwell.co.uk' ||
      hostname.endsWith('.treatwell.co.uk') ||
      hostname === 'trea.tw' ||
      hostname.endsWith('.trea.tw')
    ) {
      return OFFICIAL_TREATWELL_BOOKING_URL;
    }
    return trimmed;
  } catch {
    return OFFICIAL_TREATWELL_BOOKING_URL;
  }
}

export function getActiveTreatwellBookingUrl(config?: BusinessConfig): string {
  if (
    config &&
    config.bookingUrlConfigured &&
    isValidExternalHttpUrl(config.bookingUrl)
  ) {
    return normalizeTreatwellBookingUrl(config.bookingUrl);
  }
  return OFFICIAL_TREATWELL_BOOKING_URL;
}

export function resolveBookingDestination(config: BusinessConfig): {
  isConfigured: boolean;
  url: string | null;
  fallbackWhatsAppUrl: string;
} {
  const configured =
    config.bookingUrlConfigured && isValidExternalHttpUrl(config.bookingUrl);
  return {
    isConfigured: configured,
    url: configured ? normalizeTreatwellBookingUrl(config.bookingUrl) : null,
    fallbackWhatsAppUrl: buildWhatsAppUrl(
      config.whatsappDigits,
      config.whatsappPrefill
    ),
  };
}

export function filterServicesByCategory(
  services: TreatmentService[],
  category: ServiceCategory | 'All'
): TreatmentService[] {
  const activeOnly = services.filter((s) => s.active);
  if (category === 'All') return activeOnly;
  return activeOnly.filter((s) => s.category === category);
}

export function groupServicesForPricing(
  services: TreatmentService[]
): Array<{ category: ServiceCategory; items: Array<TreatmentService & { displayPrice: string }> }> {
  const activeServices = services.filter((s) => s.active);
  return PRICING_CATEGORIES.map((category) => ({
    category,
    items: activeServices
      .filter((s) => s.category === category)
      .map((s) => ({
        ...s,
        displayPrice: formatServicePrice(s.priceLabel),
      })),
  }));
}

export function validateContactForm(input: ContactFormInput): ContactValidationResult {
  const errors: Partial<Record<keyof ContactFormInput, string>> = {};

  if (input.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(input.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  const cleanPhone = input.phone.replace(/[\s\-()]/g, '');
  if (cleanPhone.length > 0 && !/^\+?\d{9,15}$/.test(cleanPhone)) {
    errors.phone = 'Please enter a valid UK or international telephone number.';
  }

  if (input.message.trim().length < 10) {
    errors.message = 'Please share a brief message (at least 10 characters) so we can assist you.';
  }

  if (!input.consent) {
    errors.consent = 'Please confirm you are happy for us to respond to your enquiry.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function createEnquiryRecord(
  input: ContactFormInput,
  now: Date = new Date()
): ContactEnquiry {
  return {
    id: `enq-${now.getTime()}-${Math.random().toString(36).slice(2, 6)}`,
    fullName: input.fullName.trim(),
    email: input.email.trim(),
    phone: input.phone.trim() || 'Not provided',
    treatmentInterest: input.treatmentInterest.trim() || 'General Enquiry',
    message: input.message.trim(),
    createdAt: now.toISOString(),
    status: 'New',
  };
}

export function routeToPath(route: AppRoute): string {
  switch (route.page) {
    case 'home':
      return '/';
    case 'about':
      return '/about';
    case 'services':
      return route.category
        ? `/services?category=${encodeURIComponent(route.category)}`
        : '/services';
    case 'service-detail':
      return `/services/${encodeURIComponent(route.slug)}`;
    case 'gallery':
      return '/gallery';
    case 'pricing':
      return '/pricing';
    case 'reviews':
      return '/reviews';
    case 'contact':
      return route.preselectedTreatment
        ? `/contact?treatment=${encodeURIComponent(route.preselectedTreatment)}`
        : '/contact';
    case 'privacy-policy':
      return '/privacy-policy';
    case 'terms-and-conditions':
      return '/terms-and-conditions';
  }
}

export function pathToRoute(pathname: string, search: string = ''): AppRoute {
  const normalized = pathname.replace(/\/+$/, '') || '/';
  const params = new URLSearchParams(search);

  if (normalized === '/' || normalized === '') {
    return { page: 'home' };
  }
  if (normalized === '/about') {
    return { page: 'about' };
  }
  if (normalized === '/services') {
    const cat = params.get('category') as ServiceCategory | null;
    if (cat && PRICING_CATEGORIES.includes(cat)) {
      return { page: 'services', category: cat };
    }
    return { page: 'services' };
  }
  if (normalized.startsWith('/services/')) {
    const slug = decodeURIComponent(normalized.slice('/services/'.length));
    if (slug) {
      return { page: 'service-detail', slug };
    }
    return { page: 'services' };
  }
  if (normalized === '/gallery') {
    return { page: 'gallery' };
  }
  if (normalized === '/pricing') {
    return { page: 'pricing' };
  }
  if (normalized === '/reviews') {
    return { page: 'reviews' };
  }
  if (normalized === '/contact') {
    const treatment = params.get('treatment') ?? undefined;
    return { page: 'contact', preselectedTreatment: treatment };
  }
  if (normalized === '/privacy-policy') {
    return { page: 'privacy-policy' };
  }
  if (normalized === '/terms-and-conditions') {
    return { page: 'terms-and-conditions' };
  }
  return { page: 'home' };
}

export const ALLOWED_CERTIFICATE_MIME_TYPES = [
  'application/pdf',
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/webp',
] as const;

export const MAX_CERTIFICATE_SIZE_BYTES = 15 * 1024 * 1024; // 15 MB

export interface CertificateFileValidation {
  valid: boolean;
  error: string | null;
  documentType: 'pdf' | 'image';
  resolvedMimeType: string;
}

export function validateCertificateUploadFile(file: {
  name: string;
  type: string;
  size: number;
}): CertificateFileValidation {
  const lowerName = (file.name || '').trim().toLowerCase();
  const rawType = (file.type || '').trim().toLowerCase();

  const isPdfByExt = lowerName.endsWith('.pdf');
  const isJpgByExt = lowerName.endsWith('.jpg') || lowerName.endsWith('.jpeg');
  const isPngByExt = lowerName.endsWith('.png');
  const isWebpByExt = lowerName.endsWith('.webp');

  const isPdf = rawType === 'application/pdf' || (rawType === '' && isPdfByExt) || isPdfByExt;
  const isImage =
    rawType === 'image/jpeg' ||
    rawType === 'image/jpg' ||
    rawType === 'image/png' ||
    rawType === 'image/webp' ||
    (rawType === '' && (isJpgByExt || isPngByExt || isWebpByExt));

  if (!isPdf && !isImage) {
    return {
      valid: false,
      error:
        'Unsupported file type. Please upload an original PDF (.pdf), JPG (.jpg/.jpeg), or PNG (.png) certificate file.',
      documentType: 'pdf',
      resolvedMimeType: rawType || 'application/octet-stream',
    };
  }

  if (!file.size || file.size <= 0) {
    return {
      valid: false,
      error: 'The selected certificate file is empty (0 bytes). Please choose a valid certificate file.',
      documentType: isPdf ? 'pdf' : 'image',
      resolvedMimeType: isPdf ? 'application/pdf' : rawType || 'image/jpeg',
    };
  }

  if (file.size > MAX_CERTIFICATE_SIZE_BYTES) {
    return {
      valid: false,
      error:
        'Certificate file exceeds the 15 MB maximum size limit. Please upload an original PDF, JPG, or PNG file 15 MB or smaller.',
      documentType: isPdf ? 'pdf' : 'image',
      resolvedMimeType: isPdf ? 'application/pdf' : rawType || 'image/jpeg',
    };
  }

  let resolvedMimeType = rawType;
  if (isPdf) {
    resolvedMimeType = 'application/pdf';
  } else if (rawType === 'image/jpg' || (!rawType && isJpgByExt)) {
    resolvedMimeType = 'image/jpeg';
  } else if (!rawType && isPngByExt) {
    resolvedMimeType = 'image/png';
  } else if (!rawType && isWebpByExt) {
    resolvedMimeType = 'image/webp';
  }

  return {
    valid: true,
    error: null,
    documentType: isPdf ? 'pdf' : 'image',
    resolvedMimeType,
  };
}

export function formatFileSize(bytes?: number | null): string {
  if (typeof bytes !== 'number' || !Number.isFinite(bytes) || bytes <= 0) {
    return '';
  }
  if (bytes < 1024) {
    return `${bytes} B`;
  }
  const kb = bytes / 1024;
  if (kb < 1024) {
    return `${kb.toFixed(1)} KB`;
  }
  const mb = kb / 1024;
  return `${mb.toFixed(2)} MB`;
}

export interface StaticCertificateAssetMeta extends ServerCertificateStatusItem {
  pdfUrl: string;
}

/**
 * Verified static public certificate assets bundled inside `public/assets/certificates/`
 * and `public/certificates/` so they are always included in `vite build` (`dist/`) for Vercel.
 */
export const STATIC_CERTIFICATE_ASSETS: Record<string, StaticCertificateAssetMeta> = {
  'qual-vtct-level-3': {
    available: true,
    fileName:
      '1795747656675-VTCT_Level_3_Diploma_in_Beauty_Therapy_Studies_page-0001.jpg',
    originalFileName:
      'VTCT Level 3 Diploma in Beauty Therapy Studies_page-0001.jpg',
    downloadUrl:
      '/assets/certificates/qual-vtct-level-3/1795747656675-VTCT_Level_3_Diploma_in_Beauty_Therapy_Studies_page-0001.jpg',
    pdfUrl: '/certificates/VTCT-Level-3-Diploma-in-Beauty-Therapy-Studies.pdf',
    storagePath:
      'certificates/qual-vtct-level-3/1795747656675-VTCT_Level_3_Diploma_in_Beauty_Therapy_Studies_page-0001.jpg',
    mimeType: 'image/jpeg',
    documentType: 'image',
    fileSize: 92490,
  },
  'qual-house-botulinum-toxin': {
    available: true,
    fileName: 'WhatsApp_Image_2026-11-27_at_6.35.47_PM_2_.jpeg',
    originalFileName: 'WhatsApp Image 2026-11-27 at 6.35.47 PM (2).jpeg',
    downloadUrl:
      '/assets/certificates/qual-house-botulinum-toxin/WhatsApp_Image_2026-11-27_at_6.35.47_PM_2_.jpeg',
    pdfUrl: '/certificates/Foundation-Botulinum-Toxin-HOuSE.pdf',
    storagePath:
      'certificates/qual-house-botulinum-toxin/WhatsApp_Image_2026-11-27_at_6.35.47_PM_2_.jpeg',
    mimeType: 'image/jpeg',
    documentType: 'image',
    fileSize: 135126,
  },
  'qual-principle-eyebrow-lamination': {
    available: true,
    fileName: 'WhatsApp_Image_2026-11-27_at_6.35.47_PM_1_.jpeg',
    originalFileName: 'WhatsApp Image 2026-11-27 at 6.35.47 PM (1).jpeg',
    downloadUrl:
      '/assets/certificates/qual-principle-eyebrow-lamination/WhatsApp_Image_2026-11-27_at_6.35.47_PM_1_.jpeg',
    pdfUrl:
      '/certificates/Eyebrow-Lamination-Diploma-Essex-Hair-Beauty-Academy-Principle.pdf',
    storagePath:
      'certificates/qual-principle-eyebrow-lamination/WhatsApp_Image_2026-11-27_at_6.35.47_PM_1_.jpeg',
    mimeType: 'image/jpeg',
    documentType: 'image',
    fileSize: 154457,
  },
  'qual-essex-lash-lifting-tinting': {
    available: true,
    fileName: 'WhatsApp_Image_2026-11-27_at_6.35.47_PM.jpeg',
    originalFileName: 'WhatsApp Image 2026-11-27 at 6.35.47 PM.jpeg',
    downloadUrl:
      '/assets/certificates/qual-essex-lash-lifting-tinting/WhatsApp_Image_2026-11-27_at_6.35.47_PM.jpeg',
    pdfUrl:
      '/certificates/Eyelash-Lifting-and-Tinting-Diploma-Essex-Hair-Beauty-Academy.pdf',
    storagePath:
      'certificates/qual-essex-lash-lifting-tinting/WhatsApp_Image_2026-11-27_at_6.35.47_PM.jpeg',
    mimeType: 'image/jpeg',
    documentType: 'image',
    fileSize: 250303,
  },
  'qual-orane-pgd-cosmetology': {
    available: true,
    fileName: 'WhatsApp_Image_2026-11-27_at_6.35.48_PM.jpeg',
    originalFileName: 'WhatsApp Image 2026-11-27 at 6.35.48 PM.jpeg',
    downloadUrl:
      '/assets/certificates/qual-orane-pgd-cosmetology/WhatsApp_Image_2026-11-27_at_6.35.48_PM.jpeg',
    pdfUrl:
      '/certificates/Post-Graduate-Diploma-in-Cosmetology-ORANE-International.pdf',
    storagePath:
      'certificates/qual-orane-pgd-cosmetology/WhatsApp_Image_2026-11-27_at_6.35.48_PM.jpeg',
    mimeType: 'image/jpeg',
    documentType: 'image',
    fileSize: 254546,
  },
  'qual-harley-propen2-microneedling': {
    available: true,
    fileName: 'WhatsApp_Image_2026-11-27_at_6.35.46_PM.jpeg',
    originalFileName: 'WhatsApp Image 2026-11-27 at 6.35.46 PM.jpeg',
    downloadUrl:
      '/assets/certificates/qual-harley-propen2-microneedling/WhatsApp_Image_2026-11-27_at_6.35.46_PM.jpeg',
    pdfUrl:
      '/certificates/Harley-Street-ProPen-2-Micro-Needling-Course-The-Harley-Laser-Specialists.pdf',
    storagePath:
      'certificates/qual-harley-propen2-microneedling/WhatsApp_Image_2026-11-27_at_6.35.46_PM.jpeg',
    mimeType: 'image/jpeg',
    documentType: 'image',
    fileSize: 100596,
  },
};

/**
 * Converts legacy `/api/storage/certificates/<qualId>/<fileName>` or empty URLs
 * into root-relative static public paths (`/assets/certificates/<qualId>/<fileName>`)
 * that work identically in local Vite dev, AI Studio Preview, and live Vercel deployments.
 */
export function normalizeCertificateDocumentUrl(
  url: string | null | undefined,
  qualificationId?: string
): string {
  const trimmed = (url ?? '').trim();
  const staticAsset = qualificationId
    ? STATIC_CERTIFICATE_ASSETS[qualificationId]
    : undefined;

  if (!trimmed) {
    return staticAsset ? staticAsset.downloadUrl : '';
  }

  if (trimmed.toLowerCase().startsWith('data:')) {
    return staticAsset ? staticAsset.downloadUrl : '';
  }

  if (trimmed.startsWith('/api/storage/certificates/')) {
    const rest = trimmed
      .slice('/api/storage/certificates/'.length)
      .split('?')[0];
    const parts = rest.split('/').filter(Boolean);
    if (parts.length >= 2) {
      const qualId = decodeURIComponent(parts[0]);
      const known = STATIC_CERTIFICATE_ASSETS[qualId];
      if (known) {
        return known.downloadUrl;
      }
      return `/assets/certificates/${parts.join('/')}`;
    }
    return staticAsset ? staticAsset.downloadUrl : '';
  }

  return trimmed;
}

export function isValidCertificateStorageUrl(url: string): boolean {
  const trimmed = (url || '').trim();
  if (trimmed === '') return true;
  if (trimmed.toLowerCase().startsWith('data:')) return false;
  if (trimmed.length > 2048) return false;
  if (
    trimmed.startsWith('/assets/certificates/') ||
    trimmed.startsWith('/certificates/') ||
    trimmed.startsWith('/api/storage/certificates/')
  ) {
    return true;
  }
  return isValidExternalHttpUrl(trimmed);
}

export function buildCertificateDownloadHref(documentUrl: string): string {
  const trimmed = (documentUrl || '').trim();
  if (!trimmed) return '';
  if (trimmed.startsWith('/api/storage/certificates/')) {
    return normalizeCertificateDocumentUrl(trimmed);
  }
  return trimmed;
}

export interface ServerCertificateStatusItem {
  available: boolean;
  fileName: string;
  originalFileName: string;
  downloadUrl: string;
  storagePath: string;
  mimeType: string;
  documentType: 'pdf' | 'image';
  fileSize: number;
}

export interface CertificateReconciliationSummary {
  reconciled: QualificationRecord[];
  repairedIds: string[];
  missingBinaryIds: string[];
  firestoreUpdatesNeeded: QualificationRecord[];
}

/**
 * Merges INITIAL_QUALIFICATIONS with all documents present in Firestore's
 * qualifications collection (never limiting to 3 or 6 records).
 */
export function mergeQualificationLists(
  initialList: QualificationRecord[],
  firestoreDocsMap: Map<string, QualificationRecord>
): QualificationRecord[] {
  const seenIds = new Set<string>();
  const combined: QualificationRecord[] = [];

  for (const init of initialList) {
    seenIds.add(init.id);
    const fromDb = firestoreDocsMap.get(init.id);
    if (fromDb) {
      const resolvedUrl = normalizeCertificateDocumentUrl(
        fromDb.documentUrl || init.documentUrl,
        init.id
      );
      combined.push({
        ...init,
        ...fromDb,
        title: fromDb.title || init.title,
        institution: fromDb.institution || init.institution,
        categoryLabel: fromDb.categoryLabel || init.categoryLabel,
        description: fromDb.description || init.description,
        expectedFileName: fromDb.expectedFileName || init.expectedFileName,
        documentUrl: resolvedUrl,
        pdfUrl: fromDb.pdfUrl || init.pdfUrl,
        documentType:
          resolvedUrl && /\.(jpg|jpeg|png|webp)$/i.test(resolvedUrl)
            ? 'image'
            : fromDb.documentType || init.documentType,
        altText: fromDb.altText || init.altText,
      });
    } else {
      combined.push({
        ...init,
        documentUrl: normalizeCertificateDocumentUrl(init.documentUrl, init.id),
      });
    }
  }

  for (const [docId, record] of firestoreDocsMap.entries()) {
    if (!seenIds.has(docId)) {
      seenIds.add(docId);
      combined.push({
        ...record,
        documentUrl: normalizeCertificateDocumentUrl(record.documentUrl, docId),
      });
    }
  }

  return combined.sort((a, b) => a.sortOrder - b.sortOrder);
}

/**
 * Reconciles every certificate record against verified static assets and optional
 * server status so that:
 * 1. On Vercel static deployments (`statusMap === null`), all bundled public certificates
 *    resolve to their root-relative `/assets/certificates/...` URLs and never 404 on `/api/storage/...`.
 * 2. When `/api/storage/certificates/status` is available, any server status is normalized
 *    to static root-relative `/assets/certificates/...` paths.
 * 3. Unknown custom records whose local binary does not exist are flagged cleanly without dead 404s.
 */
export function reconcileQualificationsWithStorageStatus(
  qualifications: QualificationRecord[],
  statusMap: Record<string, ServerCertificateStatusItem> | null
): CertificateReconciliationSummary {
  const reconciled: QualificationRecord[] = [];
  const repairedIds: string[] = [];
  const missingBinaryIds: string[] = [];
  const firestoreUpdatesNeeded: QualificationRecord[] = [];

  for (const qual of qualifications) {
    const rawUrl = (qual.documentUrl ?? '').trim();
    const isLocalStorageUrl =
      rawUrl.startsWith('/api/storage/certificates/') ||
      rawUrl.startsWith('/assets/certificates/') ||
      rawUrl.startsWith('/certificates/');

    const serverStatus = statusMap ? statusMap[qual.id] : undefined;
    const staticFallback = STATIC_CERTIFICATE_ASSETS[qual.id];
    const effectiveStatus =
      serverStatus && serverStatus.available
        ? serverStatus
        : statusMap === null && staticFallback
          ? staticFallback
          : undefined;

    if (effectiveStatus && effectiveStatus.available && effectiveStatus.downloadUrl) {
      const normalizedDownloadUrl = normalizeCertificateDocumentUrl(
        effectiveStatus.downloadUrl,
        qual.id
      );
      const updatedRecord: QualificationRecord = {
        ...qual,
        documentUrl: normalizedDownloadUrl,
        pdfUrl: qual.pdfUrl || staticFallback?.pdfUrl,
        documentType: effectiveStatus.documentType,
        storagePath: effectiveStatus.storagePath || qual.storagePath,
        mimeType: effectiveStatus.mimeType || qual.mimeType,
        fileSize:
          effectiveStatus.fileSize && effectiveStatus.fileSize > 0
            ? effectiveStatus.fileSize
            : qual.fileSize,
        uploadedFileName:
          (qual.uploadedFileName && qual.uploadedFileName.trim()) ||
          effectiveStatus.originalFileName ||
          effectiveStatus.fileName,
      };

      reconciled.push(updatedRecord);
      repairedIds.push(qual.id);

      if (
        rawUrl !== normalizedDownloadUrl ||
        (qual.storagePath ?? '') !== effectiveStatus.storagePath ||
        qual.documentType !== effectiveStatus.documentType
      ) {
        firestoreUpdatesNeeded.push(updatedRecord);
      }
      continue;
    }

    if (
      isLocalStorageUrl &&
      statusMap !== null &&
      (!serverStatus || !serverStatus.available)
    ) {
      missingBinaryIds.push(qual.id);
      const cleanedRecord: QualificationRecord = {
        ...qual,
        documentUrl: '',
        storagePath: '',
      };
      reconciled.push(cleanedRecord);
      if (rawUrl !== '') {
        firestoreUpdatesNeeded.push(cleanedRecord);
      }
      continue;
    }

    const normalizedUrl = normalizeCertificateDocumentUrl(rawUrl, qual.id);
    reconciled.push({
      ...qual,
      documentUrl: normalizedUrl,
      pdfUrl: qual.pdfUrl || staticFallback?.pdfUrl,
    });
  }

  return {
    reconciled: reconciled.sort((a, b) => a.sortOrder - b.sortOrder),
    repairedIds,
    missingBinaryIds,
    firestoreUpdatesNeeded,
  };
}

export const GALLERY_FILTER_CATEGORIES: GalleryCategory[] = [
  'All',
  'Before & After Results',
  'Facial Treatments',
  'Skin Rejuvenation',
  'Eyelash Lifts',
  'Brow Treatments',
  'Salon Environment',
];

/**
 * Merges curated real client gallery items with existing Firestore gallery documents
 * without ever removing existing images or creating duplicate entries.
 */
export function mergeGalleryItems(
  curatedItems: GalleryItem[],
  firestoreItems: GalleryItem[]
): GalleryItem[] {
  const seenIds = new Set<string>();
  const seenImageUrls = new Set<string>();
  const firestoreById = new Map<string, GalleryItem>();

  for (const item of firestoreItems) {
    firestoreById.set(item.id, item);
  }

  const customSalonItems: GalleryItem[] = [];
  const existingEditorialItems: GalleryItem[] = [];
  const curatedIds = new Set(curatedItems.map((c) => c.id));

  for (const item of firestoreItems) {
    if (!curatedIds.has(item.id)) {
      if (!item.isPlaceholder) {
        customSalonItems.push(item);
      } else {
        existingEditorialItems.push(item);
      }
    }
  }

  const result: GalleryItem[] = [];
  const pushUnique = (item: GalleryItem) => {
    const normImg = item.image.trim();
    if (!normImg) return;
    if (seenIds.has(item.id) || seenImageUrls.has(normImg)) return;
    seenIds.add(item.id);
    seenImageUrls.add(normImg);
    result.push(item);
  };

  // 1. Any custom real photos stored in Firestore
  for (const item of customSalonItems) {
    pushUnique(item);
  }

  // 2. All curated uploaded client treatment results (allowing Firestore metadata overrides)
  for (const curated of curatedItems) {
    const dbOverride = firestoreById.get(curated.id);
    pushUnique(dbOverride ? { ...curated, ...dbOverride } : curated);
  }

  // 3. All existing studio / editorial gallery items preserved intact
  for (const item of existingEditorialItems) {
    pushUnique(item);
  }

  return result;
}

/**
 * Filters visible gallery items across both the client treatment categories
 * and preserved legacy gallery categories.
 */
export function filterGalleryByCategory(
  items: GalleryItem[],
  selectedCategory: GalleryCategory,
  onlyVisible = true
): GalleryItem[] {
  const base = onlyVisible ? items.filter((item) => item.visible) : items;
  if (selectedCategory === 'All') return base;

  return base.filter((item) => {
    if (selectedCategory === 'Before & After Results') {
      return (
        item.itemType === 'before_after' ||
        item.category === 'Before & After Results'
      );
    }
    if (selectedCategory === 'Facial Treatments') {
      return (
        item.category === 'Facial Treatments' ||
        item.category === 'Facials & Skin'
      );
    }
    if (selectedCategory === 'Eyelash Lifts') {
      return item.category === 'Eyelash Lifts' || item.category === 'Lashes';
    }
    if (selectedCategory === 'Brow Treatments') {
      return (
        item.category === 'Brow Treatments' ||
        item.category === 'Brows' ||
        item.category === 'Permanent Makeup'
      );
    }
    return item.category === selectedCategory;
  });
}

/**
 * Returns unique, valid MP4 video entries for the Video Gallery,
 * guaranteeing zero duplicate video IDs or video file URLs.
 */
export function getUniqueGalleryVideos(
  videos: GalleryVideoItem[]
): GalleryVideoItem[] {
  const seenIds = new Set<string>();
  const seenUrls = new Set<string>();
  const unique: GalleryVideoItem[] = [];

  for (const video of videos) {
    const cleanUrl = (video.videoUrl ?? '').trim();
    if (!cleanUrl || !cleanUrl.toLowerCase().endsWith('.mp4')) {
      continue;
    }
    if (seenIds.has(video.id) || seenUrls.has(cleanUrl)) {
      continue;
    }
    seenIds.add(video.id);
    seenUrls.add(cleanUrl);
    unique.push({
      ...video,
      videoUrl: cleanUrl,
    });
  }

  return unique;
}




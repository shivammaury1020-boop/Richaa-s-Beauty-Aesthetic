import {
  collection,
  doc,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  where,
  type DocumentData,
  type Unsubscribe,
} from 'firebase/firestore';
import {
  CLIENT_GALLERY_RESULTS,
  INITIAL_BUSINESS_CONFIG,
  INITIAL_GALLERY,
  INITIAL_QUALIFICATIONS,
  INITIAL_SERVICES,
} from '../data/initialData';
import { OperationType, db, handleFirestoreError } from '../lib/firebase';
import {
  STATIC_CERTIFICATE_ASSETS,
  mergeGalleryItems,
  mergeQualificationLists,
  normalizeCertificateDocumentUrl,
  normalizeTreatwellBookingUrl,
  reconcileQualificationsWithStorageStatus,
  type ServerCertificateStatusItem,
} from '../utils/siteLogic';
import type {
  BusinessConfig,
  ClientReview,
  ContactEnquiry,
  GalleryItem,
  QualificationRecord,
  TreatmentService,
} from '../types/site';

const SETTINGS_DOC_ID = 'main';

function makeDocId(prefix: string): string {
  const rand = Math.random().toString(36).slice(2, 8);
  return `${prefix}-${Date.now()}-${rand}`;
}

function mapDocToService(id: string, data: DocumentData): TreatmentService {
  return {
    id,
    slug: String(data.slug || id),
    name: String(data.name || ''),
    category: data.category || 'Lashes',
    serviceGroup: data.serviceGroup || 'Eyelash Extensions',
    shortDescription: String(data.shortDescription || ''),
    fullDescription: String(data.fullDescription || ''),
    benefits: Array.isArray(data.benefits) ? data.benefits.map(String) : [],
    treatmentSteps: Array.isArray(data.treatmentSteps)
      ? data.treatmentSteps.map(String)
      : [],
    aftercareNotes: Array.isArray(data.aftercareNotes)
      ? data.aftercareNotes.map(String)
      : [],
    image: String(data.image || ''),
    imageAlt: String(data.imageAlt || data.name || ''),
    icon: data.icon || 'sparkles',
    priceLabel:
      typeof data.priceLabel === 'string' && data.priceLabel.trim().length > 0
        ? data.priceLabel.trim()
        : null,
    promoPriceLabel:
      typeof data.promoPriceLabel === 'string' &&
      data.promoPriceLabel.trim().length > 0
        ? data.promoPriceLabel.trim()
        : null,
    durationLabel:
      typeof data.durationLabel === 'string' &&
      data.durationLabel.trim().length > 0
        ? data.durationLabel.trim()
        : null,
    pricingNotes:
      typeof data.pricingNotes === 'string' &&
      data.pricingNotes.trim().length > 0
        ? data.pricingNotes.trim()
        : null,
    featured: Boolean(data.featured),
    active: data.active !== false,
    sortOrder: typeof data.sortOrder === 'number' ? data.sortOrder : 50,
  };
}

function mapDocToGallery(id: string, data: DocumentData): GalleryItem {
  return {
    id,
    title: String(data.title || ''),
    category: data.category || 'Salon Environment',
    caption: String(data.caption || ''),
    itemType: data.itemType === 'before_after' ? 'before_after' : 'standard',
    image: String(data.image || ''),
    beforeImage:
      typeof data.beforeImage === 'string' && data.beforeImage.length > 0
        ? data.beforeImage
        : undefined,
    imageAlt: String(data.imageAlt || data.title || ''),
    isPlaceholder: Boolean(data.isPlaceholder),
    visible: data.visible !== false,
  };
}

function mapDocToBusinessConfig(data: DocumentData): BusinessConfig {
  return {
    brandName: String(data.brandName || INITIAL_BUSINESS_CONFIG.brandName),
    tagline: String(data.tagline ?? INITIAL_BUSINESS_CONFIG.tagline),
    businessDescription: String(
      data.businessDescription ?? INITIAL_BUSINESS_CONFIG.businessDescription
    ),
    logoUrl: String(data.logoUrl ?? ''),
    phoneDisplay: String(
      data.phoneDisplay || INITIAL_BUSINESS_CONFIG.phoneDisplay
    ),
    phoneHref: String(data.phoneHref || INITIAL_BUSINESS_CONFIG.phoneHref),
    whatsappDigits: String(
      data.whatsappDigits || INITIAL_BUSINESS_CONFIG.whatsappDigits
    ),
    whatsappCta: String(data.whatsappCta || INITIAL_BUSINESS_CONFIG.whatsappCta),
    whatsappPrefill: String(
      data.whatsappPrefill || INITIAL_BUSINESS_CONFIG.whatsappPrefill
    ),
    email: String(data.email || INITIAL_BUSINESS_CONFIG.email),
    addressConfirmed:
      typeof data.addressText === 'string' &&
      data.addressText.trim().length > 0 &&
      !data.addressText.includes('awaiting final confirmation')
        ? Boolean(data.addressConfirmed ?? true)
        : true,
    addressText:
      typeof data.addressText === 'string' &&
      data.addressText.trim().length > 0 &&
      !data.addressText.includes('awaiting final confirmation')
        ? data.addressText
        : INITIAL_BUSINESS_CONFIG.addressText,
    openingHoursConfirmed: Boolean(data.openingHoursConfirmed),
    openingHoursText: String(
      data.openingHoursText ?? INITIAL_BUSINESS_CONFIG.openingHoursText
    ),
    bookingUrlConfigured:
      typeof data.bookingUrl === 'string' && data.bookingUrl.trim().length > 0
        ? Boolean(data.bookingUrlConfigured ?? true)
        : true,
    bookingUrl:
      typeof data.bookingUrl === 'string' && data.bookingUrl.trim().length > 0
        ? normalizeTreatwellBookingUrl(data.bookingUrl)
        : INITIAL_BUSINESS_CONFIG.bookingUrl,
    bookingProviderLabel:
      typeof data.bookingProviderLabel === 'string' &&
      data.bookingProviderLabel.trim().length > 0 &&
      !data.bookingProviderLabel.includes('Pending Confirmation')
        ? data.bookingProviderLabel
        : INITIAL_BUSINESS_CONFIG.bookingProviderLabel,
    bookingIntegrationMode:
      data.bookingIntegrationMode === 'api_ready'
        ? 'api_ready'
        : 'external_link',
    allowBookingEmbed: false,
    instagramConfigured: Boolean(data.instagramConfigured),
    instagramHandle: String(
      data.instagramHandle ?? INITIAL_BUSINESS_CONFIG.instagramHandle
    ),
    instagramUrl: String(data.instagramUrl ?? ''),
    reviewPlatformConfigured: Boolean(data.reviewPlatformConfigured),
    reviewPlatformName: String(
      data.reviewPlatformName ?? INITIAL_BUSINESS_CONFIG.reviewPlatformName
    ),
    reviewPlatformUrl: String(data.reviewPlatformUrl ?? ''),
    emailNotificationsEnabled: Boolean(data.emailNotificationsEnabled),
    notificationEmail: String(
      data.notificationEmail ?? INITIAL_BUSINESS_CONFIG.notificationEmail
    ),
  };
}

function mapDocToReview(id: string, data: DocumentData): ClientReview {
  return {
    id,
    clientName: String(data.clientName || ''),
    treatment: String(data.treatment || ''),
    rating: typeof data.rating === 'number' ? data.rating : 5,
    comment: String(data.comment || ''),
    dateLabel: String(data.dateLabel || ''),
    verifiedSource: String(data.verifiedSource || ''),
    published: Boolean(data.published),
  };
}

function mapDocToQualification(
  id: string,
  data: DocumentData
): QualificationRecord {
  const rawUrl = String(data.documentUrl || '').trim();
  const cleanUrl = rawUrl.toLowerCase().startsWith('data:')
    ? ''
    : rawUrl.slice(0, 2048);
  const normalizedUrl = normalizeCertificateDocumentUrl(cleanUrl, id);
  const staticAsset = STATIC_CERTIFICATE_ASSETS[id];
  const resolvedType: 'pdf' | 'image' =
    normalizedUrl && /\.(jpg|jpeg|png|webp)$/i.test(normalizedUrl)
      ? 'image'
      : data.documentType === 'image'
        ? 'image'
        : 'pdf';

  return {
    id,
    title: String(data.title || ''),
    institution: String(data.institution || ''),
    categoryLabel: String(data.categoryLabel || ''),
    description: String(data.description || ''),
    expectedFileName: String(data.expectedFileName || ''),
    documentUrl: normalizedUrl,
    pdfUrl:
      typeof data.pdfUrl === 'string' && data.pdfUrl.trim()
        ? data.pdfUrl.trim()
        : staticAsset?.pdfUrl,
    documentType: resolvedType,
    uploadedFileName:
      typeof data.uploadedFileName === 'string' && data.uploadedFileName.trim()
        ? data.uploadedFileName.trim()
        : staticAsset?.originalFileName,
    storagePath:
      typeof data.storagePath === 'string' && data.storagePath.trim()
        ? data.storagePath.trim()
        : staticAsset?.storagePath,
    mimeType:
      typeof data.mimeType === 'string' && data.mimeType.trim()
        ? data.mimeType.trim()
        : staticAsset?.mimeType,
    fileSize:
      typeof data.fileSize === 'number' && data.fileSize > 0
        ? data.fileSize
        : staticAsset?.fileSize,
    uploadedAt:
      typeof data.uploadedAt === 'string' && data.uploadedAt.trim()
        ? data.uploadedAt.trim()
        : undefined,
    altText: String(data.altText || data.title || ''),
    sortOrder: typeof data.sortOrder === 'number' ? data.sortOrder : 10,
  };
}

async function fetchCertificateStorageStatus(
  qualificationIds: string[]
): Promise<Record<string, ServerCertificateStatusItem> | null> {
  try {
    const idsParam = qualificationIds
      .map((id) => id.trim())
      .filter(Boolean)
      .join(',');
    const url = idsParam
      ? `/api/storage/certificates/status?ids=${encodeURIComponent(idsParam)}`
      : '/api/storage/certificates/status';
    const res = await fetch(url, {
      method: 'GET',
      headers: { Accept: 'application/json' },
    });
    if (!res.ok) return null;
    const data = (await res.json()) as {
      certificates?: Record<string, ServerCertificateStatusItem>;
    };
    return data.certificates ?? null;
  } catch {
    return null;
  }
}

// ============================================================================
// Public Real-Time Listeners
// ============================================================================

export function subscribeBusinessSettings(
  onData: (config: BusinessConfig) => void
): Unsubscribe {
  const ref = doc(db, 'business_settings', SETTINGS_DOC_ID);
  return onSnapshot(
    ref,
    (snap) => {
      if (snap.exists()) {
        onData(mapDocToBusinessConfig(snap.data()));
      }
    },
    (error) => {
      console.error('business_settings listener error:', error.message);
    }
  );
}

export function subscribeServices(
  onData: (services: TreatmentService[]) => void
): Unsubscribe {
  const q = query(collection(db, 'services'), where('active', '==', true));

  return onSnapshot(
    q,
    (snap) => {
      if (snap.empty) {
        onData(INITIAL_SERVICES);
        return;
      }
      const list = snap.docs
        .map((d) => mapDocToService(d.id, d.data()))
        .sort((a, b) => (a.sortOrder ?? 50) - (b.sortOrder ?? 50));
      onData(list);
    },
    (error) => {
      console.error('services listener error:', error.message);
    }
  );
}

export function subscribeGallery(
  onData: (items: GalleryItem[]) => void
): Unsubscribe {
  const q = query(
    collection(db, 'gallery_images'),
    where('visible', '==', true)
  );

  return onSnapshot(
    q,
    (snap) => {
      if (snap.empty) {
        onData(INITIAL_GALLERY);
        return;
      }
      const list = snap.docs.map((d) => mapDocToGallery(d.id, d.data()));
      const merged = mergeGalleryItems(CLIENT_GALLERY_RESULTS, list);
      onData(merged.filter((item) => item.visible));
    },
    (error) => {
      console.error('gallery_images listener error:', error.message);
    }
  );
}

export function subscribeReviews(
  onData: (reviews: ClientReview[]) => void
): Unsubscribe {
  const q = query(collection(db, 'reviews'), where('published', '==', true));

  return onSnapshot(
    q,
    (snap) => {
      onData(snap.docs.map((d) => mapDocToReview(d.id, d.data())));
    },
    (error) => {
      console.error('reviews listener error:', error.message);
    }
  );
}

export function subscribeQualifications(
  onData: (qualifications: QualificationRecord[]) => void
): Unsubscribe {
  const q = query(collection(db, 'qualifications'));

  return onSnapshot(
    q,
    async (snap) => {
      const docsMap = new Map<string, QualificationRecord>();
      for (const d of snap.docs) {
        docsMap.set(d.id, mapDocToQualification(d.id, d.data()));
      }

      const merged = mergeQualificationLists(INITIAL_QUALIFICATIONS, docsMap);
      const statusMap = await fetchCertificateStorageStatus(
        merged.map((item) => item.id)
      );
      const { reconciled } = reconcileQualificationsWithStorageStatus(
        merged,
        statusMap
      );

      onData(reconciled);
    },
    (error) => {
      console.error('qualifications listener error:', error.message);
    }
  );
}

// ============================================================================
// Public Write: Contact Form Enquiry
// ============================================================================

export async function createPublicEnquiry(input: {
  fullName: string;
  email: string;
  phone: string;
  treatmentInterest: string;
  message: string;
}): Promise<ContactEnquiry> {
  const id = makeDocId('enq');
  const path = `enquiries/${id}`;
  const fullName = input.fullName.trim().slice(0, 120);
  const email = input.email.trim().slice(0, 200);
  const phone = (input.phone.trim() || 'Not provided').slice(0, 40);
  const treatmentInterest = (
    input.treatmentInterest.trim() || 'General Enquiry'
  ).slice(0, 140);
  const message = input.message.trim().slice(0, 2500);

  try {
    await setDoc(doc(db, 'enquiries', id), {
      fullName,
      email,
      phone,
      treatmentInterest,
      message,
      status: 'New',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }

  return {
    id,
    fullName,
    email,
    phone,
    treatmentInterest,
    message,
    status: 'New',
    createdAt: new Date().toISOString(),
  };
}

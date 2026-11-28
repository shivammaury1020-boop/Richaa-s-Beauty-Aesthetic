import test from 'node:test';
import assert from 'node:assert/strict';
import {
  MAX_CERTIFICATE_SIZE_BYTES,
  OFFICIAL_TREATWELL_BOOKING_URL,
  PRICE_COMING_SOON,
  STATIC_CERTIFICATE_ASSETS,
  buildCertificateDownloadHref,
  buildWhatsAppUrl,
  filterGalleryByCategory,
  filterServicesByCategory,
  formatFileSize,
  formatServicePrice,
  getActiveTreatwellBookingUrl,
  getUniqueGalleryVideos,
  groupServicesForPricing,
  isValidCertificateStorageUrl,
  mergeGalleryItems,
  mergeQualificationLists,
  normalizeCertificateDocumentUrl,
  normalizeTreatwellBookingUrl,
  pathToRoute,
  reconcileQualificationsWithStorageStatus,
  resolveBookingDestination,
  routeToPath,
  slugifyTreatmentName,
  validateCertificateUploadFile,
  validateContactForm,
} from './siteLogic';
import {
  CLIENT_GALLERY_RESULTS,
  CLIENT_GALLERY_VIDEOS,
  INITIAL_GALLERY,
  INITIAL_QUALIFICATIONS,
} from '../data/initialData';
import type {
  BusinessConfig,
  QualificationRecord,
  TreatmentService,
} from '../types/site';

const sampleServices: TreatmentService[] = [
  {
    id: '1',
    slug: 'eyelash-extensions',
    name: 'Eyelash Extensions',
    category: 'Lashes',
    serviceGroup: 'Eyelash Extensions',
    shortDescription: 'Bespoke lash sets.',
    fullDescription: 'Detailed lash description.',
    benefits: ['Custom curl'],
    treatmentSteps: ['Consultation'],
    aftercareNotes: ['Keep dry 24h'],
    image: '/img/lashes.jpg',
    imageAlt: 'Eyelash Extensions',
    icon: 'eye',
    priceLabel: null,
    featured: true,
    active: true,
  },
  {
    id: '2',
    slug: 'brow-lamination',
    name: 'Brow Lamination',
    category: 'Brows',
    serviceGroup: 'Brow Lamination',
    shortDescription: 'Lifted, feathered brows.',
    fullDescription: 'Detailed brow lamination.',
    benefits: ['Fuller shape'],
    treatmentSteps: ['Mapping'],
    aftercareNotes: ['Brush daily'],
    image: '/img/brows.jpg',
    imageAlt: 'Brow Lamination',
    icon: 'feather',
    priceLabel: '£45',
    featured: true,
    active: true,
  },
  {
    id: '3',
    slug: 'hidden-treatment',
    name: 'Archived Treatment',
    category: 'Facials',
    serviceGroup: 'Facials',
    shortDescription: 'Inactive',
    fullDescription: 'Inactive',
    benefits: [],
    treatmentSteps: [],
    aftercareNotes: [],
    image: '/img/facial.jpg',
    imageAlt: 'Archived',
    icon: 'flower',
    priceLabel: null,
    featured: false,
    active: false,
  },
];

const baseConfig: BusinessConfig = {
  brandName: "Richaa's Beauty & Aesthetic",
  tagline: 'Enhancing Your Natural Beauty, One Treatment at a Time.',
  businessDescription: 'Over 5 years of experience in bespoke beauty.',
  logoUrl: '',
  phoneDisplay: '+44 7405 517720',
  phoneHref: 'tel:+447405517720',
  whatsappDigits: '+447405517720',
  whatsappCta: 'Chat With Us',
  whatsappPrefill: "Hi Richaa, I'd like to enquire about your beauty treatments.",
  email: 'richaajingar2424@gmail.com',
  addressConfirmed: false,
  addressText: 'Studio address awaiting final confirmation from the owner.',
  openingHoursConfirmed: false,
  openingHoursText: 'Opening hours awaiting confirmation.',
  bookingUrlConfigured: false,
  bookingUrl: '',
  bookingProviderLabel: 'External Booking System (Awaiting Owner Link)',
  bookingIntegrationMode: 'external_link',
  allowBookingEmbed: false,
  instagramConfigured: false,
  instagramHandle: '@richaasbeautyandaesthetic (Pending Confirmation)',
  instagramUrl: '',
  reviewPlatformConfigured: false,
  reviewPlatformName: 'Verified Review Platform',
  reviewPlatformUrl: '',
  emailNotificationsEnabled: false,
  notificationEmail: 'richaajingar2424@gmail.com',
};

test('formatServicePrice never invents prices and defaults to coming soon copy', () => {
  assert.equal(formatServicePrice(null), PRICE_COMING_SOON);
  assert.equal(formatServicePrice('   '), PRICE_COMING_SOON);
  assert.equal(formatServicePrice('£55'), '£55');
});

test('buildWhatsAppUrl formats UK number and encodes prefill message', () => {
  const url = buildWhatsAppUrl(
    '+447405517720',
    "Hi Richaa, I'd like to enquire about your beauty treatments."
  );
  assert.equal(
    url,
    "https://wa.me/447405517720?text=Hi%20Richaa%2C%20I'd%20like%20to%20enquire%20about%20your%20beauty%20treatments."
  );
});

test('validateContactForm rejects invalid submissions and accepts complete enquiries', () => {
  const invalid = validateContactForm({
    fullName: 'A',
    email: 'not-an-email',
    phone: '123',
    treatmentInterest: 'Lash Lifts',
    message: 'Short',
    consent: false,
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.fullName);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.phone);
  assert.ok(invalid.errors.message);
  assert.ok(invalid.errors.consent);

  const valid = validateContactForm({
    fullName: 'Amara Patel',
    email: 'amara@example.co.uk',
    phone: '+44 7700 900123',
    treatmentInterest: 'Bespoke Facials',
    message: 'I would love to ask about availability for a bespoke facial next week.',
    consent: true,
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test('filterServicesByCategory excludes inactive services and groups pricing categories', () => {
  assert.equal(filterServicesByCategory(sampleServices, 'All').length, 2);
  assert.equal(filterServicesByCategory(sampleServices, 'Lashes').length, 1);

  const grouped = groupServicesForPricing(sampleServices);
  assert.equal(grouped.length, 6);
  const lashesGroup = grouped.find((g) => g.category === 'Lashes');
  assert.equal(lashesGroup?.items[0].displayPrice, PRICE_COMING_SOON);
  const browsGroup = grouped.find((g) => g.category === 'Brows');
  assert.equal(browsGroup?.items[0].displayPrice, '£45');
});

test('resolveBookingDestination handles placeholder vs configured booking URL', () => {
  const unconfigured = resolveBookingDestination(baseConfig);
  assert.equal(unconfigured.isConfigured, false);
  assert.equal(unconfigured.url, null);

  const configured = resolveBookingDestination({
    ...baseConfig,
    bookingUrlConfigured: true,
    bookingUrl: 'https://www.fresha.com/a/richaas-beauty-aesthetic',
  });
  assert.equal(configured.isConfigured, true);
  assert.equal(configured.url, 'https://www.fresha.com/a/richaas-beauty-aesthetic');
});

test('slugifyTreatmentName formats clean URL slugs', () => {
  assert.equal(slugifyTreatmentName('Luxury Hydro Facial!'), 'luxury-hydro-facial');
});

test('routing round-trips public paths and blocks /admin routes by resolving to home', () => {
  assert.deepEqual(pathToRoute('/'), { page: 'home' });
  assert.deepEqual(pathToRoute('/services/brow-lamination'), {
    page: 'service-detail',
    slug: 'brow-lamination',
  });
  assert.equal(
    routeToPath({ page: 'service-detail', slug: 'brow-lamination' }),
    '/services/brow-lamination'
  );
  assert.deepEqual(pathToRoute('/gallery'), { page: 'gallery' });
  assert.deepEqual(pathToRoute('/pricing'), { page: 'pricing' });
  assert.deepEqual(pathToRoute('/admin'), { page: 'home' });
  assert.deepEqual(pathToRoute('/admin/appointments'), { page: 'home' });
  assert.deepEqual(pathToRoute('/admin/login'), { page: 'home' });
});

test('validateCertificateUploadFile removes 140 KB limit and accepts PDF, JPG, PNG up to 15 MB', () => {
  // 5 MB PDF (well over old 140 KB inline limit)
  const pdfResult = validateCertificateUploadFile({
    name: 'VTCT-Level-3-Diploma-in-Beauty-Therapy-Studies.pdf',
    type: 'application/pdf',
    size: 5 * 1024 * 1024,
  });
  assert.equal(pdfResult.valid, true);
  assert.equal(pdfResult.documentType, 'pdf');
  assert.equal(pdfResult.resolvedMimeType, 'application/pdf');

  // High-res PNG scan (3.2 MB)
  const pngResult = validateCertificateUploadFile({
    name: 'HOuSE-Foundation-Botulinum-Toxin.png',
    type: 'image/png',
    size: 3.2 * 1024 * 1024,
  });
  assert.equal(pngResult.valid, true);
  assert.equal(pngResult.documentType, 'image');
  assert.equal(pngResult.resolvedMimeType, 'image/png');

  // Empty file rejected
  const emptyResult = validateCertificateUploadFile({
    name: 'empty.pdf',
    type: 'application/pdf',
    size: 0,
  });
  assert.equal(emptyResult.valid, false);
  assert.ok(emptyResult.error?.includes('empty'));

  // File exceeding 15 MB rejected
  const oversizedResult = validateCertificateUploadFile({
    name: 'huge.pdf',
    type: 'application/pdf',
    size: MAX_CERTIFICATE_SIZE_BYTES + 1024,
  });
  assert.equal(oversizedResult.valid, false);
  assert.ok(oversizedResult.error?.includes('15 MB'));

  // Unsupported format rejected
  const badFormatResult = validateCertificateUploadFile({
    name: 'script.exe',
    type: 'application/x-msdownload',
    size: 2048,
  });
  assert.equal(badFormatResult.valid, false);
});

test('isValidCertificateStorageUrl and normalizeCertificateDocumentUrl map legacy /api/storage/ URLs to static root-relative paths', () => {
  assert.equal(
    isValidCertificateStorageUrl('data:application/pdf;base64,JVBERi0xLjQK'),
    false
  );
  assert.equal(
    isValidCertificateStorageUrl(
      'https://firebasestorage.googleapis.com/v0/b/bucket/o/certificates%2Fqual-1%2Fcert.pdf?alt=media'
    ),
    true
  );
  assert.equal(
    isValidCertificateStorageUrl(
      '/assets/certificates/qual-vtct-level-3/1795747656675-VTCT_Level_3_Diploma_in_Beauty_Therapy_Studies_page-0001.jpg'
    ),
    true
  );
  assert.equal(
    isValidCertificateStorageUrl(
      '/certificates/VTCT-Level-3-Diploma-in-Beauty-Therapy-Studies.pdf'
    ),
    true
  );
  assert.equal(formatFileSize(512 * 1024), '512.0 KB');
  assert.equal(formatFileSize(2.5 * 1024 * 1024), '2.50 MB');
  assert.equal(
    buildCertificateDownloadHref('/api/storage/certificates/qual-1/cert.pdf'),
    '/assets/certificates/qual-1/cert.pdf'
  );
  assert.equal(
    normalizeCertificateDocumentUrl(
      '/api/storage/certificates/qual-vtct-level-3/1795747656675-VTCT_Level_3_Diploma_in_Beauty_Therapy_Studies_page-0001.jpg',
      'qual-vtct-level-3'
    ),
    '/assets/certificates/qual-vtct-level-3/1795747656675-VTCT_Level_3_Diploma_in_Beauty_Therapy_Studies_page-0001.jpg'
  );
});

test('all 6 INITIAL_QUALIFICATIONS have verified static root-relative image and PDF paths for Vercel builds', () => {
  assert.equal(INITIAL_QUALIFICATIONS.length, 6);
  for (const qual of INITIAL_QUALIFICATIONS) {
    assert.ok(
      qual.documentUrl.startsWith('/assets/certificates/'),
      `Expected ${qual.id} documentUrl to start with /assets/certificates/, got ${qual.documentUrl}`
    );
    assert.ok(
      qual.pdfUrl && qual.pdfUrl.startsWith('/certificates/'),
      `Expected ${qual.id} pdfUrl to start with /certificates/, got ${qual.pdfUrl}`
    );
    assert.equal(qual.documentType, 'image');
    assert.ok(STATIC_CERTIFICATE_ASSETS[qual.id]?.available);
  }
});

test('Treatwell booking URL helpers always resolve exact official URL and normalize legacy Treatwell URLs', () => {
  assert.equal(
    OFFICIAL_TREATWELL_BOOKING_URL,
    'https://trea.tw/GFZVuQsjsSWT9dcBn'
  );
  assert.equal(
    getActiveTreatwellBookingUrl(baseConfig),
    'https://trea.tw/GFZVuQsjsSWT9dcBn'
  );
  assert.equal(
    normalizeTreatwellBookingUrl('https://www.treatwell.co.uk/place/richaas-beauty-aesthetic/'),
    'https://trea.tw/GFZVuQsjsSWT9dcBn'
  );
  assert.equal(
    normalizeTreatwellBookingUrl('  https://trea.tw/GFZVuQsjsSWT9dcBn  '),
    'https://trea.tw/GFZVuQsjsSWT9dcBn'
  );
  assert.equal(
    normalizeTreatwellBookingUrl(''),
    'https://trea.tw/GFZVuQsjsSWT9dcBn'
  );
});

test('mergeQualificationLists and reconcileQualificationsWithStorageStatus work both with server status and on Vercel static deployments (statusMap === null)', () => {
  const firestoreMap = new Map<string, QualificationRecord>();

  // Simulate all 6 existing Firestore records storing legacy /api/storage/certificates/... URLs + a 7th dynamic record
  for (const init of INITIAL_QUALIFICATIONS) {
    firestoreMap.set(init.id, {
      ...init,
      documentUrl: `/api/storage/certificates/${init.id}/1795748000-stale.jpg`,
      documentType: 'image',
      storagePath: `certificates/${init.id}/1795748000-stale.jpg`,
    });
  }
  firestoreMap.set('qual-extra-7', {
    id: 'qual-extra-7',
    title: 'Advanced Korean Facial Certificate',
    institution: 'Seoul Aesthetic Academy',
    categoryLabel: 'Advanced Skin',
    description: 'Glass-skin facial certification.',
    expectedFileName: 'Korean-Facial.pdf',
    documentUrl: '/api/storage/certificates/qual-extra-7/korean.jpg',
    documentType: 'image',
    altText: 'Original certificate for Advanced Korean Facial Certificate',
    sortOrder: 7,
  });

  const merged = mergeQualificationLists(INITIAL_QUALIFICATIONS, firestoreMap);
  assert.equal(merged.length, 7);

  // 1. Simulate Vercel static hosting where /api/storage/certificates/status is unavailable (statusMap === null)
  const vercelSummary = reconcileQualificationsWithStorageStatus(merged, null);
  assert.equal(vercelSummary.reconciled.length, 7);
  for (const init of INITIAL_QUALIFICATIONS) {
    const rec = vercelSummary.reconciled.find((q) => q.id === init.id);
    assert.ok(rec);
    assert.ok(
      rec.documentUrl.startsWith('/assets/certificates/'),
      `Vercel static build must resolve ${init.id} to /assets/certificates/...`
    );
    assert.ok(rec.pdfUrl?.startsWith('/certificates/'));
  }

  // 2. Simulate explicit server status map
  const summary = reconcileQualificationsWithStorageStatus(merged, {
    'qual-vtct-level-3': {
      available: true,
      fileName:
        '1795747656675-VTCT_Level_3_Diploma_in_Beauty_Therapy_Studies_page-0001.jpg',
      originalFileName:
        'VTCT Level 3 Diploma in Beauty Therapy Studies_page-0001.jpg',
      downloadUrl:
        '/api/storage/certificates/qual-vtct-level-3/1795747656675-VTCT_Level_3_Diploma_in_Beauty_Therapy_Studies_page-0001.jpg',
      storagePath:
        'certificates/qual-vtct-level-3/1795747656675-VTCT_Level_3_Diploma_in_Beauty_Therapy_Studies_page-0001.jpg',
      mimeType: 'image/jpeg',
      documentType: 'image',
      fileSize: 92490,
    },
    'qual-house-botulinum-toxin': {
      available: false,
      fileName: '',
      originalFileName: '',
      downloadUrl: '',
      storagePath: '',
      mimeType: '',
      documentType: 'pdf',
      fileSize: 0,
    },
  });

  assert.equal(summary.reconciled.length, 7);
  assert.deepEqual(summary.repairedIds, ['qual-vtct-level-3']);
  assert.equal(summary.missingBinaryIds.length, 6);

  const vtct = summary.reconciled.find((q) => q.id === 'qual-vtct-level-3');
  assert.equal(
    vtct?.documentUrl,
    '/assets/certificates/qual-vtct-level-3/1795747656675-VTCT_Level_3_Diploma_in_Beauty_Therapy_Studies_page-0001.jpg'
  );
  assert.equal(vtct?.title, 'VTCT Level 3 Diploma in Beauty Therapy Studies');
  assert.equal(
    vtct?.institution,
    'VTCT (Vocational Training Charitable Trust)'
  );

  // Missing binary files have dead local URL cleared so no broken 404 image renders, while preserving title & institution
  const house = summary.reconciled.find(
    (q) => q.id === 'qual-house-botulinum-toxin'
  );
  assert.equal(house?.documentUrl, '');
  assert.equal(house?.title, 'Foundation Botulinum Toxin');
  assert.equal(house?.institution, 'HOuSE');
});

test('gallery includes all 11 uploaded client images with zero duplicates, preserves existing items, and filters all requested categories', () => {
  assert.equal(CLIENT_GALLERY_RESULTS.length, 11);
  const uniquePaths = new Set(CLIENT_GALLERY_RESULTS.map((g) => g.image));
  assert.equal(uniquePaths.size, 11);
  assert.ok(
    CLIENT_GALLERY_RESULTS.every(
      (g) => g.image.startsWith('/assets/aistudio/') && !g.isPlaceholder && g.visible
    )
  );

  // Merge with existing Firestore docs (7 legacy + 1 duplicate of a client image)
  const legacyOnly = INITIAL_GALLERY.filter((g) => g.isPlaceholder);
  const merged = mergeGalleryItems(CLIENT_GALLERY_RESULTS, [
    ...legacyOnly,
    CLIENT_GALLERY_RESULTS[0],
  ]);

  assert.equal(merged.length, 11 + legacyOnly.length);
  const mergedImageSet = new Set(merged.map((g) => g.image));
  assert.equal(mergedImageSet.size, merged.length);

  assert.ok(filterGalleryByCategory(merged, 'Facial Treatments').length >= 2);
  assert.equal(filterGalleryByCategory(merged, 'Skin Rejuvenation').length, 3);
  assert.ok(filterGalleryByCategory(merged, 'Eyelash Lifts').length >= 2);
  assert.ok(filterGalleryByCategory(merged, 'Brow Treatments').length >= 4);
  assert.equal(filterGalleryByCategory(merged, 'Before & After Results').length, 10);
});

test('video gallery includes all 6 uploaded MP4 videos with zero duplicates and strips duplicate URLs', () => {
  const expectedFiles = [
    '/assets/aistudio/VID-20261122-WA0019_963082e0.mp4',
    '/assets/aistudio/VID-20261122-WA0017_e5c21304.mp4',
    '/assets/aistudio/VID-20261122-WA0015_e161741d.mp4',
    '/assets/aistudio/VID-20261122-WA0016_cc7c8fb1.mp4',
    '/assets/aistudio/VID-20261122-WA0020_2758ef03.mp4',
    '/assets/aistudio/VID-20261122-WA0024_e044b16d.mp4',
  ];

  assert.equal(CLIENT_GALLERY_VIDEOS.length, 6);
  const unique = getUniqueGalleryVideos([
    ...CLIENT_GALLERY_VIDEOS,
    CLIENT_GALLERY_VIDEOS[0],
    {
      ...CLIENT_GALLERY_VIDEOS[1],
      id: 'duplicate-url-video',
    },
  ]);

  assert.equal(unique.length, 6);
  const actualUrls = unique.map((v) => v.videoUrl);
  for (const expected of expectedFiles) {
    assert.ok(actualUrls.includes(expected), `Missing uploaded video ${expected}`);
  }
  assert.equal(new Set(actualUrls).size, 6);
  assert.equal(new Set(unique.map((v) => v.id)).size, 6);
});





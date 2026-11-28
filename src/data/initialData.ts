import type {
  BusinessConfig,
  ClientReview,
  ContactEnquiry,
  GalleryItem,
  GalleryVideoItem,
  QualificationRecord,
  TreatmentService,
  WebsiteContent,
} from '../types/site';

export const BRAND_IMAGES = {
  heroSalon: '/src/assets/images/hero_salon_unbranded_1795091356618.jpg',
  specialistPortrait: '/src/assets/images/about_specialist_clean_1795091357352.jpg',
  lashes: '/src/assets/images/treatment_lashes_1795091296064.jpg',
  brows: '/src/assets/images/treatment_brows_1795091294961.jpg',
  facial: '/src/assets/images/treatment_facial_1795091294386.jpg',
  aestheticsSkin: '/src/assets/images/treatment_aesthetics_skin_1795091295220.jpg',
  pmuLips: '/src/assets/images/treatment_pmu_lips_1795091312542.jpg',
  waxingSuite: '/src/assets/images/treatment_waxing_studio_1795091324547.jpg',
} as const;

export const INITIAL_BUSINESS_CONFIG: BusinessConfig = {
  brandName: "Richaa's Beauty & Aesthetic",
  tagline: 'Enhancing Your Natural Beauty, One Treatment at a Time.',
  businessDescription:
    'With over 5 years of experience in the beauty industry, we specialise in enhancing your natural beauty through personalised treatments. Dedicated to quality, confidence and making every client feel their most beautiful.',
  logoUrl: '',
  phoneDisplay: '+44 7405 517720',
  phoneHref: 'tel:+447405517720',
  whatsappDigits: '+447405517720',
  whatsappCta: 'Chat With Us',
  whatsappPrefill: "Hi Richaa, I'd like to enquire about your beauty treatments.",
  email: 'richaajingar2424@gmail.com',
  addressConfirmed: true,
  addressText:
    '150 Watford Road, Croxley Green, Rickmansworth, WD3 3BZ, England, United Kingdom.',
  openingHoursConfirmed: false,
  openingHoursText: 'Opening hours awaiting final confirmation.',
  bookingUrlConfigured: true,
  bookingUrl: 'https://trea.tw/GFZVuQsjsSWT9dcBn',
  bookingProviderLabel: 'Treatwell Online Booking — Beauty By Richaa',
  bookingIntegrationMode: 'external_link',
  allowBookingEmbed: false,
  instagramConfigured: false,
  instagramHandle: 'Instagram link awaiting confirmation',
  instagramUrl: '',
  reviewPlatformConfigured: false,
  reviewPlatformName: 'Verified Review Platform',
  reviewPlatformUrl: '',
  emailNotificationsEnabled: false,
  notificationEmail: 'richaajingar2424@gmail.com',
};

export const INITIAL_WEBSITE_CONTENT: WebsiteContent = {
  heroLabel: 'Premium Beauty & Aesthetics',
  heroHeading: 'Beauty That Celebrates You',
  heroDescription:
    'Discover personalised beauty and advanced aesthetic treatments designed to enhance your natural confidence.',
  aboutLabel: 'Meet Your Beauty Specialist',
  aboutHeading: 'Your Beauty, Our Passion',
  aboutIntro:
    'With over 5 years of experience in the beauty industry, Richaa is dedicated to delivering personalised beauty and aesthetic treatments with attention to detail, care and professionalism.',
  aboutExtended:
    'With over 5 years of experience in the beauty industry, we specialise in enhancing your natural beauty through personalised treatments. Dedicated to quality, confidence and making every client feel their most beautiful.',
  experienceHighlight: '5+ Years',
  servicesHeading: 'Treatments Designed Around You',
  whyChooseHeading: 'Beauty Care You Can Trust',
  galleryHeading: 'A Glimpse of Our Beauty World',
  reviewsHeading: 'Love From Our Clients',
  pricingHeading: 'Beauty Treatments & Pricing',
  bookingHeading: 'Book Your Beauty Appointment',
  contactHeading: "We'd Love to Hear From You",
};

export const INITIAL_SERVICES: TreatmentService[] = [
  {
    id: 'srv-eyelash-extensions',
    slug: 'eyelash-extensions',
    name: 'Eyelash Extensions',
    category: 'Lashes',
    serviceGroup: 'Eyelash Extensions',
    shortDescription:
      'Bespoke lash styling tailored to your natural eye shape for soft fullness, length and effortless definition.',
    fullDescription:
      'Each set of eyelash extensions is carefully mapped to complement your natural lash health and eye contours. From subtle classic elegance to soft textured fullness, every lash is placed with precision for a lightweight, comfortable finish.',
    benefits: [
      'Tailored curl, length and density mapped to your eye shape',
      'Lightweight finish designed for comfortable everyday wear',
      'Careful isolation technique focused on natural lash care',
    ],
    treatmentSteps: [
      'Personalised consultation to discuss your preferred style and natural lash strength',
      'Gentle lash cleansing and protective under-eye gel pad placement',
      'Precision individual lash placement in a calm, relaxing treatment suite',
      'Final check and tailored aftercare guidance for lasting retention',
    ],
    aftercareNotes: [
      'Avoid steam, excessive moisture and oil-based cleansers around the eyes for the first 24 hours.',
      'Brush lashes gently with a clean spoolie each morning to maintain alignment.',
      'Please enquire during booking if a patch test is required prior to your first appointment.',
    ],
    image: BRAND_IMAGES.lashes,
    imageAlt: 'Editorial photograph of refined natural eyelash extensions',
    icon: 'eye',
    priceLabel: null,
    promoPriceLabel: null,
    durationLabel: null,
    pricingNotes: null,
    featured: true,
    active: true,
    sortOrder: 1,
  },
  {
    id: 'srv-lash-lifts',
    slug: 'lash-lifts',
    name: 'Lash Lifts',
    category: 'Lashes',
    serviceGroup: 'Lash Lifts',
    shortDescription:
      'A gentle elevation of your natural lashes from the root to create an open, graceful curl without extensions.',
    fullDescription:
      'Ideal for clients who prefer to enhance their own natural lashes with minimal daily maintenance. A lash lift softly elevates and sets your natural lashes upward to brighten the eyes with a clean, polished look.',
    benefits: [
      'Enhances your own natural lashes with a soft, lifted curl',
      'Low-maintenance finish ideal for busy schedules and travel',
      'Can be paired with conditioning care for supple, glossy lashes',
    ],
    treatmentSteps: [
      'Assessment of natural lash length and selection of the most flattering shield size',
      'Thorough cleansing followed by gentle lifting and setting lotions',
      'Optional lash tinting to deepen colour from root to tip',
      'Nourishing conditioning finish and aftercare guidance',
    ],
    aftercareNotes: [
      'Keep lashes dry and avoid mascara or steam for the first 24 hours after treatment.',
      'Avoid rubbing the eye area and use gentle, oil-free cleansers.',
      'A patch test may be required prior to treatment — please confirm when booking.',
    ],
    image: BRAND_IMAGES.lashes,
    imageAlt: 'Editorial close-up of naturally lifted and curled eyelashes',
    icon: 'sparkles',
    priceLabel: null,
    promoPriceLabel: null,
    durationLabel: null,
    pricingNotes: null,
    featured: true,
    active: true,
    sortOrder: 2,
  },
  {
    id: 'srv-brow-lamination',
    slug: 'brow-lamination',
    name: 'Brow Lamination',
    category: 'Brows',
    serviceGroup: 'Brow Lamination',
    shortDescription:
      'Restructure and smooth brow hairs into a fuller, softly feathered silhouette tailored to your facial symmetry.',
    fullDescription:
      'Brow lamination gently realigns the direction of natural brow hairs to create a fuller, smoother and more symmetrical shape. Whether you prefer a softly brushed editorial lift or a neatly refined arch, every brow is styled to suit you.',
    benefits: [
      'Creates the appearance of fuller, sleeker and more uniform brows',
      'Helps tame unruly or downward-growing brow hairs',
      'Customisable from a subtle natural tidy to a softly feathered finish',
    ],
    treatmentSteps: [
      'Consultation and brow mapping to honour your natural bone structure',
      'Gentle restructuring and setting treatment tailored to hair texture',
      'Optional custom brow tinting and precision shaping',
      'Soothing conditioning serum and styling brush-through',
    ],
    aftercareNotes: [
      'Keep brows dry and avoid heavy skincare products on the brow area for 24 hours.',
      'Nourish hairs daily with a gentle conditioning oil as recommended during your visit.',
      'Please check patch-test guidance ahead of your appointment.',
    ],
    image: BRAND_IMAGES.brows,
    imageAlt: 'Editorial beauty photograph of laminated and sculpted eyebrows',
    icon: 'feather',
    priceLabel: null,
    promoPriceLabel: null,
    durationLabel: null,
    pricingNotes: null,
    featured: true,
    active: true,
    sortOrder: 3,
  },
  {
    id: 'srv-eyebrow-threading',
    slug: 'eyebrow-threading',
    name: 'Eyebrow Threading',
    category: 'Brows',
    serviceGroup: 'Threading',
    shortDescription:
      'Precision cotton-thread shaping for crisp, clean brow definition that respects delicate skin around the eyes.',
    fullDescription:
      'An ultra-precise hair removal technique using pure cotton thread to sculpt clean lines and balanced arches without applying heat or wax to delicate facial skin. Ideal for maintaining refined brow architecture.',
    benefits: [
      'Clean, crisp brow shaping with exceptional hair-by-hair accuracy',
      'Gentle on sensitive skin with no wax or heat applied to the brow area',
      'Tailored arch refinement designed to frame your eyes naturally',
    ],
    treatmentSteps: [
      'Quick consultation to confirm your ideal thickness and arch contour',
      'Cleansing of the brow area',
      'Precision cotton threading and careful trimming where needed',
      'Application of a calming soothing gel to comfort the skin',
    ],
    aftercareNotes: [
      'Avoid touching the freshly threaded area or applying heavy makeup immediately after treatment.',
      'Avoid saunas, intense heat or exfoliating products on the brow area for 24 hours.',
    ],
    image: BRAND_IMAGES.brows,
    imageAlt: 'Precisely shaped and framed eyebrows in warm natural studio light',
    icon: 'scissors',
    priceLabel: null,
    promoPriceLabel: null,
    durationLabel: null,
    pricingNotes: null,
    featured: false,
    active: true,
    sortOrder: 4,
  },
  {
    id: 'srv-eyebrow-tinting',
    slug: 'eyebrow-tinting',
    name: 'Eyebrow Tinting',
    category: 'Brows',
    serviceGroup: 'Tinting',
    shortDescription:
      'Custom-blended tinting to enrich natural brow colour, capture finer hairs and add balanced depth.',
    fullDescription:
      'Eyebrow tinting deepens and defines your natural brows using carefully selected shades matched to your hair tone and complexion. It brings subtle structure to sparse or lighter hairs for a polished look with minimal daily effort.',
    benefits: [
      'Shade tailored carefully to suit your complexion and hair tone',
      'Highlights fine, lighter hairs for a naturally fuller look',
      'Pairs effortlessly with eyebrow threading or brow lamination',
    ],
    treatmentSteps: [
      'Shade consultation to select a harmonious natural tone',
      'Gentle brow cleansing and skin preparation',
      'Controlled application of custom brow tint',
      'Careful removal and neat finish',
    ],
    aftercareNotes: [
      'Avoid oil-based cleansers and exfoliants over the brows to preserve colour longevity.',
      'Please enquire about patch testing prior to your first tinting appointment.',
    ],
    image: BRAND_IMAGES.brows,
    imageAlt: 'Naturally tinted and defined eyebrows on luminous skin',
    icon: 'droplet',
    priceLabel: null,
    promoPriceLabel: null,
    durationLabel: null,
    pricingNotes: null,
    featured: false,
    active: true,
    sortOrder: 5,
  },
  {
    id: 'srv-body-waxing',
    slug: 'body-waxing',
    name: 'Body Waxing',
    category: 'Waxing',
    serviceGroup: 'Body Waxing',
    shortDescription:
      'Hygienic, gentle waxing treatments performed in a private, serene suite for smooth, cared-for skin.',
    fullDescription:
      'Performed with strict hygiene standards and attentive care in a calm, discreet environment. Our body waxing treatments are designed to leave skin feeling comfortably smooth while prioritising skin comfort before and after removal.',
    benefits: [
      'Performed in a private, calm and hygienic treatment environment',
      'Attentive skin preparation and calming post-wax care',
      'Tailored approach for comfort across delicate and larger areas',
    ],
    treatmentSteps: [
      'Brief skin suitability check and cleansing of the treatment area',
      'Careful, controlled wax application and gentle removal',
      'Application of soothing post-wax lotion to calm the skin',
      'Tailored home care advice to keep skin soft and smooth',
    ],
    aftercareNotes: [
      'Avoid hot baths, steam rooms, heavy exercise and perfumed products for 24 hours.',
      'Wear loose, breathable clothing following body waxing treatments.',
    ],
    image: BRAND_IMAGES.waxingSuite,
    imageAlt: 'Calm luxury treatment room prepared with warm ivory linens and botanical oil',
    icon: 'sun',
    priceLabel: null,
    promoPriceLabel: null,
    durationLabel: null,
    pricingNotes: null,
    featured: false,
    active: true,
    sortOrder: 6,
  },
  {
    id: 'srv-bespoke-facials',
    slug: 'bespoke-facials',
    name: 'Bespoke Facials',
    category: 'Facials',
    serviceGroup: 'Facials',
    shortDescription:
      'Restorative, tailored facial rituals formulated around your skin’s unique needs for calm, radiant luminosity.',
    fullDescription:
      'Every skin tells its own story. Our bespoke facials begin with a thoughtful skin consultation so each step—from gentle cleansing and exfoliation to targeted masks and restorative hydration—is selected specifically for your skin on the day.',
    benefits: [
      'Fully personalised ritual adapted to your current skin condition',
      'Supports hydration, clarity and a healthy natural glow',
      'Deeply restorative experience in a peaceful treatment suite',
    ],
    treatmentSteps: [
      'Detailed skin consultation discussing your routine and goals',
      'Deep double cleanse and gentle skin refinement',
      'Targeted mask and nourishing serum infusion tailored to your skin',
      'Protective moisturiser, SPF finish and home skincare guidance',
    ],
    aftercareNotes: [
      'Allow active ingredients to settle by avoiding heavy makeup immediately afterwards where possible.',
      'Keep skin hydrated and wear daily broad-spectrum sun protection.',
    ],
    image: BRAND_IMAGES.facial,
    imageAlt: 'Client enjoying a calm bespoke luxury facial mask application',
    icon: 'flower',
    priceLabel: null,
    promoPriceLabel: null,
    durationLabel: null,
    pricingNotes: null,
    featured: true,
    active: true,
    sortOrder: 7,
  },
  {
    id: 'srv-microneedling',
    slug: 'microneedling',
    name: 'Microneedling',
    category: 'Aesthetics',
    serviceGroup: 'Microneedling',
    shortDescription:
      'Targeted aesthetic skin-renewal treatment designed to support smoother texture and revitalised skin tone.',
    fullDescription:
      'Microneedling is a results-focused aesthetic treatment designed to support the skin’s natural renewal response. Delivered with thorough consultation, careful hygiene and calm aftercare guidance, it focuses on refining skin texture and promoting a fresher complexion.',
    benefits: [
      'Supports natural skin renewal and refined surface texture',
      'Tailored consultation to assess suitability and personal skin goals',
      'Includes calming post-treatment care and clear recovery guidance',
    ],
    treatmentSteps: [
      'Comprehensive skin consultation and suitability assessment',
      'Thorough skin cleansing and sterile preparation',
      'Precision microneedling performed with targeted hydrating serums',
      'Soothing post-procedure finish and detailed aftercare instructions',
    ],
    aftercareNotes: [
      'Avoid active acids, retinoids, makeup and direct heat for the recommended recovery window.',
      'Apply gentle hydration and high-factor daily SPF while skin settles.',
    ],
    image: BRAND_IMAGES.aestheticsSkin,
    imageAlt: 'Minimalist aesthetic skincare serums and sterile facial tools on warm travertine',
    icon: 'sparkles',
    priceLabel: null,
    promoPriceLabel: null,
    durationLabel: null,
    pricingNotes: null,
    featured: true,
    active: true,
    sortOrder: 8,
  },
  {
    id: 'srv-skin-rejuvenation',
    slug: 'skin-rejuvenation',
    name: 'Skin Rejuvenation',
    category: 'Aesthetics',
    serviceGroup: 'Skin Rejuvenation',
    shortDescription:
      'Personalised aesthetic skin treatments focused on restoring radiance, smoothness and long-term skin confidence.',
    fullDescription:
      'Designed for dull, tired or uneven skin in need of refined vitality. Each skin rejuvenation appointment begins with a thoughtful evaluation of your skin barrier and goals to create a calm, progressive plan for luminous, healthy-looking skin.',
    benefits: [
      'Focuses on refreshed luminosity, supple hydration and smoother tone',
      'Personalised treatment approach respecting your skin barrier',
      'Thoughtful guidance on maintaining results between appointments',
    ],
    treatmentSteps: [
      'In-depth skin assessment and goal setting',
      'Gentle preparation and tailored rejuvenation protocol',
      'Barrier-supporting restorative serum and calming finish',
      'Personalised follow-up and daily care recommendations',
    ],
    aftercareNotes: [
      'Protect newly revitalised skin with daily broad-spectrum SPF.',
      'Use gentle, hydrating skincare for several days following treatment.',
    ],
    image: BRAND_IMAGES.aestheticsSkin,
    imageAlt: 'Luxury skin rejuvenation serums and linen towels in warm daylight',
    icon: 'sun',
    priceLabel: null,
    promoPriceLabel: null,
    durationLabel: null,
    pricingNotes: null,
    featured: true,
    active: true,
    sortOrder: 9,
  },
  {
    id: 'srv-permanent-makeup',
    slug: 'permanent-makeup',
    name: 'Permanent Makeup',
    category: 'Permanent Makeup',
    serviceGroup: 'Permanent Makeup',
    shortDescription:
      'Soft, understated cosmetic enhancement designed to bring lasting symmetry and effortless everyday refinement.',
    fullDescription:
      'Permanent makeup at Richaa’s Beauty & Aesthetic celebrates subtlety and natural proportion. Following a dedicated consultation, bespoke mapping and custom pigment selection, treatments are crafted to enhance your features gracefully and effortlessly.',
    benefits: [
      'Careful facial mapping and colour matching for natural-looking results',
      'Saves daily makeup time while preserving soft, authentic expression',
      'Dedicated consultation and clear healing guidance at every stage',
    ],
    treatmentSteps: [
      'Comprehensive consultation covering suitability, shape and shade preferences',
      'Precision pre-draw mapping approved with you before treatment begins',
      'Careful, gentle pigment application with attention to detail',
      'Full healing and aftercare instructions with review guidance',
    ],
    aftercareNotes: [
      'Follow the tailored healing balm and cleansing guidance provided at your appointment.',
      'Avoid picking, steam, swimming and direct sun exposure during initial healing.',
      'A consultation and patch test are advised prior to permanent makeup treatments.',
    ],
    image: BRAND_IMAGES.pmuLips,
    imageAlt: 'Natural editorial beauty portrait highlighting soft lip blush and refined brows',
    icon: 'heart',
    priceLabel: null,
    promoPriceLabel: null,
    durationLabel: null,
    pricingNotes: null,
    featured: false,
    active: true,
    sortOrder: 10,
  },
];

export const CLIENT_GALLERY_RESULTS: GalleryItem[] = [
  {
    id: 'gal-client-hydrating-facial',
    title: 'Hydrating Facial Transformation',
    category: 'Facial Treatments',
    caption:
      'Before and after hydrating facial by Richaa Jingar — visibly refined pores with luminous, dewy skin.',
    itemType: 'before_after',
    image: '/assets/aistudio/IMG-20261122-WA0030_a74bceb2.jpg',
    imageAlt:
      'Before and after hydrating facial showing refined pores and glowy, dewy skin by Richaa Jingar',
    isPlaceholder: false,
    visible: true,
  },
  {
    id: 'gal-client-radiant-facial-glow',
    title: 'Glass-Skin Facial Glow',
    category: 'Facial Treatments',
    caption:
      'Side-by-side complexion transformation revealing deeply hydrated, radiant skin immediately after treatment.',
    itemType: 'before_after',
    image: '/assets/aistudio/IMG-20261122-WA0027_e081e428.jpg',
    imageAlt:
      'Before and after facial treatment showing radiant, deeply hydrated glass-skin finish',
    isPlaceholder: false,
    visible: true,
  },
  {
    id: 'gal-client-skin-calming-rejuvenation',
    title: 'Calming Skin Rejuvenation',
    category: 'Skin Rejuvenation',
    caption:
      'Before and after tailored skin rejuvenation restoring smoother texture and balanced complexion clarity.',
    itemType: 'before_after',
    image: '/assets/aistudio/IMG-20261122-WA0025_01263c8f.jpg',
    imageAlt:
      'Before and after skin rejuvenation treatment showing calmer, smoother complexion clarity',
    isPlaceholder: false,
    visible: true,
  },
  {
    id: 'gal-client-skin-brightening-renewal',
    title: 'Brightening Skin Rejuvenation',
    category: 'Skin Rejuvenation',
    caption:
      'Noticeable luminosity, refined pore texture and even skin tone following bespoke aesthetic skin therapy.',
    itemType: 'before_after',
    image: '/assets/aistudio/IMG-20261122-WA0023_41c8b987.jpg',
    imageAlt:
      'Side-by-side before and after skin rejuvenation displaying brighter, smoother skin tone',
    isPlaceholder: false,
    visible: true,
  },
  {
    id: 'gal-client-dewy-skin-rejuvenation',
    title: 'Dewy Complexion Rejuvenation',
    category: 'Skin Rejuvenation',
    caption:
      'Restorative skin rejuvenation delivering visibly plump hydration and refreshed natural radiance.',
    itemType: 'before_after',
    image: '/assets/aistudio/IMG-20261122-WA0029_463bd2ac.jpg',
    imageAlt:
      'Side-by-side skin rejuvenation comparison highlighting luminous, dewy skin hydration',
    isPlaceholder: false,
    visible: true,
  },
  {
    id: 'gal-client-lash-lift-blue-eyes',
    title: 'Natural Eyelash Lift & Curl',
    category: 'Eyelash Lifts',
    caption:
      'Before and after eyelash lift creating an effortlessly elevated, wide-eyed natural lash curl.',
    itemType: 'before_after',
    image: '/assets/aistudio/IMG-20261122-WA0028_9bba09ff.jpg',
    imageAlt:
      'Before and after natural eyelash lift by Beauty By Richaa showing lifted, curled eyelashes',
    isPlaceholder: false,
    visible: true,
  },
  {
    id: 'gal-client-lash-lift-tint',
    title: 'Signature Lash Lift & Tint',
    category: 'Eyelash Lifts',
    caption:
      'Elevated, dark-tinted natural lashes sculpted from the root for low-maintenance daily definition.',
    itemType: 'before_after',
    image: '/assets/aistudio/IMG-20261122-WA0026_f4526dd2.jpg',
    imageAlt:
      'Before and after eyelash lift and tint by Beauty By Richaa highlighting dramatic natural lash lift',
    isPlaceholder: false,
    visible: true,
  },
  {
    id: 'gal-client-brow-definition-transformation',
    title: 'Sculpted Brow Enhancement',
    category: 'Brow Treatments',
    caption:
      'Before and after precision brow styling creating symmetrical arch definition and balanced fullness.',
    itemType: 'before_after',
    image: '/assets/aistudio/IMG-20261122-WA0022_01c43591.jpg',
    imageAlt:
      'Before and after eyebrow treatment showing sculpted, fuller and symmetrically framed brows',
    isPlaceholder: false,
    visible: true,
  },
  {
    id: 'gal-client-brow-mapping-refinement',
    title: 'Precision Brow Artistry',
    category: 'Brow Treatments',
    caption:
      'Bespoke brow mapping and pigment definition tailored harmoniously to natural facial features.',
    itemType: 'before_after',
    image: '/assets/aistudio/IMG-20261122-WA0021_725ccf14.jpg',
    imageAlt:
      'Before and after precision brow artistry showcasing refined shape and even pigment fullness',
    isPlaceholder: false,
    visible: true,
  },
  {
    id: 'gal-client-brow-before-after-studio',
    title: 'Tailored Brow Transformation',
    category: 'Brow Treatments',
    caption:
      'Before and after brow transformation enhancing sparse arches with rich, natural-looking structure.',
    itemType: 'before_after',
    image: '/assets/aistudio/IMG-20261122-WA0031_25016421.jpg',
    imageAlt:
      'Before and after brow treatment comparison displaying fuller, sharply sculpted arches',
    isPlaceholder: false,
    visible: true,
  },
  {
    id: 'gal-client-brow-result-portrait',
    title: 'Bespoke Powder Brow Result',
    category: 'Brow Treatments',
    caption:
      'Close-up finished brow treatment result showcasing soft shaded definition and balanced symmetry.',
    itemType: 'standard',
    image: '/assets/aistudio/IMG-20261122-WA0014_86463900.jpg',
    imageAlt:
      'Close-up finished powder brow treatment result showing natural shaded eyebrow symmetry',
    isPlaceholder: false,
    visible: true,
  },
];

export const INITIAL_GALLERY: GalleryItem[] = [
  ...CLIENT_GALLERY_RESULTS,
  {
    id: 'gal-1',
    title: 'The Treatment Suite',
    category: 'Salon Environment',
    caption: 'A serene, sunlit setting designed for calm, unhurried beauty appointments.',
    itemType: 'standard',
    image: BRAND_IMAGES.heroSalon,
    imageAlt: 'Sunlit luxury beauty and aesthetics suite with arched mirrors and cream seating',
    isPlaceholder: true,
    visible: true,
  },
  {
    id: 'gal-2',
    title: 'Soft Natural Lash Artistry',
    category: 'Lashes',
    caption: 'Wispy, balanced lash styling tailored to complement your natural eye shape.',
    itemType: 'standard',
    image: BRAND_IMAGES.lashes,
    imageAlt: 'Editorial preview of wispy natural eyelash extensions',
    isPlaceholder: true,
    visible: true,
  },
  {
    id: 'gal-3',
    title: 'Feathered Brow Lamination',
    category: 'Brows',
    caption: 'Lifted, sculpted brow contours crafted for natural fullness and harmony.',
    itemType: 'standard',
    image: BRAND_IMAGES.brows,
    imageAlt: 'Editorial preview of laminated and shaped eyebrows',
    isPlaceholder: true,
    visible: true,
  },
  {
    id: 'gal-4',
    title: 'Bespoke Restorative Facial',
    category: 'Facials & Skin',
    caption: 'Tailored skincare rituals centred on barrier comfort and radiant hydration.',
    itemType: 'standard',
    image: BRAND_IMAGES.facial,
    imageAlt: 'Editorial preview of a calming bespoke facial mask ritual',
    isPlaceholder: true,
    visible: true,
  },
  {
    id: 'gal-5',
    title: 'Aesthetic Skin Renewal',
    category: 'Facials & Skin',
    caption: 'Curated serums and refined tools supporting calm, luminous skin health.',
    itemType: 'standard',
    image: BRAND_IMAGES.aestheticsSkin,
    imageAlt: 'Editorial preview of aesthetic skincare serums on travertine stone',
    isPlaceholder: true,
    visible: true,
  },
  {
    id: 'gal-6',
    title: 'Understated Permanent Makeup',
    category: 'Permanent Makeup',
    caption: 'Soft, graceful enhancements designed around your natural features.',
    itemType: 'standard',
    image: BRAND_IMAGES.pmuLips,
    imageAlt: 'Editorial preview of understated natural permanent makeup',
    isPlaceholder: true,
    visible: true,
  },
  {
    id: 'gal-7',
    title: 'Calm Sanctuary Details',
    category: 'Salon Environment',
    caption: 'Warm ivory linens, botanical accents and meticulous attention to hygiene.',
    itemType: 'standard',
    image: BRAND_IMAGES.waxingSuite,
    imageAlt: 'Minimalist treatment bed with ivory organic linens and botanical oil',
    isPlaceholder: true,
    visible: true,
  },
];

/**
 * Genuine uploaded treatment videos for Beauty By Richaa Video Gallery.
 * Original MP4 files are preserved at native aspect ratio without cropping.
 */
export const CLIENT_GALLERY_VIDEOS: GalleryVideoItem[] = [
  {
    id: 'vid-natural-lash-lift-reveal',
    title: 'Natural Lash Lift Reveal',
    category: 'Eyelash Lifts',
    caption:
      'Real-time client reveal showcasing an effortless, wide-eyed natural lash lift straight from the treatment bed.',
    videoUrl: '/assets/aistudio/VID-20261122-WA0019_963082e0.mp4',
    ariaLabel: 'Play Natural Lash Lift Reveal video',
  },
  {
    id: 'vid-lip-blush-brow-artistry',
    title: 'Lip Blush & Brow Artistry',
    category: 'Permanent Makeup',
    caption:
      'Freshly completed soft lip blush pigment paired with sculpted brows and lifted lashes for balanced radiance.',
    videoUrl: '/assets/aistudio/VID-20261122-WA0017_e5c21304.mp4',
    ariaLabel: 'Play Lip Blush and Brow Artistry video',
  },
  {
    id: 'vid-signature-lash-lift-closeup',
    title: 'Signature Lash Lift & Tint Close-Up',
    category: 'Eyelash Lifts',
    caption:
      'Up-close finish highlighting root-to-tip elevation, seamless separation and glossy dark lash tint definition.',
    videoUrl: '/assets/aistudio/VID-20261122-WA0015_e161741d.mp4',
    ariaLabel: 'Play Signature Lash Lift and Tint Close-Up video',
  },
  {
    id: 'vid-lash-lift-before-after-reel',
    title: 'Lash Lift Before & After Reel',
    category: 'Before & After Results',
    caption:
      'Studio before-and-after transformation illustrating how a bespoke lash lift opens and frames the eyes naturally.',
    videoUrl: '/assets/aistudio/VID-20261122-WA0016_cc7c8fb1.mp4',
    ariaLabel: 'Play Lash Lift Before and After Reel video',
    isBeforeAfter: true,
  },
  {
    id: 'vid-brow-lamination-before-after-reel',
    title: 'Brow Lamination Before & After Reel',
    category: 'Brow Treatments',
    caption:
      'Before-and-after brow lamination reel creating fuller, softly brushed-up arches tailored to natural symmetry.',
    videoUrl: '/assets/aistudio/VID-20261122-WA0020_2758ef03.mp4',
    ariaLabel: 'Play Brow Lamination Before and After Reel video',
    isBeforeAfter: true,
  },
  {
    id: 'vid-lifted-lashes-studio-result',
    title: 'Lifted Lashes Studio Result',
    category: 'Eyelash Lifts',
    caption:
      'Finished studio treatment clip capturing soft, curled natural lashes with long-lasting everyday elegance.',
    videoUrl: '/assets/aistudio/VID-20261122-WA0024_e044b16d.mp4',
    ariaLabel: 'Play Lifted Lashes Studio Result video',
  },
];

/** Strictly empty by default: never fabricate client reviews or testimonials. */
export const INITIAL_REVIEWS: ClientReview[] = [];
export const INITIAL_ENQUIRIES: ContactEnquiry[] = [];

/**
 * Verified salon qualifications & certifications.
 * All certificate files are served from static root-relative public paths
 * (`/assets/certificates/...` and `/certificates/...`) so they load identically
 * in local Vite dev, AI Studio Preview, and production Vercel deployments.
 */
export const INITIAL_QUALIFICATIONS: QualificationRecord[] = [
  {
    id: 'qual-vtct-level-3',
    title: 'VTCT Level 3 Diploma in Beauty Therapy Studies',
    institution: 'VTCT (Vocational Training Charitable Trust)',
    categoryLabel: 'Beauty Therapy Diploma',
    description:
      'Advanced professional qualification covering comprehensive beauty therapy protocols, facial skincare, anatomy, physiology and salon hygiene standards.',
    expectedFileName: 'VTCT-Level-3-Diploma-in-Beauty-Therapy-Studies.pdf',
    documentUrl:
      '/assets/certificates/qual-vtct-level-3/1795747656675-VTCT_Level_3_Diploma_in_Beauty_Therapy_Studies_page-0001.jpg',
    pdfUrl: '/certificates/VTCT-Level-3-Diploma-in-Beauty-Therapy-Studies.pdf',
    documentType: 'image',
    uploadedFileName:
      'VTCT Level 3 Diploma in Beauty Therapy Studies_page-0001.jpg',
    storagePath:
      'certificates/qual-vtct-level-3/1795747656675-VTCT_Level_3_Diploma_in_Beauty_Therapy_Studies_page-0001.jpg',
    mimeType: 'image/jpeg',
    fileSize: 92490,
    uploadedAt: '2026-11-27T02:47:36.890Z',
    altText:
      'Original certificate for VTCT Level 3 Diploma in Beauty Therapy Studies awarded to Richaa',
    sortOrder: 1,
  },
  {
    id: 'qual-house-botulinum-toxin',
    title: 'Foundation Botulinum Toxin',
    institution: 'HOuSE',
    categoryLabel: 'Aesthetic Foundation Training',
    description:
      'Foundation aesthetic qualification in Botulinum Toxin clinical theory, facial anatomy assessment, safe consultation practice and treatment protocols.',
    expectedFileName: 'Foundation-Botulinum-Toxin-HOuSE.pdf',
    documentUrl:
      '/assets/certificates/qual-house-botulinum-toxin/WhatsApp_Image_2026-11-27_at_6.35.47_PM_2_.jpeg',
    pdfUrl: '/certificates/Foundation-Botulinum-Toxin-HOuSE.pdf',
    documentType: 'image',
    uploadedFileName: 'WhatsApp Image 2026-11-27 at 6.35.47 PM (2).jpeg',
    storagePath:
      'certificates/qual-house-botulinum-toxin/WhatsApp_Image_2026-11-27_at_6.35.47_PM_2_.jpeg',
    mimeType: 'image/jpeg',
    fileSize: 135126,
    uploadedAt: '2026-11-28T12:34:39.919Z',
    altText:
      'Original certificate for Foundation Botulinum Toxin issued by HOuSE',
    sortOrder: 2,
  },
  {
    id: 'qual-principle-eyebrow-lamination',
    title: 'Eyebrow Lamination Diploma',
    institution: 'Essex Hair & Beauty Academy / Principle',
    categoryLabel: 'Brow Artistry & Styling',
    description:
      'Specialist diploma in professional eyebrow lamination, hair restructuring, brow mapping symmetry, tint pairing and conditioning aftercare.',
    expectedFileName:
      'Eyebrow-Lamination-Diploma-Essex-Hair-Beauty-Academy-Principle.pdf',
    documentUrl:
      '/assets/certificates/qual-principle-eyebrow-lamination/WhatsApp_Image_2026-11-27_at_6.35.47_PM_1_.jpeg',
    pdfUrl:
      '/certificates/Eyebrow-Lamination-Diploma-Essex-Hair-Beauty-Academy-Principle.pdf',
    documentType: 'image',
    uploadedFileName: 'WhatsApp Image 2026-11-27 at 6.35.47 PM (1).jpeg',
    storagePath:
      'certificates/qual-principle-eyebrow-lamination/WhatsApp_Image_2026-11-27_at_6.35.47_PM_1_.jpeg',
    mimeType: 'image/jpeg',
    fileSize: 154457,
    uploadedAt: '2026-11-28T12:34:39.973Z',
    altText:
      'Original certificate for Eyebrow Lamination Diploma issued by Essex Hair & Beauty Academy / Principle',
    sortOrder: 3,
  },
  {
    id: 'qual-essex-lash-lifting-tinting',
    title: 'Eyelash Lifting & Tinting Diploma',
    institution: 'Essex Hair & Beauty Academy',
    categoryLabel: 'Natural Lash Enhancement',
    description:
      'Accredited diploma in natural eyelash lifting and custom lash tinting techniques, shield selection, patch testing and eye-area safety.',
    expectedFileName:
      'Eyelash-Lifting-and-Tinting-Diploma-Essex-Hair-Beauty-Academy.pdf',
    documentUrl:
      '/assets/certificates/qual-essex-lash-lifting-tinting/WhatsApp_Image_2026-11-27_at_6.35.47_PM.jpeg',
    pdfUrl:
      '/certificates/Eyelash-Lifting-and-Tinting-Diploma-Essex-Hair-Beauty-Academy.pdf',
    documentType: 'image',
    uploadedFileName: 'WhatsApp Image 2026-11-27 at 6.35.47 PM.jpeg',
    storagePath:
      'certificates/qual-essex-lash-lifting-tinting/WhatsApp_Image_2026-11-27_at_6.35.47_PM.jpeg',
    mimeType: 'image/jpeg',
    fileSize: 250303,
    uploadedAt: '2026-11-28T12:34:40.054Z',
    altText:
      'Original certificate for Eyelash Lifting & Tinting Diploma issued by Essex Hair & Beauty Academy',
    sortOrder: 4,
  },
  {
    id: 'qual-orane-pgd-cosmetology',
    title: 'Post Graduate Diploma in Cosmetology',
    institution: 'ORANE International',
    categoryLabel: 'Post Graduate Cosmetology',
    description:
      'Post-graduate cosmetology qualification encompassing advanced skin aesthetics, bespoke facial therapies, client consultation and beauty science.',
    expectedFileName:
      'Post-Graduate-Diploma-in-Cosmetology-ORANE-International.pdf',
    documentUrl:
      '/assets/certificates/qual-orane-pgd-cosmetology/WhatsApp_Image_2026-11-27_at_6.35.48_PM.jpeg',
    pdfUrl:
      '/certificates/Post-Graduate-Diploma-in-Cosmetology-ORANE-International.pdf',
    documentType: 'image',
    uploadedFileName: 'WhatsApp Image 2026-11-27 at 6.35.48 PM.jpeg',
    storagePath:
      'certificates/qual-orane-pgd-cosmetology/WhatsApp_Image_2026-11-27_at_6.35.48_PM.jpeg',
    mimeType: 'image/jpeg',
    fileSize: 254546,
    uploadedAt: '2026-11-28T12:34:40.184Z',
    altText:
      'Original certificate for Post Graduate Diploma in Cosmetology issued by ORANE International',
    sortOrder: 5,
  },
  {
    id: 'qual-harley-propen2-microneedling',
    title: 'Harley Street ProPen 2 Micro-Needling Course',
    institution: 'The Harley Laser Specialists',
    categoryLabel: 'Advanced Skin Rejuvenation',
    description:
      'Specialist Harley Street training in ProPen 2 micro-needling collagen induction therapy, sterile technique, depth control and skin recovery protocols.',
    expectedFileName:
      'Harley-Street-ProPen-2-Micro-Needling-Course-The-Harley-Laser-Specialists.pdf',
    documentUrl:
      '/assets/certificates/qual-harley-propen2-microneedling/WhatsApp_Image_2026-11-27_at_6.35.46_PM.jpeg',
    pdfUrl:
      '/certificates/Harley-Street-ProPen-2-Micro-Needling-Course-The-Harley-Laser-Specialists.pdf',
    documentType: 'image',
    uploadedFileName: 'WhatsApp Image 2026-11-27 at 6.35.46 PM.jpeg',
    storagePath:
      'certificates/qual-harley-propen2-microneedling/WhatsApp_Image_2026-11-27_at_6.35.46_PM.jpeg',
    mimeType: 'image/jpeg',
    fileSize: 100596,
    uploadedAt: '2026-11-28T12:34:39.895Z',
    altText:
      'Original certificate for Harley Street ProPen 2 Micro-Needling Course issued by The Harley Laser Specialists',
    sortOrder: 6,
  },
];



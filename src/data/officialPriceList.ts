export type OfficialPriceCategoryId =
  | 'hair-removal-women'
  | 'hair-removal-men'
  | 'facial-skin-treatments'
  | 'eyelash-extensions'
  | 'lash-treatments'
  | 'brow-treatments'
  | 'micropigmentation';

export interface StandardPriceItem {
  id: string;
  name: string;
  price: string;
  description?: string;
  note?: string;
}

export interface MultiMethodPriceItem {
  id: string;
  name: string;
  subtitle?: string;
  group: 'Face' | 'Body & Intimate';
  stripWax?: string;
  hotWax?: string;
  threading?: string;
}

export interface OfficialPriceCategory {
  id: OfficialPriceCategoryId;
  title: string;
  shortTitle: string;
  eyebrow: string;
  description: string;
  layout: 'matrix' | 'cards';
  items?: StandardPriceItem[];
  matrixItems?: MultiMethodPriceItem[];
}

export interface ParkingInfoEntry {
  id: string;
  label: string;
  details: string;
}

export const OFFICIAL_TREATWELL_URL =
  'https://trea.tw/GFZVuQsjsSWT9dcBn';

export const OFFICIAL_PARKING_INFO: ParkingInfoEntry[] = [
  {
    id: 'street-parking',
    label: 'Street Parking',
    details:
      'Free on the road outside, except weekdays between 12:00 PM and 1:00 PM.',
  },
  {
    id: 'weekend-parking',
    label: 'Weekend Parking',
    details: 'Free parking is available on weekends.',
  },
];

export const OFFICIAL_PRICE_CATEGORIES: OfficialPriceCategory[] = [
  {
    id: 'hair-removal-women',
    title: 'Hair Removal – Women',
    shortTitle: 'Hair Removal (Women)',
    eyebrow: 'Strip Wax · Hot Wax · Threading',
    description:
      'Precision facial threading alongside hygienic strip wax and gentle hot wax treatments tailored for lasting smoothness.',
    layout: 'matrix',
    matrixItems: [
      {
        id: 'hrw-eyebrows',
        name: 'Eyebrows',
        group: 'Face',
        hotWax: '£10',
        threading: '£7',
      },
      {
        id: 'hrw-lip',
        name: 'Lip',
        group: 'Face',
        hotWax: '£5',
        threading: '£4',
      },
      {
        id: 'hrw-chin',
        name: 'Chin',
        group: 'Face',
        hotWax: '£5',
        threading: '£5',
      },
      {
        id: 'hrw-sideburns',
        name: 'Sideburns',
        group: 'Face',
        hotWax: '£10',
        threading: '£10',
      },
      {
        id: 'hrw-cheeks',
        name: 'Cheeks',
        group: 'Face',
        hotWax: '£10',
        threading: '£8',
      },
      {
        id: 'hrw-brows-lip-chin',
        name: 'Brows, Lip & Chin',
        group: 'Face',
        hotWax: '£18',
        threading: '£15',
      },
      {
        id: 'hrw-forehead',
        name: 'Forehead',
        group: 'Face',
        hotWax: '£5',
        threading: '£5',
      },
      {
        id: 'hrw-full-face',
        name: 'Full Face',
        group: 'Face',
        hotWax: '£30',
        threading: '£25',
      },
      {
        id: 'hrw-nose',
        name: 'Nose',
        group: 'Face',
        hotWax: '£8',
      },
      {
        id: 'hrw-underarms',
        name: 'Underarms',
        group: 'Body & Intimate',
        stripWax: '£10',
        hotWax: '£15',
      },
      {
        id: 'hrw-full-arms',
        name: 'Full Arms',
        group: 'Body & Intimate',
        stripWax: '£18',
      },
      {
        id: 'hrw-half-arms',
        name: 'Half Arms',
        subtitle: '1/2 Arms',
        group: 'Body & Intimate',
        stripWax: '£15',
      },
      {
        id: 'hrw-half-leg',
        name: 'Half Leg',
        group: 'Body & Intimate',
        stripWax: '£15',
      },
      {
        id: 'hrw-three-quarter-leg',
        name: '3/4 Leg',
        group: 'Body & Intimate',
        stripWax: '£20',
      },
      {
        id: 'hrw-full-leg',
        name: 'Full Leg',
        group: 'Body & Intimate',
        stripWax: '£25',
      },
      {
        id: 'hrw-bikini-line',
        name: 'Bikini Line',
        group: 'Body & Intimate',
        stripWax: '£15',
        hotWax: '£18',
      },
      {
        id: 'hrw-extended-bikini',
        name: 'Extended Bikini',
        group: 'Body & Intimate',
        stripWax: '£20',
        hotWax: '£22',
      },
      {
        id: 'hrw-brazilian',
        name: 'Brazilian',
        group: 'Body & Intimate',
        stripWax: '£25',
        hotWax: '£30',
      },
      {
        id: 'hrw-hollywood',
        name: 'Hollywood',
        subtitle: 'Full Bikini',
        group: 'Body & Intimate',
        stripWax: '£30',
        hotWax: '£35',
      },
      {
        id: 'hrw-full-body-standard',
        name: 'Full Body',
        subtitle: 'Including Full Arms, Full Legs, Underarms & Hollywood',
        group: 'Body & Intimate',
        stripWax: '£95',
      },
      {
        id: 'hrw-full-body-complete',
        name: 'Full Body (Complete)',
        subtitle:
          'Including Full Arms, Full Legs, Underarms, Hollywood, Back, Chest & Buttock',
        group: 'Body & Intimate',
        stripWax: '£130',
      },
    ],
  },
  {
    id: 'hair-removal-men',
    title: 'Hair Removal – Men',
    shortTitle: 'Hair Removal (Men)',
    eyebrow: 'Grooming & Waxing',
    description:
      'Discreet, hygienic waxing services tailored specifically for male skin comfort and clean results.',
    layout: 'cards',
    items: [
      {
        id: 'hrm-chest',
        name: 'Chest',
        price: '£18',
        description: 'Smooth chest waxing with calming post-treatment care.',
      },
      {
        id: 'hrm-back',
        name: 'Back',
        price: '£25',
        description: 'Complete upper and lower back waxing in a private suite.',
      },
      {
        id: 'hrm-stomach',
        name: 'Stomach',
        price: '£17',
        description: 'Gentle abdominal waxing with soothing finish.',
      },
      {
        id: 'hrm-shoulders',
        name: 'Shoulders',
        price: '£15',
        description: 'Targeted shoulder waxing for clean grooming lines.',
      },
    ],
  },
  {
    id: 'facial-skin-treatments',
    title: 'Facial & Skin Treatments',
    shortTitle: 'Facials & Skin',
    eyebrow: 'Bespoke Skin Rituals & Microneedling',
    description:
      'Results-driven facials and clinical microneedling protocols tailored to restore clarity, hydration and radiance.',
    layout: 'cards',
    items: [
      {
        id: 'fst-anti-ageing-facial',
        name: 'Anti Ageing Facial',
        price: '£70',
        description:
          'Firming, restorative facial focused on skin elasticity, fine lines and luminous hydration.',
      },
      {
        id: 'fst-deep-cleansing-facial',
        name: 'Deep Cleansing Facial',
        price: '£65',
        description:
          'Clarifying treatment designed to decongest pores, rebalance oil and refresh the complexion.',
      },
      {
        id: 'fst-vitamin-c-facial',
        name: 'Vitamin C Facial',
        price: '£65',
        description:
          'Antioxidant brightening facial to revive dull, uneven skin tone with radiant vitality.',
      },
      {
        id: 'fst-korean-facial',
        name: 'Korean Facial',
        price: '£90',
        description:
          'Multi-step glass-skin facial ritual delivering deep barrier nourishment and dewy luminosity.',
      },
      {
        id: 'fst-microneedling-session',
        name: 'Microneedling – Per Session',
        price: '£100',
        description:
          'Single targeted collagen-induction session to refine texture and revitalise skin tone.',
      },
      {
        id: 'fst-microneedling-pkg-3',
        name: 'Microneedling – Package of 3',
        price: '£240',
        note: 'Course of 3 sessions',
        description:
          'Progressive three-session microneedling course for enhanced skin renewal results.',
      },
      {
        id: 'fst-microneedling-pkg-6',
        name: 'Microneedling – Package of 6',
        price: '£480',
        note: 'Course of 6 sessions',
        description:
          'Comprehensive six-session microneedling programme for long-term texture transformation.',
      },
    ],
  },
  {
    id: 'eyelash-extensions',
    title: 'Eyelash Extensions',
    shortTitle: 'Eyelash Extensions',
    eyebrow: 'Bespoke Lash Artistry',
    description:
      'Individually mapped lash extensions crafted for lightweight comfort, retention and graceful eye framing.',
    layout: 'cards',
    items: [
      {
        id: 'ext-classics',
        name: 'Classics',
        price: '£55',
        description:
          'One-to-one individual lash placement for timeless, natural-looking length and definition.',
      },
      {
        id: 'ext-hybrids',
        name: 'Hybrids',
        price: '£65',
        description:
          'A balanced blend of classic and soft volume fans for textured fullness and wispy depth.',
      },
      {
        id: 'ext-2-weeks-infills',
        name: '2 Weeks Infills',
        price: '£35–40',
        description:
          'Maintenance infill appointment to replenish growth and keep your lash set seamless.',
      },
      {
        id: 'ext-3-weeks-infills',
        name: '3 Weeks Infills',
        price: '£45–50',
        description:
          'Extended infill session restoring density and balanced symmetry at three weeks.',
      },
    ],
  },
  {
    id: 'lash-treatments',
    title: 'Lash Treatments',
    shortTitle: 'Lash Treatments',
    eyebrow: 'Natural Lash Elevation & Tint',
    description:
      'Low-maintenance natural lash lifts and custom tinting designed to open and brighten the eyes without extensions.',
    layout: 'cards',
    items: [
      {
        id: 'lash-lift',
        name: 'Lash Lift',
        price: '£50',
        description:
          'Gentle root-to-tip elevation creating a soft, lasting natural curl.',
      },
      {
        id: 'lash-lift-and-tint',
        name: 'Lash Lift and Tint',
        price: '£55',
        description:
          'Natural lash elevation paired with rich custom tinting for effortless daily definition.',
      },
      {
        id: 'korean-lash-lift',
        name: 'Korean Lash Lift',
        price: '£55',
        description:
          'Conditioning Korean lifting protocol for glossy, supple and gracefully curled lashes.',
      },
      {
        id: 'lash-tint',
        name: 'Lash Tint',
        price: '£12',
        description:
          'Deepens natural lash colour from root to tip for subtle, mascara-free polish.',
      },
    ],
  },
  {
    id: 'brow-treatments',
    title: 'Brow Treatments',
    shortTitle: 'Brow Treatments',
    eyebrow: 'Lamination & Custom Colour',
    description:
      'Sculpted brow lamination and bespoke tinting to frame your natural bone structure with soft symmetry.',
    layout: 'cards',
    items: [
      {
        id: 'brow-lamination',
        name: 'Brow Lamination',
        price: '£40',
        description:
          'Restructures and sets natural brow hairs into a fuller, softly feathered silhouette.',
      },
      {
        id: 'brow-lamination-with-tint',
        name: 'Brow Lamination with Tint',
        price: '£45',
        description:
          'Full brow lamination paired with custom-blended tinting for enhanced depth and polish.',
      },
      {
        id: 'brow-tint',
        name: 'Brow Tint',
        price: '£10',
        description:
          'Tailored colour enhancement highlighting finer hairs for balanced brow definition.',
      },
    ],
  },
  {
    id: 'micropigmentation',
    title: 'Micropigmentation',
    shortTitle: 'Micropigmentation',
    eyebrow: 'Semi-Permanent Cosmetic Enhancement',
    description:
      'Understated, bespoke permanent makeup artistry with tailored facial mapping and custom pigment matching.',
    layout: 'cards',
    items: [
      {
        id: 'micro-eyebrows',
        name: 'Eyebrows',
        price: '£180',
        description:
          'Bespoke brow micropigmentation tailored to your natural proportions and hair tone.',
      },
      {
        id: 'micro-lip-blush',
        name: 'Lip Blush',
        price: '£200',
        description:
          'Soft, sheer pigment infusion enhancing natural lip contour, symmetry and tint.',
      },
      {
        id: 'micro-top-up',
        name: 'Top-Up (5–6 Weeks)',
        price: 'From £100',
        description:
          'Refinement review session at 5–6 weeks to perfect colour retention and balance.',
      },
    ],
  },
];

export function countCategoryItems(category: OfficialPriceCategory): number {
  if (category.layout === 'matrix') {
    return category.matrixItems?.length ?? 0;
  }
  return category.items?.length ?? 0;
}

export function countTotalOfficialPriceItems(): number {
  return OFFICIAL_PRICE_CATEGORIES.reduce(
    (sum, category) => sum + countCategoryItems(category),
    0
  );
}

export function filterOfficialPriceCategories(
  selectedCategory: OfficialPriceCategoryId | 'all',
  searchQuery: string
): OfficialPriceCategory[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const byCategory =
    selectedCategory === 'all'
      ? OFFICIAL_PRICE_CATEGORIES
      : OFFICIAL_PRICE_CATEGORIES.filter((cat) => cat.id === selectedCategory);

  if (!normalizedQuery) {
    return byCategory;
  }

  return byCategory
    .map((category) => {
      if (category.title.toLowerCase().includes(normalizedQuery)) {
        return category;
      }

      if (category.layout === 'matrix' && category.matrixItems) {
        const matchedMatrix = category.matrixItems.filter(
          (row) =>
            row.name.toLowerCase().includes(normalizedQuery) ||
            (row.subtitle &&
              row.subtitle.toLowerCase().includes(normalizedQuery)) ||
            row.group.toLowerCase().includes(normalizedQuery)
        );
        if (matchedMatrix.length === 0) return null;
        return { ...category, matrixItems: matchedMatrix };
      }

      if (category.items) {
        const matchedItems = category.items.filter(
          (item) =>
            item.name.toLowerCase().includes(normalizedQuery) ||
            (item.description &&
              item.description.toLowerCase().includes(normalizedQuery)) ||
            (item.note && item.note.toLowerCase().includes(normalizedQuery))
        );
        if (matchedItems.length === 0) return null;
        return { ...category, items: matchedItems };
      }

      return null;
    })
    .filter((cat): cat is OfficialPriceCategory => cat !== null);
}

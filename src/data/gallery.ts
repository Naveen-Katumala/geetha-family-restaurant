export type GalleryCategory = 'All' | 'Garden & Exterior' | 'Interiors & Art' | 'Dining' | 'Menu Cards';

export interface GalleryPhoto {
  id: string;
  src: string;
  title: string;
  caption: string;
  category: Exclude<GalleryCategory, 'All'>;
  aspect: 'landscape' | 'portrait' | 'wide';
  alt: string;
}

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'exterior',
    src: '/images/exterior.jpg',
    title: 'Geetha Family Restaurant Exterior',
    caption:
      'The restaurant facade featuring the "Energy and Taste" tagline, Indian · Chinese · Tandoori · Party Gardens · Games signage, and hand-painted hummingbird mural.',
    category: 'Garden & Exterior',
    aspect: 'landscape',
    alt: 'Geetha Family Restaurant front exterior building with hummingbird mural and grand entrance',
  },
  {
    id: 'garden-dining',
    src: '/images/garden-dining.jpg',
    title: 'Geetha Gardens Outdoor Dining',
    caption:
      'Open-air seating on raised circular platforms with granite round tables, vibrant chairs, palm trees, sculptural pillars, and a colorful botanical perimeter mural.',
    category: 'Garden & Exterior',
    aspect: 'landscape',
    alt: 'Open-air dining tables on raised yellow circular platforms at Geetha Gardens',
  },
  {
    id: 'garden-gate',
    src: '/images/garden-gate.jpg',
    title: 'Geetha Gardens Entrance Gate',
    caption:
      'The welcoming wooden round emblem entrance leading directly into the landscaped outdoor garden seating and painted wall corridor.',
    category: 'Garden & Exterior',
    aspect: 'portrait',
    alt: 'Entrance gate with round wooden sign reading Geetha Gardens',
  },
  {
    id: 'lion-mural',
    src: '/images/lion-mural.jpg',
    title: 'Signature Lion Wall Mural',
    caption:
      'A bold hand-painted roaring lion artwork inside the restaurant carrying the Geetha Family Restaurant wall signature.',
    category: 'Interiors & Art',
    aspect: 'portrait',
    alt: 'Hand-painted roaring lion mural inside Geetha Family Restaurant',
  },
  {
    id: 'bamboo-interior',
    src: '/images/bamboo-interior.jpg',
    title: 'Bamboo Mural & Designer Wash Area',
    caption:
      'Lush green hand-painted bamboo wall artwork paired with a circular mirror and dual stone washbasins on a granite counter.',
    category: 'Interiors & Art',
    aspect: 'portrait',
    alt: 'Green bamboo mural wall with dual marble washbasins inside Geetha Family Restaurant',
  },
  {
    id: 'dining-experience',
    src: '/images/dining-experience.jpg',
    title: 'Evening Garden Dining',
    caption:
      'Guests enjoying freshly served naan and rich Indian curry in a copper handi around a signature granite garden table.',
    category: 'Dining',
    aspect: 'wide',
    alt: 'Guests dining on flatbread and curry served in a copper bowl at a granite round table',
  },
  {
    id: 'menu-biryanis',
    src: '/images/menu-biryanis.jpg',
    title: 'Biryanis & Thalis Menu Card',
    caption:
      'Original photographed menu page showing Biryanis Non Veg, Mutton Biryani, Biryanis Veg, and Geetha Special Thalis.',
    category: 'Menu Cards',
    aspect: 'portrait',
    alt: 'Original Geetha Family Restaurant Biryanis menu card',
  },
  {
    id: 'menu-curries',
    src: '/images/menu-curries.jpg',
    title: 'Fries & Curries Menu Card',
    caption:
      'Original photographed menu page covering Chicken Curries, Mutton Curries, Egg Curries, Sea Food Curries, and Veg Curries.',
    category: 'Menu Cards',
    aspect: 'portrait',
    alt: 'Original Geetha Family Restaurant Fries and Curries menu card',
  },
];

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'All',
  'Garden & Exterior',
  'Interiors & Art',
  'Dining',
  'Menu Cards',
];

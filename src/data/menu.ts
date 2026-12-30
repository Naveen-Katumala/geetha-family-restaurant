export type DietType = 'veg' | 'non-veg' | 'egg';

export interface MenuItem {
  id: string;
  name: string;
  /** Exact price in INR from the provided menu photo, or `null` when trimmed off the photo edge. */
  price: number | null;
  diet: DietType;
  /** Optional description printed directly on the menu (e.g. Thali contents). */
  description?: string;
  /** Optional tag grounded strictly in the item name (e.g. 'Family Pack', 'Pot Biryani', 'Thali'). */
  badge?: string;
  /** Set true if the price was trimmed/cropped on the supplied menu photograph. */
  priceCropped?: boolean;
}

export interface MenuCategory {
  id: string;
  title: string;
  section: 'Biryanis' | 'Fries & Curries';
  subtitle: string;
  diet: 'veg' | 'non-veg' | 'mixed';
  sourceImage: string;
  items: MenuItem[];
  footnote?: string;
}

/**
 * 100% faithful transcription from the two supplied menu photographs:
 *  - /images/menu-biryanis.jpg (BIRYANIS)
 *  - /images/menu-curries.jpg  (FRIES & CURRIES)
 *
 * No items or prices have been invented. Trimmed Veg Curry prices are kept as `null`
 * so visitors and the restaurant owner see honest "Ask at counter" labels.
 */
export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: 'biryanis-non-veg',
    title: 'Biryanis Non Veg',
    section: 'Biryanis',
    subtitle: 'Signature dum, fry, pot, gongura, ulavacharu & family pack biryanis',
    diet: 'mixed',
    sourceImage: '/images/menu-biryanis.jpg',
    items: [
      { id: 'bnv-1', name: 'Chicken Dhum Biryani', price: 240, diet: 'non-veg' },
      { id: 'bnv-2', name: 'Chicken Fry Biryani', price: 240, diet: 'non-veg' },
      { id: 'bnv-3', name: 'Prawns Biryani', price: 350, diet: 'non-veg' },
      { id: 'bnv-4', name: 'Chicken Moghlai Biryani', price: 300, diet: 'non-veg' },
      { id: 'bnv-5', name: 'Spl Chicken Biryani (Boneless)', price: 280, diet: 'non-veg', badge: 'House Special' },
      { id: 'bnv-6', name: 'Chicken Lollipop Biryani', price: 290, diet: 'non-veg' },
      { id: 'bnv-7', name: 'Chicken Pot Biryani', price: 380, diet: 'non-veg', badge: 'Pot Biryani' },
      { id: 'bnv-8', name: 'Geetha Spl Biryani', price: 650, diet: 'non-veg', badge: 'Signature' },
      { id: 'bnv-9', name: 'Spl Tangdi Biryani', price: 300, diet: 'non-veg', badge: 'House Special' },
      { id: 'bnv-10', name: 'Chicken Tikka Biryani (5pcs)', price: 300, diet: 'non-veg' },
      { id: 'bnv-11', name: 'Chicken Gongura Biryani', price: 290, diet: 'non-veg' },
      { id: 'bnv-12', name: 'Ulavacharu Chicken Biryani', price: 290, diet: 'non-veg' },
      { id: 'bnv-13', name: 'Chicken Family Pack Biryani', price: 720, diet: 'non-veg', badge: 'Family Pack' },
      { id: 'bnv-14', name: 'Egg Biryani', price: 180, diet: 'egg' },
      { id: 'bnv-15', name: 'Biryani Rice', price: 190, diet: 'veg' },
      {
        id: 'bnv-16',
        name: 'Geetha Spl Non Veg Thali',
        price: 1199,
        diet: 'non-veg',
        badge: 'Thali',
        description: 'Chicken Biryani, Chicken Starters 2, 1 Chicken Tandoori Joint, 2 Butter Naan, 2 Chicken Curry, 2 Boiled Egg',
      },
    ],
  },
  {
    id: 'mutton-biryani',
    title: 'Mutton Biryani',
    section: 'Biryanis',
    subtitle: 'Rich, aromatic mutton biryani preparations',
    diet: 'non-veg',
    sourceImage: '/images/menu-biryanis.jpg',
    items: [
      { id: 'mb-1', name: 'Mutton Fry Biryani', price: 350, diet: 'non-veg' },
      { id: 'mb-2', name: 'Mutton Pot Biryani', price: 520, diet: 'non-veg', badge: 'Pot Biryani' },
      { id: 'mb-3', name: 'Mutton Keema Biryani', price: 350, diet: 'non-veg' },
    ],
  },
  {
    id: 'biryanis-veg',
    title: 'Biryanis Veg',
    section: 'Biryanis',
    subtitle: 'Fragrant vegetarian biryanis and the Geetha Special Veg Thali',
    diet: 'veg',
    sourceImage: '/images/menu-biryanis.jpg',
    items: [
      { id: 'bv-1', name: 'Veg Biryani', price: 210, diet: 'veg' },
      { id: 'bv-2', name: 'Paneer Biryani', price: 250, diet: 'veg' },
      { id: 'bv-3', name: 'Mushroom Biryani', price: 250, diet: 'veg' },
      { id: 'bv-4', name: 'Kaju Paneer Biryani', price: 280, diet: 'veg' },
      { id: 'bv-5', name: 'Kaju Mushroom Biryani', price: 280, diet: 'veg' },
      { id: 'bv-6', name: 'Spl Paneer Biryani', price: 300, diet: 'veg', badge: 'House Special' },
      { id: 'bv-7', name: 'Spl Veg Biryani', price: 250, diet: 'veg', badge: 'House Special' },
      {
        id: 'bv-8',
        name: 'Geetha Spl Thali',
        price: 810,
        diet: 'veg',
        badge: 'Thali',
        description: 'Veg Biryani, Veg Starters 2, Veg Curries 2, 2 Butter Naan',
      },
    ],
  },
  {
    id: 'chicken-curries',
    title: 'Chicken Curries',
    section: 'Fries & Curries',
    subtitle: 'Bone-in and boneless Indian gravies & fries',
    diet: 'non-veg',
    sourceImage: '/images/menu-curries.jpg',
    items: [
      { id: 'cc-1', name: 'Chicken Curry With Bone', price: 260, diet: 'non-veg' },
      { id: 'cc-2', name: 'Chicken Fry With Bone', price: 280, diet: 'non-veg' },
      { id: 'cc-3', name: 'Chicken Curry Boneless', price: 300, diet: 'non-veg' },
      { id: 'cc-4', name: 'Kadai Chicken (Boneless)', price: 300, diet: 'non-veg' },
      { id: 'cc-5', name: 'Moghlai Chicken (Boneless)', price: 320, diet: 'non-veg' },
      { id: 'cc-6', name: 'Butter Chicken Boneless', price: 320, diet: 'non-veg' },
      { id: 'cc-7', name: 'Chicken Chettinadu Boneless', price: 320, diet: 'non-veg' },
      { id: 'cc-8', name: 'Kaju Chicken Curry (Boneless)', price: 350, diet: 'non-veg' },
      { id: 'cc-9', name: 'Chicken Tikka Masala', price: 320, diet: 'non-veg' },
      { id: 'cc-10', name: 'Punjabi Chicken', price: 300, diet: 'non-veg' },
      { id: 'cc-11', name: 'Chicken Afghani', price: 320, diet: 'non-veg' },
      { id: 'cc-12', name: 'Chicken Chatpata', price: 300, diet: 'non-veg' },
    ],
  },
  {
    id: 'mutton-curries',
    title: 'Mutton Curries',
    section: 'Fries & Curries',
    subtitle: 'Slow-cooked mutton curries and dry fry',
    diet: 'non-veg',
    sourceImage: '/images/menu-curries.jpg',
    items: [
      { id: 'mc-1', name: 'Mutton Afghani', price: 450, diet: 'non-veg' },
      { id: 'mc-2', name: 'Mutton Rogan Josh', price: 360, diet: 'non-veg' },
      { id: 'mc-3', name: 'Mutton Curry', price: 360, diet: 'non-veg' },
      { id: 'mc-4', name: 'Kadai Mutton', price: 360, diet: 'non-veg' },
      { id: 'mc-5', name: 'Mutton Fry', price: 400, diet: 'non-veg' },
    ],
  },
  {
    id: 'egg-curries',
    title: 'Egg Curries',
    section: 'Fries & Curries',
    subtitle: 'Classic egg preparations paired with roti or rice',
    diet: 'non-veg',
    sourceImage: '/images/menu-curries.jpg',
    items: [
      { id: 'ec-1', name: 'Egg Burji', price: 150, diet: 'egg' },
      { id: 'ec-2', name: 'Egg Curry', price: 180, diet: 'egg' },
      { id: 'ec-3', name: 'Egg Keema Curry', price: 180, diet: 'egg' },
    ],
  },
  {
    id: 'sea-food-curries',
    title: 'Sea Food Curries',
    section: 'Fries & Curries',
    subtitle: 'Fish and prawns curries and spiced fry',
    diet: 'non-veg',
    sourceImage: '/images/menu-curries.jpg',
    items: [
      { id: 'sf-1', name: 'Fish Curry', price: 360, diet: 'non-veg' },
      { id: 'sf-2', name: 'Prawns Curry', price: 360, diet: 'non-veg' },
      { id: 'sf-3', name: 'Kadai Prawns', price: 360, diet: 'non-veg' },
      { id: 'sf-4', name: 'Prawns Fry', price: 450, diet: 'non-veg' },
    ],
  },
  {
    id: 'curries-veg',
    title: 'Curries (Veg)',
    section: 'Fries & Curries',
    subtitle: 'Paneer, mushroom, kaju, dal & seasonal vegetable curries',
    diet: 'veg',
    sourceImage: '/images/menu-curries.jpg',
    footnote:
      'Prices for items below Veg Chatpat are cropped off the right edge of the supplied menu photo. To stay strictly accurate, they are marked "Ask at counter" until the full menu sheet is added.',
    items: [
      { id: 'vc-1', name: 'Mix Veg Curry', price: 180, diet: 'veg' },
      { id: 'vc-2', name: 'Kadai Veg', price: 240, diet: 'veg' },
      { id: 'vc-3', name: 'Veg Chettinadu', price: 240, diet: 'veg' },
      { id: 'vc-4', name: 'Veg Chatpat', price: 240, diet: 'veg' },
      { id: 'vc-5', name: 'Mushroom Masala', price: null, diet: 'veg', priceCropped: true },
      { id: 'vc-6', name: 'Babycorn Masala', price: null, diet: 'veg', priceCropped: true },
      { id: 'vc-7', name: 'Paneer Butter Masala', price: null, diet: 'veg', priceCropped: true },
      { id: 'vc-8', name: 'Kadai Paneer', price: null, diet: 'veg', priceCropped: true },
      { id: 'vc-9', name: 'Palak Paneer', price: null, diet: 'veg', priceCropped: true },
      { id: 'vc-10', name: 'Kaju Paneer', price: null, diet: 'veg', priceCropped: true },
      { id: 'vc-11', name: 'Methi Chaman', price: null, diet: 'veg', priceCropped: true },
      { id: 'vc-12', name: 'Punjabi Dhal Fry', price: null, diet: 'veg', priceCropped: true },
      { id: 'vc-13', name: 'Kaju Tomoto Curry', price: null, diet: 'veg', priceCropped: true },
      { id: 'vc-14', name: 'Plain Palak', price: null, diet: 'veg', priceCropped: true },
    ],
  },
];

export const SIGNATURE_HIGHLIGHTS = [
  {
    name: 'Geetha Spl Non Veg Thali',
    price: 1199,
    diet: 'non-veg' as DietType,
    categoryId: 'biryanis-non-veg',
    detail: 'Chicken Biryani · 2 Starters · 1 Tandoori Joint · 2 Butter Naan · 2 Chicken Curry · 2 Boiled Egg',
  },
  {
    name: 'Geetha Spl Thali (Veg)',
    price: 810,
    diet: 'veg' as DietType,
    categoryId: 'biryanis-veg',
    detail: 'Veg Biryani · 2 Veg Starters · 2 Veg Curries · 2 Butter Naan',
  },
  {
    name: 'Chicken Family Pack Biryani',
    price: 720,
    diet: 'non-veg' as DietType,
    categoryId: 'biryanis-non-veg',
    detail: 'Generous family-sized biryani pack for group dining & celebrations',
  },
  {
    name: 'Geetha Spl Biryani',
    price: 650,
    diet: 'non-veg' as DietType,
    categoryId: 'biryanis-non-veg',
    detail: 'The signature house biryani from the Biryanis Non Veg menu',
  },
];

export const TOTAL_MENU_ITEMS = MENU_CATEGORIES.reduce((sum, c) => sum + c.items.length, 0);

export function formatINR(price: number): string {
  return `₹${price.toLocaleString('en-IN')}`;
}

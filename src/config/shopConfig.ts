export type MenuCategory = 'Snacks' | 'Beverages' | 'Indian Sweets';

export type IllustrationType =
  | 'namkeen'
  | 'shail'
  | 'cold-drinks'
  | 'rasgulla'
  | 'milk-cake'
  | 'besan-laddu'
  | 'mawa-peda';

export interface MenuItem {
  id: string;
  name: string;
  hindiName: string;
  category: MenuCategory;
  /** Editable price in INR; shop owner can update in this file or via the Owner Editor */
  price: number;
  unit: string;
  description: string;
  image?: string;
  illustration?: IllustrationType;
  /** Flag for items like "Shail" whose spelling should be confirmed with the shop owner */
  isNameEditableNote?: boolean;
  popular?: boolean;
}

export interface OpeningHourEntry {
  id: string;
  label: string;
  timing: string;
}

export interface ShopConfig {
  /** Temporary shop name — easy to change here or in the Owner Editor */
  shopName: string;
  hindiHeroHeading: string;
  heroSubtitle: string;
  /** Placeholder WhatsApp number (include country code without +, e.g. 919876543210) */
  whatsappNumber: string;
  /** Display contact number placeholder */
  phoneDisplay: string;
  address: string;
  /** Editable Google Maps search query or address used for Map Embed & Directions */
  mapLocationQuery: string;
  currencySymbol: string;
  openingHours: OpeningHourEntry[];
}

export const HERO_BANNER_IMAGE = '/src/assets/images/hero_samosa_sweets_banner_1796103923371.jpg';

export const DEFAULT_SHOP_CONFIG: ShopConfig = {
  shopName: 'Samosa & Sweet Shop Khedi',
  hindiHeroHeading: 'स्वाद ऐसा, जो दिल जीत ले!',
  heroSubtitle:
    'Fresh Samosa, गरमा-गरम चाय, स्वादिष्ट Snacks और मिठाइयाँ – सब कुछ एक ही जगह।',
  // EDITABLE: Replace with the shop owner's real WhatsApp number (country code + 10 digits)
  whatsappNumber: '919634205935',
  // EDITABLE: Replace with the shop owner's real phone number
  phoneDisplay: '096342 05935',
  address:
    'Sharaka Kheri, Kiratpur – Muzzampur Narayan Road, Post Bhojpur, Uttar Pradesh, India',
  // EDITABLE: Update this query or paste exact lat,lng (e.g., "29.5135, 78.2045") when ready
  mapLocationQuery:
    'Sharaka Kheri, Kiratpur Muzzampur Narayan Road, Post Bhojpur, Uttar Pradesh, India',
  currencySymbol: '₹',
  // EDITABLE: Update shop opening and batch timings as needed
  openingHours: [
    { id: 'daily', label: 'Monday – Sunday (Open All Days)', timing: '7:00 AM – 9:30 PM' },
    { id: 'morning', label: 'Morning Fresh Samosa & Chai', timing: '7:30 AM – 12:00 PM' },
    { id: 'evening', label: 'Evening Snacks & Chowmein', timing: '4:00 PM – 9:00 PM' },
  ],
};

export const MENU_CATEGORIES: MenuCategory[] = [
  'Snacks',
  'Beverages',
  'Indian Sweets',
];

export const CATEGORY_LABELS: Record<MenuCategory, { title: string; hindi: string; subtitle: string }> = {
  Snacks: {
    title: 'Snacks',
    hindi: 'गरमा-गरम नाश्ता',
    subtitle: 'Crispy samosas, street-style chowmein, and crunchy namkeen prepared fresh daily.',
  },
  Beverages: {
    title: 'Beverages',
    hindi: 'चाय और ठंडे पेय',
    subtitle: 'Aromatic spiced masala chai brewed to order and chilled cold drinks.',
  },
  'Indian Sweets': {
    title: 'Indian Sweets (Mithai)',
    hindi: 'पारंपरिक भारतीय मिठाइयाँ',
    subtitle: 'Soft gulab jamun, juicy rasgulla, and pure khoya mithai crafted in small batches.',
  },
};

// EDITABLE MENU ITEMS: Update prices, units, or item names (such as "Shail") directly here.
export const DEFAULT_MENU_ITEMS: MenuItem[] = [
  // Category 1: Snacks
  {
    id: 'samosa',
    name: 'Samosa',
    hindiName: 'समोसा',
    category: 'Snacks',
    price: 15,
    unit: 'per piece',
    description:
      'Golden flaky pastry filled with spiced potato & green peas, served with mint and tamarind chutney.',
    image: '/src/assets/images/menu_samosa_platter_1796103923821.jpg',
    popular: true,
  },
  {
    id: 'chowmein',
    name: 'Chowmein',
    hindiName: 'वेज चाउमीन',
    category: 'Snacks',
    price: 50,
    unit: 'per plate',
    description:
      'Hot wok-tossed noodles with crisp seasonal vegetables, ginger-garlic, and street-style spices.',
    image: '/src/assets/images/menu_veg_chowmein_1796103924487.jpg',
    popular: true,
  },
  {
    id: 'namkeen',
    name: 'Namkeen',
    hindiName: 'स्पेशल नमकीन',
    category: 'Snacks',
    price: 40,
    unit: 'per 250g pack',
    description:
      'Crunchy spiced sev, roasted peanuts, and crispy besan mix—perfect companion for evening tea.',
    illustration: 'namkeen',
  },
  {
    id: 'shail',
    name: 'Shail',
    hindiName: 'शैल (नाम संपादनीय)',
    category: 'Snacks',
    price: 30,
    unit: 'per plate',
    description:
      'House-special local savory snack prepared fresh at the counter. (Spelling editable by shop owner).',
    illustration: 'shail',
    isNameEditableNote: true,
  },

  // Category 2: Beverages
  {
    id: 'chai',
    name: 'Chai',
    hindiName: 'गरमा-गरम मसाला चाय',
    category: 'Beverages',
    price: 15,
    unit: 'per cup',
    description:
      'Slow-simmered milk tea infused with crushed fresh ginger and aromatic green cardamom.',
    image: '/src/assets/images/menu_kulhad_chai_1796103925056.jpg',
    popular: true,
  },
  {
    id: 'cold-drinks',
    name: 'Cold Drinks',
    hindiName: 'ठंडे पेय (कोल्ड ड्रिंक्स)',
    category: 'Beverages',
    price: 25,
    unit: 'per bottle',
    description:
      'Ice-cold refreshing soft drinks and seasonal chilled beverages available at MRP.',
    illustration: 'cold-drinks',
  },

  // Category 3: Indian Sweets (Mithai)
  {
    id: 'gulab-jamun',
    name: 'Gulab Jamun',
    hindiName: 'गुलाब जामुन',
    category: 'Indian Sweets',
    price: 20,
    unit: 'per piece',
    description:
      'Melt-in-the-mouth khoya dumplings soaked in warm cardamom-saffron sugar syrup.',
    image: '/src/assets/images/menu_gulab_jamun_1796103925511.jpg',
    popular: true,
  },
  {
    id: 'rasgulla',
    name: 'Rasgulla',
    hindiName: 'सफेद रसगुल्ला',
    category: 'Indian Sweets',
    price: 20,
    unit: 'per piece',
    description:
      'Soft, spongy chhena spheres simmered in light, refreshing crystal-clear sugar syrup.',
    illustration: 'rasgulla',
  },
  {
    id: 'milk-cake',
    name: 'Milk Cake',
    hindiName: 'मिल्क केक (कलाकंद)',
    category: 'Indian Sweets',
    price: 140,
    unit: 'per 250g',
    description:
      'Rich caramelized milk fudge with traditional grainy texture and golden roasted center.',
    illustration: 'milk-cake',
    popular: true,
  },
  {
    id: 'besan-laddu',
    name: 'Besan Laddu',
    hindiName: 'बेसन के लड्डू',
    category: 'Indian Sweets',
    price: 110,
    unit: 'per 250g',
    description:
      'Slow-roasted chickpea flour laddus blended with pure ghee, cardamom, and crunchy nuts.',
    illustration: 'besan-laddu',
  },
  {
    id: 'mawa-peda',
    name: 'Mawa Peda',
    hindiName: 'मावा पेड़ा',
    category: 'Indian Sweets',
    price: 130,
    unit: 'per 250g',
    description:
      'Traditional velvety khoya pedas kissed with saffron strands and crushed pistachios.',
    illustration: 'mawa-peda',
  },
  {
    id: 'milk-barfi',
    name: 'Milk Barfi',
    hindiName: 'मिल्क बर्फी',
    category: 'Indian Sweets',
    price: 130,
    unit: 'per 250g',
    description:
      'Classic creamy mawa barfi squares topped with slivered almonds and pistachios.',
    image: '/src/assets/images/menu_mithai_assorted_1796103926026.jpg',
  },
];

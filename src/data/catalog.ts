export type ProductCategory = 'Dolls & Plushies' | 'Apparel' | 'Accessories' | 'Home Decor';

export type YarnMaterial =
  | 'Organic Cotton'
  | 'Merino Wool'
  | 'Velvet Chenille'
  | 'Linen-Cotton Blend';

export interface ProductColorway {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  price: number;
  material: YarnMaterial;
  stitchStyle: string;
  dimensions: string;
  leadTimeDays: number;
  rating: number;
  reviewCount: number;
  tag?: string;
  shortDescription: string;
  fullDescription: string;
  careNotes: string;
  imageUrl?: string;
  galleryImages?: string[];
  videoUrl?: string;
  galleryVideos?: string[];
  supportsPhotoCustomization?: boolean;
  requiresPhotoUpload?: boolean;
  supportsColorNote?: boolean;
  illustrationVariant?: 'scarf' | 'pouch' | 'runner';
  colorways: ProductColorway[];
  sizes: string[];
}

export interface Review {
  id: string;
  author: string;
  location: string;
  productId: string;
  productName: string;
  category: ProductCategory;
  rating: number;
  date: string;
  title: string;
  comment: string;
  verified: boolean;
}

export interface CustomTier {
  id: 'minor' | 'tailored' | 'bespoke';
  label: string;
  summary: string;
  multiplier: number;
  baseLeadDays: number;
  maxCustomizationPct: number;
}

export const CURRENCY_SYMBOL = '₹';
export const FREE_SHIPPING_THRESHOLD = 1499;
export const STANDARD_SHIPPING_FEE = 79;

export const CUSTOMIZATION_TIERS: CustomTier[] = [
  {
    id: 'minor',
    label: 'Color & Trim Tweak',
    summary: 'Adapt an existing Pink Threads silhouette with your pastel palette or scalloped edge.',
    multiplier: 1.15,
    baseLeadDays: 6,
    maxCustomizationPct: 35,
  },
  {
    id: 'tailored',
    label: 'Tailored Fit & Floral Appliqué',
    summary: 'Adjust dimensions, stitch density, and add hand-sewn daisy or peony motifs.',
    multiplier: 1.35,
    baseLeadDays: 10,
    maxCustomizationPct: 70,
  },
  {
    id: 'bespoke',
    label: 'Full Bespoke Creation',
    summary: 'Original one-of-one crochet piece crafted from your reference photo or sketch.',
    multiplier: 1.65,
    baseLeadDays: 16,
    maxCustomizationPct: 100,
  },
];

export const CATALOG_PRODUCTS: Product[] = [
  {
    id: 'pt-custom-replica-doll',
    name: '5-Inch Custom Person Replica',
    category: 'Dolls & Plushies',
    price: 500,
    material: 'Organic Cotton',
    stitchStyle: 'Hand-Sculpted Amigurumi',
    dimensions: '5 inches (12.7 cm) tall',
    leadTimeDays: 5,
    rating: 5.0,
    reviewCount: 58,
    tag: 'Bestseller · Video',
    shortDescription:
      '5-inch handmade crochet replica tailored to your provided photo, hairstyle, skin tone, and outfit.',
    fullDescription:
      'A charming 5-inch handmade amigurumi portrait crafted to resemble you or a loved one from your provided picture. Every detail—hair curls, skin shade, jacket or dress style, and tiny facial expression—is stitched by hand in soft combed cotton yarn.',
    careNotes: 'Dust lightly with a soft dry brush or spot clean gently with cool water.',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-11-29_at_12.12.26_AM_8645831f.jpeg',
    galleryImages: [
      '/assets/aistudio/WhatsApp_Image_2026-11-29_at_12.12.26_AM_8645831f.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-11-29_at_12.12.24_AM_4bac7899.jpeg',
    ],
    videoUrl: '/assets/aistudio/WhatsApp_Video_2026-11-29_at_12.06.17_AM_8110a65a.mp4',
    supportsPhotoCustomization: true,
    colorways: [
      { name: 'Custom From Your Photo', hex: '#E3B0BC' },
      { name: 'Crimson Jacket Edition', hex: '#E63946' },
      { name: 'Pastel Blush Outfit', hex: '#FAD6DE' },
    ],
    sizes: ['5-Inch Replica', '5-Inch + Keychain Clasp (+₹60)'],
  },
  {
    id: 'pt-six-rose-bouquet',
    name: '6-Rose Crochet Bouquet',
    category: 'Home Decor',
    price: 1000,
    material: 'Organic Cotton',
    stitchStyle: 'Layered Spiral Rose Petals',
    dimensions: '6 full-bloom stems · ~32 cm bouquet height',
    leadTimeDays: 4,
    rating: 5.0,
    reviewCount: 47,
    tag: 'Custom Colors · Video',
    shortDescription:
      'Everlasting bouquet of 6 hand-crocheted roses with customizable petal and ribbon shades.',
    fullDescription:
      'Six full-bloom handmade crochet roses arranged on sturdy wrapped stems with satin ribbon and boutique florist paper. Choose our crimson and marigold pair or customize every rose and wrap color to match your occasion.',
    careNotes: 'Keep dry and away from direct moisture; dust petals gently with a soft brush.',
    videoUrl: '/assets/aistudio/WhatsApp_Video_2026-11-29_at_12.06.19_AM_31c55015.mp4',
    galleryVideos: [
      '/assets/aistudio/WhatsApp_Video_2026-11-29_at_12.06.19_AM_31c55015.mp4',
      '/assets/aistudio/WhatsApp_Video_2026-11-29_at_12.06.28_AM_29ecfb9b.mp4',
      '/assets/aistudio/WhatsApp_Video_2026-11-29_at_12.06.17_AM_ee44f64d.mp4',
    ],
    supportsColorNote: true,
    colorways: [
      { name: 'Crimson & Marigold', hex: '#E65C3B' },
      { name: 'Pastel Blush & Cream', hex: '#FAD6DE' },
      { name: 'All-Crimson Classic', hex: '#C4364E' },
      { name: 'Custom Color Mix', hex: '#CDE4F5' },
    ],
    sizes: ['6-Rose Bouquet', '6-Rose + Handwritten Note Card'],
  },
  {
    id: 'pt-heart-bunny-plush',
    name: 'White Heart Bunny Plush',
    category: 'Dolls & Plushies',
    price: 1000,
    material: 'Velvet Chenille',
    stitchStyle: 'Chunky Plush Amigurumi',
    dimensions: 'Approx. 9 inches tall with floppy lop ears',
    leadTimeDays: 4,
    rating: 5.0,
    reviewCount: 34,
    tag: 'Plush Favorite · Video',
    shortDescription:
      'Cloud-soft white chenille rabbit toy with pink ear bows, heart nose, and a cuddly pink crochet heart.',
    fullDescription:
      'Hand-crocheted in velvety cloud-soft white chenille yarn with floppy lop ears, sweet pink ear bows, a tiny pink heart nose, and a plump pink crochet heart held in its paws. Ultra-plush and gift-ready for birthdays, anniversaries, or cozy nursery shelves.',
    careNotes: 'Spot clean gently with mild soap and cool water; air dry flat.',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-11-29_at_12.12.19_AM_91e840db.jpeg',
    galleryImages: [
      '/assets/aistudio/WhatsApp_Image_2026-11-29_at_12.12.19_AM_91e840db.jpeg',
    ],
    videoUrl: '/assets/aistudio/WhatsApp_Video_2026-11-29_at_12.06.27_AM_62935326.mp4',
    galleryVideos: [
      '/assets/aistudio/WhatsApp_Video_2026-11-29_at_12.06.27_AM_62935326.mp4',
    ],
    supportsColorNote: true,
    colorways: [
      { name: 'White & Bubblegum Pink', hex: '#F497B6' },
      { name: 'White & Pastel Blush', hex: '#FAD6DE' },
      { name: 'White & Lavender Ribbon', hex: '#D8C7EB' },
    ],
    sizes: ['Standard Plush (~9 in)', 'Gift Box + Note Card'],
  },
  {
    id: 'pt-spiderman-stem',
    name: 'Spiderman Crochet Stem Bouquet',
    category: 'Home Decor',
    price: 300,
    material: 'Organic Cotton',
    stitchStyle: 'Sculpted Mask Bloom & Stem',
    dimensions: 'Single wrapped stem · ~28 cm tall',
    leadTimeDays: 3,
    rating: 5.0,
    reviewCount: 28,
    tag: 'Custom Colors · Video',
    shortDescription:
      'Handmade Spiderman crochet single-stem bouquet (₹300 per piece) with customizable mask, wrap, and ribbon colors.',
    fullDescription:
      'A playful single-stem crochet flower keepsake featuring a stitched Spiderman mask bloom on a leafy green stem, wrapped in boutique kraft and gold-trimmed paper with a satin ribbon bow. Fully customizable color-wise—choose black symbiote, classic red, pastel pink Spider-Gwen, or any custom palette.',
    careNotes: 'Keep dry; dust yarn bloom gently with a soft dry brush.',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-11-29_at_12.12.25_AM_d05858ba.jpeg',
    galleryImages: [
      '/assets/aistudio/WhatsApp_Image_2026-11-29_at_12.12.25_AM_d05858ba.jpeg',
    ],
    videoUrl: '/assets/aistudio/WhatsApp_Video_2026-11-29_at_12.12.25_AM_9bbb9537.mp4',
    galleryVideos: [
      '/assets/aistudio/WhatsApp_Video_2026-11-29_at_12.12.25_AM_9bbb9537.mp4',
    ],
    supportsColorNote: true,
    colorways: [
      { name: 'Black Symbiote & Gold Bow', hex: '#1F1E24' },
      { name: 'Classic Red & Blue', hex: '#D92B3A' },
      { name: 'Pastel Pink Spider-Gwen', hex: '#F497B6' },
      { name: 'Custom Color Palette', hex: '#F3B229' },
    ],
    sizes: ['Single Wrapped Stem (1 pc)', 'With Gift Note Card'],
  },
  {
    id: 'pt-hanuman-ji-figure',
    name: '5-Inch Hanuman Ji Crochet Figure',
    category: 'Dolls & Plushies',
    price: 600,
    material: 'Organic Cotton',
    stitchStyle: 'Hand-Sculpted Amigurumi',
    dimensions: '5 inches (12.7 cm) tall',
    leadTimeDays: 5,
    rating: 5.0,
    reviewCount: 41,
    tag: '5-Inch · Video',
    shortDescription:
      '5-inch handmade Bal Hanuman Ji crochet figure with golden gada, saffron dhoti, tilak, and tiny gold earrings.',
    fullDescription:
      'A devotional 5-inch handmade Bal Hanuman Ji amigurumi crafted in soft organic cotton yarn, complete with a golden crocheted gada (mace), saffron-orange dhoti, traditional red tilak, topknot bun, and delicate gold bead accents. Ideal for home altars, car dashboards, or thoughtful festive gifting.',
    careNotes: 'Keep dry; dust lightly with a soft dry brush.',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-11-29_at_12.12.23_AM_f6468d08.jpeg',
    galleryImages: [
      '/assets/aistudio/WhatsApp_Image_2026-11-29_at_12.12.23_AM_f6468d08.jpeg',
    ],
    videoUrl: '/assets/aistudio/WhatsApp_Video_2026-11-29_at_12.06.27_AM_9fd8ffbf.mp4',
    galleryVideos: [
      '/assets/aistudio/WhatsApp_Video_2026-11-29_at_12.06.27_AM_9fd8ffbf.mp4',
    ],
    supportsColorNote: true,
    colorways: [
      { name: 'Saffron & Golden Gada', hex: '#F26B29' },
      { name: 'Deep Vermilion & Gold', hex: '#D9381E' },
    ],
    sizes: ['5-Inch Figure', '5-Inch + Car Dashboard Base (+₹60)'],
  },
  {
    id: 'pt-small-sunflower',
    name: 'Small Crochet Sunflower Stem',
    category: 'Home Decor',
    price: 150,
    material: 'Organic Cotton',
    stitchStyle: 'Layered Scallop Petal & Leaf',
    dimensions: 'Single wrapped stem · ~24 cm tall',
    leadTimeDays: 2,
    rating: 5.0,
    reviewCount: 36,
    tag: 'Gift Favorite · Video',
    shortDescription:
      'Petite hand-crocheted golden sunflower stem in sheer white florist wrap with a pink satin ribbon bow.',
    fullDescription:
      'A cheerful pocket-sized keepsake bloom featuring bright golden-yellow crocheted petals, a textured chocolate-brown center, and a leafy green stem tucked into crisp white florist wrap tied with a pink satin bow. Lovely as a desk pick-me-up, return gift, or bouquet add-on.',
    careNotes: 'Keep dry; dust petals lightly with a soft dry brush.',
    videoUrl: '/assets/aistudio/WhatsApp_Video_2026-11-29_at_12.06.28_AM_63d6102a.mp4',
    galleryVideos: [
      '/assets/aistudio/WhatsApp_Video_2026-11-29_at_12.06.28_AM_63d6102a.mp4',
    ],
    supportsColorNote: true,
    colorways: [
      { name: 'Sunny Yellow & Pink Bow', hex: '#F3B229' },
      { name: 'Sunny Yellow & Cream Bow', hex: '#EFE7DA' },
    ],
    sizes: ['Single Wrapped Stem', 'With Gift Note Card'],
  },
  {
    id: 'pt-tiny-chick-keychain',
    name: 'Tiny Hooded Chick Keychain',
    category: 'Accessories',
    price: 100,
    material: 'Organic Cotton',
    stitchStyle: 'Micro Amigurumi & Hood',
    dimensions: 'Approx. 3 inches tall · Metal clasp included',
    leadTimeDays: 2,
    rating: 5.0,
    reviewCount: 49,
    tag: 'Bag Charm · ₹100',
    shortDescription:
      'Tiny golden-yellow crochet chick keychain wearing a cozy sage-green crocheted headscarf.',
    fullDescription:
      'A pocket-sized handmade amigurumi chick charm in sunny marigold yarn, tucked into a tiny sage-green babushka headscarf and finished with a sturdy silver keyring clasp. Perfect for backpacks, totes, keys, or budget-friendly return gifts.',
    careNotes: 'Spot clean gently with mild soap and air dry.',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-11-29_at_12.06.28_AM_c05918e8.jpeg',
    galleryImages: [
      '/assets/aistudio/WhatsApp_Image_2026-11-29_at_12.06.28_AM_c05918e8.jpeg',
    ],
    supportsColorNote: true,
    colorways: [
      { name: 'Marigold & Sage Hood', hex: '#7FA06B' },
      { name: 'Marigold & Pastel Pink Hood', hex: '#FAD6DE' },
      { name: 'Marigold & Sky Blue Hood', hex: '#A5C9EA' },
    ],
    sizes: ['Keychain Clasp', 'Bag Charm Lobster Hook'],
  },
  {
    id: 'pt-strawberries-cigs-keychain',
    name: 'Strawberries & Cigarettes Keychain',
    category: 'Accessories',
    price: 150,
    material: 'Organic Cotton',
    stitchStyle: 'Twin Charm Amigurumi',
    dimensions: 'Approx. 3.5 inches drop · Silver keyring included',
    leadTimeDays: 2,
    rating: 5.0,
    reviewCount: 44,
    tag: 'Bag Charm · ₹150',
    shortDescription:
      'Handmade red crochet strawberry topped with a pastel pink blossom paired with a mini cigarette charm.',
    fullDescription:
      'An aesthetic twin-charm crochet keychain featuring a plump crimson strawberry with stitched white seeds, leafy green stem cap, and a pastel pink flower appliqué alongside a miniature crocheted cigarette charm on a silver keyring.',
    careNotes: 'Spot clean gently with mild soap and air dry.',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-11-29_at_12.06.46_AM_e1b23df4.jpeg',
    galleryImages: [
      '/assets/aistudio/WhatsApp_Image_2026-11-29_at_12.06.46_AM_e1b23df4.jpeg',
    ],
    supportsColorNote: true,
    colorways: [
      { name: 'Crimson Berry & Pink Blossom', hex: '#D92B3A' },
      { name: 'Pastel Pink Berry & White Flower', hex: '#F497B6' },
    ],
    sizes: ['Keychain Clasp', 'Bag Charm Lobster Hook'],
  },
  {
    id: 'pt-crochet-bow-keychain',
    name: 'Crochet Ribbon Bow Keychain',
    category: 'Accessories',
    price: 250,
    material: 'Organic Cotton',
    stitchStyle: 'Ribbed Coquette Ribbon Bow',
    dimensions: 'Approx. 4 inches wide · Silver keyring included',
    leadTimeDays: 2,
    rating: 5.0,
    reviewCount: 39,
    tag: 'Custom Colors · Video',
    shortDescription:
      'Handmade ribbed crochet bow keychain (₹250) customizable in cherry red, pastel blush, ivory, or any shade.',
    fullDescription:
      'A chic coquette-style crochet ribbon bow with crisp ribbed loops, neatly wrapped center knot, and flowing twin tails attached to a sturdy silver keyring. Ideal for handbags, totes, or keys, and customizable in any color palette you love.',
    careNotes: 'Spot clean gently with cool water and lay flat to keep bow loops crisp.',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-11-29_at_12.07.29_AM_bcf4f5ae.jpeg',
    galleryImages: [
      '/assets/aistudio/WhatsApp_Image_2026-11-29_at_12.07.29_AM_bcf4f5ae.jpeg',
    ],
    videoUrl: '/assets/aistudio/WhatsApp_Video_2026-11-29_at_12.07.30_AM_53eff876.mp4',
    galleryVideos: [
      '/assets/aistudio/WhatsApp_Video_2026-11-29_at_12.07.30_AM_53eff876.mp4',
      '/assets/aistudio/WhatsApp_Video_2026-11-29_at_12.07.32_AM_e84021aa.mp4',
    ],
    supportsColorNote: true,
    colorways: [
      { name: 'Cherry Crimson', hex: '#B91C2E' },
      { name: 'Pastel Blush Pink', hex: '#FAD6DE' },
      { name: 'Ivory Cream', hex: '#EFE7DA' },
      { name: 'Baby Sky Blue', hex: '#A5C9EA' },
      { name: 'Custom Color Shade', hex: '#C4364E' },
    ],
    sizes: ['Keychain Clasp', 'Bag Charm Lobster Hook'],
  },
  {
    id: 'pt-mini-spiderman-plush',
    name: 'Mini Spiderman Crochet Plush',
    category: 'Dolls & Plushies',
    price: 800,
    material: 'Organic Cotton',
    stitchStyle: 'Hand-Sculpted Amigurumi',
    dimensions: 'Approx. 4.5 inches tall · Palm-sized plush',
    leadTimeDays: 4,
    rating: 5.0,
    reviewCount: 31,
    tag: 'Plush Toy · ₹800',
    shortDescription:
      'Palm-sized red-and-blue crochet Spiderman toy with stitched eyes and spider emblem on the chest.',
    fullDescription:
      'A pocket-sized handmade Spiderman amigurumi crocheted in classic crimson and cobalt cotton yarn, complete with stitched mask eyes and a hand-embroidered spider crest. Great for desk display, gifting, or clipping onto a backpack.',
    careNotes: 'Spot clean gently with mild soap and cool water; air dry.',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-11-29_at_12.12.27_AM_56e724b3.jpeg',
    galleryImages: [
      '/assets/aistudio/WhatsApp_Image_2026-11-29_at_12.12.27_AM_56e724b3.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-11-29_at_12.11.57_AM_b757e3d6.jpeg',
    ],
    supportsColorNote: true,
    colorways: [
      { name: 'Classic Red & Blue', hex: '#D92B3A' },
      { name: 'Black & Red (Miles)', hex: '#1F1E24' },
      { name: 'Pastel Pink (Spider-Gwen)', hex: '#F497B6' },
    ],
    sizes: ['Palm-Size Plush (~4.5 in)', 'Plush + Keychain Clasp (+₹60)'],
  },
  {
    id: 'pt-mr-bean-teddy',
    name: 'Mr. Bean Teddy Crochet Plush',
    category: 'Dolls & Plushies',
    price: 600,
    material: 'Organic Cotton',
    stitchStyle: 'Classic Pocket Amigurumi',
    dimensions: 'Approx. 4.5 inches tall · Pocket-sized bear',
    leadTimeDays: 3,
    rating: 5.0,
    reviewCount: 46,
    tag: 'Pocket Bear · ₹600',
    shortDescription:
      'Nostalgic brown crochet teddy bear inspired by Mr. Bean’s Teddy with stitched eyes, snout detail, and tan paws.',
    fullDescription:
      'A charming pocket-sized brown crochet bear inspired by Mr. Bean’s beloved Teddy—crafted with stitched dark eyes, signature white muzzle detail, rounded bear ears, and warm tan paw tips. Tucks right into a denim pocket or makes an unforgettable nostalgic gift.',
    careNotes: 'Spot clean gently with mild soap and cool water; air dry.',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-11-29_at_12.12.12_AM_1748c802.jpeg',
    galleryImages: [
      '/assets/aistudio/WhatsApp_Image_2026-11-29_at_12.12.12_AM_1748c802.jpeg',
    ],
    supportsColorNote: true,
    colorways: [
      { name: 'Classic Cocoa & Tan Paws', hex: '#6B4226' },
      { name: 'Warm Honey Brown', hex: '#9C6B3B' },
    ],
    sizes: ['Pocket Plush (~4.5 in)', 'Plush + Keychain Clasp (+₹60)'],
  },
  {
    id: 'pt-vir18-keychain',
    name: 'VIR 18 Cricket Jersey Keychain',
    category: 'Accessories',
    price: 250,
    material: 'Organic Cotton',
    stitchStyle: 'Mini Jersey, Bat & Ball Charm',
    dimensions: 'Approx. 4 inches span · Silver keyring included',
    leadTimeDays: 3,
    rating: 5.0,
    reviewCount: 52,
    tag: 'Cricket Fan · Video',
    shortDescription:
      'Handmade red-and-black VIR 18 crochet cricket jersey paired with a mini yellow bat and stitched ball charm.',
    fullDescription:
      'Show your cricket pride with this handmade red-and-black jersey keychain embroidered with "VIR 18" on the back, complete with a mini golden crochet cricket bat and white-and-red stitched ball on a sturdy silver keyring. Can also be customized with your favorite jersey number or team colors.',
    careNotes: 'Spot clean gently with mild soap and air dry.',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-11-29_at_12.12.17_AM_7d4014e2.jpeg',
    galleryImages: [
      '/assets/aistudio/WhatsApp_Image_2026-11-29_at_12.12.17_AM_7d4014e2.jpeg',
    ],
    videoUrl: '/assets/aistudio/WhatsApp_Video_2026-11-29_at_12.12.11_AM_8ede2479.mp4',
    galleryVideos: [
      '/assets/aistudio/WhatsApp_Video_2026-11-29_at_12.12.11_AM_8ede2479.mp4',
      '/assets/aistudio/WhatsApp_Video_2026-11-29_at_12.12.16_AM_d7aaf833.mp4',
    ],
    supportsColorNote: true,
    colorways: [
      { name: 'Red & Black (VIR 18)', hex: '#D92B3A' },
      { name: 'Team India Blue', hex: '#2B6CB0' },
      { name: 'Custom Jersey & Number', hex: '#F3B229' },
    ],
    sizes: ['Keychain Clasp', 'Bag Charm Lobster Hook'],
  },
  {
    id: 'pt-mushroom-bunny-keychain',
    name: 'Mushroom-Hat Bunny Keychain Toy',
    category: 'Accessories',
    price: 500,
    material: 'Organic Cotton',
    stitchStyle: 'Dressed Amigurumi & Beaded Charm',
    dimensions: 'Approx. 4.5 inches tall · Silver keyring included',
    leadTimeDays: 4,
    rating: 5.0,
    reviewCount: 48,
    tag: 'Custom Name · ₹500',
    shortDescription:
      'Handmade white crochet rabbit keychain toy with red mushroom cap, overalls, blush cheeks, and beaded name necklace.',
    fullDescription:
      'A whimsical pocket-sized bunny bag charm dressed in crimson crochet overalls and a ruffled polka-dot mushroom hat, complete with rosy cheeks and a customizable beaded name necklace on a sturdy silver keyring.',
    careNotes: 'Spot clean gently with mild soap and cool water; air dry.',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-11-29_at_12.12.28_AM_0d847c98.jpeg',
    galleryImages: [
      '/assets/aistudio/WhatsApp_Image_2026-11-29_at_12.12.28_AM_0d847c98.jpeg',
    ],
    supportsColorNote: true,
    colorways: [
      { name: 'Crimson Mushroom & Overalls', hex: '#C4364E' },
      { name: 'Pastel Blush Mushroom', hex: '#FAD6DE' },
      { name: 'Sky Blue Overalls', hex: '#A5C9EA' },
    ],
    sizes: ['Keychain Toy (~4.5 in)', 'With Custom Name Beads'],
  },
  {
    id: 'pt-lilac-halter-top',
    name: 'Lilac Lace Crochet Halter Top',
    category: 'Apparel',
    price: 1200,
    material: 'Organic Cotton',
    stitchStyle: 'Lace Mesh & Scalloped Hem',
    dimensions: 'Made-to-measure · Adjustable halter & back tie',
    leadTimeDays: 6,
    rating: 5.0,
    reviewCount: 38,
    tag: 'Handmade Top · ₹1,200',
    shortDescription:
      'Pastel lilac crochet halter crop top with openwork lace midriff and scalloped hem—made to your size.',
    fullDescription:
      'Hand-crocheted in breathable soft-spun organic cotton yarn featuring a sculpted V-neck halter bodice, airy geometric lace midriff band, and delicate scalloped picot hem. Adjustable neck and back ties give a flattering custom fit across sizes XS to XL.',
    careNotes: 'Hand wash cool with mild detergent; squeeze gently in a towel and dry flat.',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-11-29_at_12.12.27_AM_51d775ef.jpeg',
    galleryImages: [
      '/assets/aistudio/WhatsApp_Image_2026-11-29_at_12.12.27_AM_51d775ef.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-11-29_at_12.12.13_AM_8612cdd7.jpeg',
    ],
    supportsColorNote: true,
    colorways: [
      { name: 'Soft Lavender Lilac', hex: '#C6B0D9' },
      { name: 'Pastel Blush Pink', hex: '#FAD6DE' },
      { name: 'Alabaster Cream', hex: '#EFE7DA' },
      { name: 'Sage Mist', hex: '#B4C4B2' },
    ],
    sizes: ['XS / S (Adjustable Tie)', 'M (Adjustable Tie)', 'L / XL (Adjustable Tie)', 'Custom Measurements'],
  },
  {
    id: 'pt-pet-dog-replica',
    name: 'Custom Pet Dog Crochet Replica',
    category: 'Dolls & Plushies',
    price: 250,
    material: 'Organic Cotton',
    stitchStyle: 'Custom Portrait Amigurumi',
    dimensions: 'Approx. 4 inches tall · Seated pup',
    leadTimeDays: 4,
    rating: 5.0,
    reviewCount: 54,
    tag: 'Photo Required · ₹250',
    shortDescription:
      'Handmade crochet replica of your pet dog (₹250) sculpted to match the dog photo you upload while ordering.',
    fullDescription:
      'A sweet seated crochet keepsake sculpted from your dog’s picture—matching coat tones, markings, ear shape, glossy eyes, and tiny crocheted collar. Providing a photo of your pet dog is required while ordering so we can stitch every detail faithfully.',
    careNotes: 'Dust lightly with a soft dry brush or spot clean gently.',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-11-29_at_12.12.14_AM_5e37a9a6.jpeg',
    galleryImages: [
      '/assets/aistudio/WhatsApp_Image_2026-11-29_at_12.12.14_AM_5e37a9a6.jpeg',
    ],
    supportsPhotoCustomization: true,
    requiresPhotoUpload: true,
    colorways: [
      { name: 'Matched From Dog Photo', hex: '#E39B2D' },
      { name: 'Golden Pup + Navy Collar', hex: '#283A4E' },
      { name: 'Pastel Blush Collar', hex: '#FAD6DE' },
    ],
    sizes: ['Desk Pup Replica', 'Pup + Keychain Clasp (+₹60)'],
  },
  {
    id: 'pt-no-face-plush',
    name: 'No-Face Crochet Pocket Plush',
    category: 'Dolls & Plushies',
    price: 150,
    material: 'Organic Cotton',
    stitchStyle: 'Mini Amigurumi & Mask',
    dimensions: 'Approx. 3.5 inches tall · Desk or bag companion',
    leadTimeDays: 2,
    rating: 5.0,
    reviewCount: 43,
    tag: 'Anime Plush · ₹150',
    shortDescription:
      'Cute palm-sized No-Face (Kaonashi) crochet figure with black cloak and embroidered purple-and-white mask.',
    fullDescription:
      'A charming miniature No-Face crochet keepsake crafted in soft black cotton yarn with a detailed white crocheted mask, purple facial markings, and gentle embroidered expression. Lovely on your desk or clipped onto a bag.',
    careNotes: 'Spot clean gently with mild soap and cool water; air dry.',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-11-29_at_12.12.14_AM_edcd20cf.jpeg',
    galleryImages: [
      '/assets/aistudio/WhatsApp_Image_2026-11-29_at_12.12.14_AM_edcd20cf.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-11-29_at_12.12.15_AM_349115eb.jpeg',
    ],
    supportsColorNote: true,
    colorways: [
      { name: 'Classic Black & Violet Mask', hex: '#4B306A' },
      { name: 'Black & Pastel Blush Mask', hex: '#FAD6DE' },
    ],
    sizes: ['Desk Figure (~3.5 in)', 'With Keychain Clasp (+₹60)'],
  },
  {
    id: 'pt-couple-star-moon-keychain',
    name: 'Couple Star & Moon Keychain Set',
    category: 'Accessories',
    price: 300,
    material: 'Organic Cotton',
    stitchStyle: 'Interlocking Duo Amigurumi',
    dimensions: 'Set of 2 keychains · ~2.5 inches each',
    leadTimeDays: 3,
    rating: 5.0,
    reviewCount: 61,
    tag: 'Couple Set · Video',
    shortDescription:
      'Matching pastel sky-blue crescent moon and golden star crochet keychain pair (₹300 for the set).',
    fullDescription:
      'A sweet couple or best-friend keychain duo—one sky-blue crescent moon and one sunny yellow star with cheerful stitched eyes that nestle together perfectly. Includes two silver keyrings and can be customized in your favorite pastel pairing.',
    careNotes: 'Spot clean gently with mild soap and air dry flat.',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-11-29_at_12.12.18_AM__1__1adb53fa.jpeg',
    galleryImages: [
      '/assets/aistudio/WhatsApp_Image_2026-11-29_at_12.12.18_AM__1__1adb53fa.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-11-29_at_12.12.18_AM_08c0e821.jpeg',
    ],
    videoUrl: '/assets/aistudio/WhatsApp_Video_2026-11-29_at_12.12.18_AM_a1bc4e0f.mp4',
    galleryVideos: [
      '/assets/aistudio/WhatsApp_Video_2026-11-29_at_12.12.18_AM_a1bc4e0f.mp4',
    ],
    supportsColorNote: true,
    colorways: [
      { name: 'Sky Blue Moon & Gold Star', hex: '#90C3E6' },
      { name: 'Pastel Blush & Buttercream', hex: '#FAD6DE' },
      { name: 'Lilac Moon & Mint Star', hex: '#D8C7EB' },
    ],
    sizes: ['Matching Pair (2 Keychains)', 'Matching Pair + Gift Box'],
  },
  {
    id: 'pt-sunflower-bouquet',
    name: 'Golden Sunflower Crochet Bouquet',
    category: 'Home Decor',
    price: 400,
    material: 'Organic Cotton',
    stitchStyle: 'Textured Sunflower & Florist Wrap',
    dimensions: 'Base 2-flower bouquet (~32 cm) · ₹200 per extra bloom',
    leadTimeDays: 3,
    rating: 5.0,
    reviewCount: 45,
    tag: '₹400 · ₹200/Flower',
    shortDescription:
      '2-sunflower wrapped crochet bouquet (₹400 base · ₹200 per flower); add extra blooms on request.',
    fullDescription:
      'Two sunny golden-yellow crochet sunflowers arranged in black-and-gold florist wrap with vintage newsprint inner paper and a golden satin ribbon bow. Priced at ₹200 per flower (₹400 for 2 flowers)—select more stems below or request custom flower counts & wrap shades.',
    careNotes: 'Keep dry; dust petals gently with a soft dry brush.',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-11-29_at_12.12.22_AM_22e0b5eb.jpeg',
    galleryImages: [
      '/assets/aistudio/WhatsApp_Image_2026-11-29_at_12.12.22_AM_22e0b5eb.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-11-29_at_12.12.19_AM_17bd4f7a.jpeg',
    ],
    supportsColorNote: true,
    colorways: [
      { name: 'Black & Gold Wrap + Yellow Bow', hex: '#F3B229' },
      { name: 'Pastel Blush Wrap + Cream Bow', hex: '#FAD6DE' },
      { name: 'Kraft Paper + Sage Ribbon', hex: '#A8BCA9' },
    ],
    sizes: [
      '2 Sunflowers (Base ₹400)',
      '3 Sunflowers (+₹200)',
      '4 Sunflowers (+₹400)',
      '5 Sunflowers (+₹600)',
      '6 Sunflowers (+₹800)',
    ],
  },
  {
    id: 'pt-lavender-orchids-bouquet',
    name: 'Lavender Crochet Orchids Stem',
    category: 'Home Decor',
    price: 600,
    material: 'Organic Cotton',
    stitchStyle: 'Sculpted Phalaenopsis Orchid & Buds',
    dimensions: '2 orchid blooms + 2 buds · ~36 cm wrapped stem',
    leadTimeDays: 4,
    rating: 5.0,
    reviewCount: 49,
    tag: 'Orchid Stem · ₹600',
    shortDescription:
      'Everlasting lavender crochet orchid stem with two sculpted blooms, twin buds, and emerald satin ribbon wrap.',
    fullDescription:
      'A graceful everlasting orchid stem featuring two hand-crocheted lavender phalaenopsis blooms with ivory-and-marigold centers, two delicate unopened buds, and a lush green leaf—finished in crisp white & vintage newsprint florist wrap with an emerald satin bow.',
    careNotes: 'Keep dry; dust petals gently with a soft dry brush.',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-11-29_at_12.12.20_AM_4ecd6bd4.jpeg',
    galleryImages: [
      '/assets/aistudio/WhatsApp_Image_2026-11-29_at_12.12.20_AM_4ecd6bd4.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-11-29_at_12.12.28_AM_d90ab77e.jpeg',
    ],
    supportsColorNote: true,
    colorways: [
      { name: 'Lavender & Emerald Bow', hex: '#B495D3' },
      { name: 'Pastel Blush Orchid', hex: '#FAD6DE' },
      { name: 'Ivory White Orchid', hex: '#EFE7DA' },
    ],
    sizes: ['Wrapped Orchid Stem', 'Stem + Handwritten Note Card'],
  },
  {
    id: 'pt-spiderman-keychain',
    name: 'Spiderman Crochet Keychain',
    category: 'Accessories',
    price: 350,
    material: 'Organic Cotton',
    stitchStyle: 'Pocket Amigurumi Keychain',
    dimensions: 'Approx. 4 inches tall · Silver keyring included',
    leadTimeDays: 3,
    rating: 5.0,
    reviewCount: 57,
    tag: 'Bag Charm · Video',
    shortDescription:
      'Cute crimson-and-sky-blue crochet Spiderman keychain charm (₹350) with stitched eyes and spider emblem.',
    fullDescription:
      'A compact handmade Spiderman crochet keychain finished in bright crimson and blue cotton yarn, featuring stitched black-and-white mask eyes, an embroidered spider emblem on the chest, and a sturdy silver split keyring for bags or keys.',
    careNotes: 'Spot clean gently with mild soap and cool water; air dry.',
    videoUrl: '/assets/aistudio/WhatsApp_Video_2026-11-29_at_12.12.26_AM_194660f1.mp4',
    galleryVideos: [
      '/assets/aistudio/WhatsApp_Video_2026-11-29_at_12.12.26_AM_194660f1.mp4',
    ],
    supportsColorNote: true,
    colorways: [
      { name: 'Classic Crimson & Blue', hex: '#D92B3A' },
      { name: 'Black & Red (Miles)', hex: '#1F1E24' },
      { name: 'Pastel Pink (Spider-Gwen)', hex: '#F497B6' },
    ],
    sizes: ['Keychain Clasp', 'Bag Charm Lobster Hook'],
  },
  {
    id: 'pt-single-crochet-rose',
    name: 'Single Crochet Rose Stem',
    category: 'Home Decor',
    price: 150,
    material: 'Organic Cotton',
    stitchStyle: 'Layered Spiral Rose & Calyx',
    dimensions: 'Single wrapped stem · ~28 cm tall',
    leadTimeDays: 2,
    rating: 5.0,
    reviewCount: 62,
    tag: 'Single Rose · ₹150',
    shortDescription:
      'Single wrapped crimson crochet rose stem (₹150) finished in vintage newsprint paper with a sky-blue satin bow.',
    fullDescription:
      'A classic everlasting single crochet rose in deep crimson yarn with green calyx sepals and leaf on a wrapped stem, tucked into vintage newsprint florist paper and tied with a soft baby-blue satin ribbon bow. Available in custom rose and ribbon colors.',
    careNotes: 'Keep dry; dust petals gently with a soft dry brush.',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-11-29_at_12.12.28_AM_14e43f64.jpeg',
    galleryImages: [
      '/assets/aistudio/WhatsApp_Image_2026-11-29_at_12.12.28_AM_14e43f64.jpeg',
    ],
    supportsColorNote: true,
    colorways: [
      { name: 'Crimson Rose & Sky Blue Bow', hex: '#9E1B2B' },
      { name: 'Pastel Blush Rose & Cream Bow', hex: '#FAD6DE' },
      { name: 'Ivory White Rose & Pink Bow', hex: '#EFE7DA' },
    ],
    sizes: ['Single Wrapped Stem', 'With Gift Note Card'],
  },
  {
    id: 'pt-blush-tulip-daisy-bouquet',
    name: 'Blush Tulip & Daisy Mixed Bouquet',
    category: 'Home Decor',
    price: 1200,
    material: 'Organic Cotton',
    stitchStyle: 'Tulip, Puff Daisy & Bellflower Mix',
    dimensions: '8 mixed stems + foliage · ~35 cm bouquet height',
    leadTimeDays: 5,
    rating: 5.0,
    reviewCount: 53,
    tag: 'Mixed Bouquet · ₹1,200',
    shortDescription:
      'Lush 8-stem crochet bouquet featuring a raspberry tulip, peach bellflowers, and puff daisies in kraft wrap.',
    fullDescription:
      'An abundant handmade everlasting bouquet pairing a sculptural raspberry-pink tulip, five delicate blush-peach bellflowers, two puffy white-and-gold daisies, and emerald crochet leaves—wrapped in rustic kraft florist paper with a crisp white satin bow.',
    careNotes: 'Keep dry; dust petals gently with a soft dry brush.',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-11-29_at_12.12.29_AM_28b75b5a.jpeg',
    galleryImages: [
      '/assets/aistudio/WhatsApp_Image_2026-11-29_at_12.12.29_AM_28b75b5a.jpeg',
    ],
    supportsColorNote: true,
    colorways: [
      { name: 'Raspberry, Peach & Daisy White', hex: '#E11D5B' },
      { name: 'Pastel Lilac, Blush & Cream', hex: '#FAD6DE' },
      { name: 'Sunny Yellow, Peach & White', hex: '#F3B229' },
    ],
    sizes: ['8-Stem Mixed Bouquet', 'Bouquet + Handwritten Note Card'],
  },
  {
    id: 'pt-rosebud-tote',
    name: 'Rosebud Granny-Square Tote',
    category: 'Accessories',
    price: 1250,
    material: 'Organic Cotton',
    stitchStyle: 'Floral Granny Square',
    dimensions: '34 cm × 36 cm · 26 cm strap drop',
    leadTimeDays: 5,
    rating: 4.9,
    reviewCount: 42,
    tag: 'Signature Piece',
    shortDescription: 'Nine hand-joined floral squares in combed blush and oat cotton with braided straps.',
    fullDescription:
      'Crocheted slowly with 100% combed organic cotton yarn for structure that holds its shape through market mornings and studio days. Each floral granny square is blocked individually and joined with a seamless flat braid.',
    careNotes: 'Hand wash cool with mild wool wash; reshape and dry flat on a linen towel.',
    imageUrl: '/src/assets/images/product_rosebud_tote_1795888905624.jpg',
    colorways: [
      { name: 'Dusty Rose & Oat', hex: '#D397A3' },
      { name: 'Blush & Sage', hex: '#C6D1C3' },
      { name: 'Ivory Cream', hex: '#EFE7DA' },
    ],
    sizes: ['Standard Tote', 'Oversized Weekender (+₹250)'],
  },
  {
    id: 'pt-meadow-throw',
    name: 'Meadow Puff-Stitch Throw',
    category: 'Home Decor',
    price: 2850,
    material: 'Merino Wool',
    stitchStyle: 'Raised Puff Flower',
    dimensions: '130 cm × 165 cm',
    leadTimeDays: 12,
    rating: 5.0,
    reviewCount: 29,
    tag: 'Heirloom Run',
    shortDescription: 'Weighty cloud-soft merino blanket featuring sculptural floral puff medallions and tassels.',
    fullDescription:
      'Designed to drape effortlessly across reading chairs and linen bedding. Spun from non-mulesed extra-fine merino wool, each square features raised six-petal puff flowers framed in warm cream borders.',
    careNotes: 'Spot clean or cold delicate soak; never wring; dry flat away from direct heat.',
    imageUrl: '/src/assets/images/product_meadow_throw_1795888906356.jpg',
    colorways: [
      { name: 'Petal Pink & Cream', hex: '#E3B4BD' },
      { name: 'Chamomile & Oat', hex: '#E9DFC8' },
      { name: 'Muted Mauve', hex: '#B98C9B' },
    ],
    sizes: ['Throw (130×165 cm)', 'Sofa Bed (150×200 cm)'],
  },
  {
    id: 'pt-daisy-hair-set',
    name: 'Daisy Meadow Hair Set',
    category: 'Accessories',
    price: 450,
    material: 'Organic Cotton',
    stitchStyle: 'Ruffled Shell & Micro-Daisy',
    dimensions: '3 scrunchies + 2 botanical clips',
    leadTimeDays: 3,
    rating: 4.8,
    reviewCount: 64,
    tag: 'Gift Favorite',
    shortDescription: 'Trio of gentle ruffled yarn scrunchies paired with two hand-stitched daisy hair clips.',
    fullDescription:
      'Soft enough to prevent creasing while holding thick or fine hair securely. Includes blush pink, oat cream, and muted sage scrunchies plus two brass-backed alligator clips topped with six-petal daisies.',
    careNotes: 'Spot clean scrunchies gently in cool water; keep brass clips dry.',
    imageUrl: '/src/assets/images/product_daisy_scrunchies_1795888905862.jpg',
    colorways: [
      { name: 'Pastel Meadow Trio', hex: '#E7B9C2' },
      { name: 'All-Blush Edition', hex: '#D89AA8' },
    ],
    sizes: ['5-Piece Gift Box'],
  },
  {
    id: 'pt-peony-cushion',
    name: 'Peony Scalloped Cushion',
    category: 'Home Decor',
    price: 980,
    material: 'Merino Wool',
    stitchStyle: 'Radial Bobble & Picot Scallop',
    dimensions: '42 cm diameter (insert included)',
    leadTimeDays: 6,
    rating: 4.9,
    reviewCount: 37,
    shortDescription: 'Round botanical cushion with concentric bobble rings and delicate scalloped lace edging.',
    fullDescription:
      'A tactile centerpiece for window benches and guest beds. Knitted with a hidden mother-of-pearl button closure on the reverse and finished with an airy scalloped border.',
    careNotes: 'Unbutton cover before hand washing cold; air dry flat.',
    imageUrl: '/src/assets/images/product_peony_cushion_1795888906725.jpg',
    colorways: [
      { name: 'Peony & Ivory', hex: '#D99BA7' },
      { name: 'Soft Buttercream', hex: '#F0E4CC' },
      { name: 'Sage & Cream', hex: '#A8BCA9' },
    ],
    sizes: ['42 cm Round', '50 cm Floor Cushion'],
  },
  {
    id: 'pt-cloud-coasters',
    name: 'Blossom Petal Coasters (Set of 4)',
    category: 'Home Decor',
    price: 490,
    material: 'Organic Cotton',
    stitchStyle: 'Eight-Petal Treble Scallop',
    dimensions: '11 cm diameter each',
    leadTimeDays: 2,
    rating: 4.9,
    reviewCount: 51,
    tag: 'Ready to Ship',
    shortDescription: 'Absorbent double-thick cotton flower coasters in alternating blush pink and alabaster.',
    fullDescription:
      'Crafted from tightly mercerized cotton to cushion stoneware mugs and protect oak tables from condensation rings. Arrives tied with unbleached linen twine.',
    careNotes: 'Machine wash gentle in a mesh laundry bag; press flat while damp.',
    imageUrl: '/src/assets/images/product_cloud_coasters_1795888906758.jpg',
    colorways: [
      { name: 'Blush & Alabaster', hex: '#E8C2CA' },
      { name: 'Rosewater Ombré', hex: '#CF8A98' },
    ],
    sizes: ['Set of 4', 'Host Set of 8'],
  },
  {
    id: 'pt-petal-scarf',
    name: 'Petal Ribbed Neck Scarf',
    category: 'Accessories',
    price: 750,
    material: 'Velvet Chenille',
    stitchStyle: 'Half-Double Rib & Rosette Tie',
    dimensions: '175 cm × 20 cm',
    leadTimeDays: 4,
    rating: 4.8,
    reviewCount: 23,
    shortDescription: 'Featherlight chenille wrap finished with detachable crocheted rosebud tassels.',
    fullDescription:
      'Designed for crisp autumn walks and airy layering. Plump velvet-spun yarn gives marshmallow softness without bulk, finished with tonal scalloped tips.',
    careNotes: 'Cool hand soak only; press water out in towel and dry flat.',
    illustrationVariant: 'scarf',
    colorways: [
      { name: 'Ballet Slipper', hex: '#ECC9D0' },
      { name: 'Warm Oat', hex: '#EAE0D2' },
      { name: 'Dusty Lavender', hex: '#C7B8CC' },
    ],
    sizes: ['Classic Length (175 cm)', 'Wrap Shawl (210 cm)'],
  },
  {
    id: 'pt-camellia-pouch',
    name: 'Camellia Mesh Market Pouch',
    category: 'Accessories',
    price: 680,
    material: 'Organic Cotton',
    stitchStyle: 'Open Diamond Mesh & Solid Base',
    dimensions: '26 cm × 28 cm',
    leadTimeDays: 4,
    rating: 4.7,
    reviewCount: 19,
    shortDescription: 'Expandable net market bag with reinforced cotton base and stitched camellia charm.',
    fullDescription:
      'Packs flat into your handbag yet expands generously for fresh florals, paperbacks, and farmer-market produce. Anchored by a solid double-crochet base so small items stay tucked inside.',
    careNotes: 'Cold gentle wash; hang by the top ring to air dry.',
    illustrationVariant: 'pouch',
    colorways: [
      { name: 'Cream & Rose Charm', hex: '#EFE5DA' },
      { name: 'Sage Leaf', hex: '#B4C4B2' },
    ],
    sizes: ['Everyday Market'],
  },
  {
    id: 'pt-blossom-runner',
    name: 'Woven Blossom Table Runner',
    category: 'Home Decor',
    price: 1350,
    material: 'Linen-Cotton Blend',
    stitchStyle: 'Filet Lace & Botanical Border',
    dimensions: '35 cm × 180 cm',
    leadTimeDays: 8,
    rating: 4.9,
    reviewCount: 16,
    tag: 'Artisan Loom',
    shortDescription: 'Airy linen-cotton dining runner patterned with geometric filet lace and tulip edges.',
    fullDescription:
      'Brings quiet cottage warmth to wooden dining tables without hiding the natural grain. Woven in breathable unbleached linen-cotton yarn that softens gracefully with every wash.',
    careNotes: 'Hand wash cool and steam lightly through a cotton press cloth.',
    illustrationVariant: 'runner',
    colorways: [
      { name: 'Alabaster & Blush Edge', hex: '#EFE8E1' },
      { name: 'Pure Oat Linen', hex: '#E4DACB' },
    ],
    sizes: ['180 cm (6-Seater)', '240 cm (8-Seater)'],
  },
];

export const INITIAL_REVIEWS: Review[] = [
  {
    id: 'rev-0',
    author: 'Riya Kapoor',
    location: 'Delhi',
    productId: 'pt-custom-replica-doll',
    productName: '5-Inch Custom Person Replica',
    category: 'Dolls & Plushies',
    rating: 5,
    date: 'November 24, 2026',
    title: 'Captured his exact curls and red jacket!',
    comment:
      'Sent two photos for my brother’s birthday and the 5-inch crochet replica looked spot on—even down to the eyebrows and expression. Best ₹500 handmade gift ever.',
    verified: true,
  },
  {
    id: 'rev-1',
    author: 'Ananya Sharma',
    location: 'Bengaluru',
    productId: 'pt-rosebud-tote',
    productName: 'Rosebud Granny-Square Tote',
    category: 'Accessories',
    rating: 5,
    date: 'November 12, 2026',
    title: 'Zero stretching even with my 13-inch laptop',
    comment:
      'The combed cotton tension on this tote is remarkable. I asked for muted sage leaves inside the blush petals, and the joinery looks completely seamless.',
    verified: true,
  },
  {
    id: 'rev-2',
    author: 'Clara Bennett',
    location: 'Mumbai',
    productId: 'pt-meadow-throw',
    productName: 'Meadow Puff-Stitch Throw',
    category: 'Home Decor',
    rating: 5,
    date: 'November 4, 2026',
    title: 'Heirloom weight and the softest pastel palette',
    comment:
      'Every guest asks where I found this blanket. The raised puff flowers give it real sculptural texture without feeling scratchy.',
    verified: true,
  },
  {
    id: 'rev-3',
    author: 'Meera Nair',
    location: 'Pune',
    productId: 'pt-cloud-coasters',
    productName: 'Blossom Petal Coasters (Set of 4)',
    category: 'Home Decor',
    rating: 5,
    date: 'October 28, 2026',
    title: 'Thoughtful linen-twine wrapping and crisp petals',
    comment:
      'Ordered two sets as housewarming gifts. They sit completely flat under ceramic mugs and arrived smelling faintly of dried lavender.',
    verified: true,
  },
];

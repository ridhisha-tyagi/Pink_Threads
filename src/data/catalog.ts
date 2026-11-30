export type ProductCategory = 'Dolls & Plushies' | 'Apparel' | 'Accessories' | 'Home Decor';

export type YarnMaterial = 'Organic Cotton' | 'Velvet Chenille';

export interface ProductColorway {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  name: string;
  collection: 'as-is' | 'studio';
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

export const CURRENCY_SYMBOL = '₹';
export const FREE_SHIPPING_THRESHOLD = 1499;
export const STANDARD_SHIPPING_FEE = 79;

export const CATALOG_PRODUCTS: Product[] = [
  {
    id: 'pt-custom-replica-doll',
    name: '5-Inch Custom Person Replica',
    collection: 'studio',
    category: 'Dolls & Plushies',
    price: 500,
    material: 'Organic Cotton',
    stitchStyle: 'Hand-Sculpted Amigurumi',
    dimensions: '5 inches (12.7 cm) tall',
    leadTimeDays: 5,
    rating: 5.0,
    reviewCount: 58,
    tag: 'Custom Photo · Video',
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
    colorways: [{ name: 'Custom From Your Photo', hex: '#E3B0BC' }],
    sizes: ['5-Inch Replica'],
  },
  {
    id: 'pt-six-rose-bouquet',
    name: '6-Rose Crochet Bouquet',
    collection: 'studio',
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
    sizes: ['6-Rose Bouquet'],
  },
  {
    id: 'pt-heart-bunny-plush',
    name: 'White Heart Bunny Plush',
    collection: 'as-is',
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
      'Hand-crocheted in velvety cloud-soft white chenille yarn with floppy lop ears, sweet pink ear bows, a tiny pink heart nose, and a plump pink crochet heart held in its paws. Ultra-plush and ready for gifting.',
    careNotes: 'Spot clean gently with mild soap and cool water; air dry flat.',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-11-29_at_12.12.19_AM_91e840db.jpeg',
    galleryImages: [
      '/assets/aistudio/WhatsApp_Image_2026-11-29_at_12.12.19_AM_91e840db.jpeg',
    ],
    videoUrl: '/assets/aistudio/WhatsApp_Video_2026-11-29_at_12.06.27_AM_62935326.mp4',
    galleryVideos: [
      '/assets/aistudio/WhatsApp_Video_2026-11-29_at_12.06.27_AM_62935326.mp4',
    ],
    colorways: [{ name: 'White & Bubblegum Pink', hex: '#F497B6' }],
    sizes: ['Standard Plush (~9 in)'],
  },
  {
    id: 'pt-spiderman-stem',
    name: 'Spiderman Crochet Stem Bouquet',
    collection: 'studio',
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
    sizes: ['Single Wrapped Stem (1 pc)'],
  },
  {
    id: 'pt-hanuman-ji-figure',
    name: '5-Inch Hanuman Ji Crochet Figure',
    collection: 'as-is',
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
      'A devotional 5-inch handmade Bal Hanuman Ji amigurumi crafted in soft organic cotton yarn, complete with a golden crocheted gada (mace), saffron-orange dhoti, traditional red tilak, topknot bun, and delicate gold bead accents.',
    careNotes: 'Keep dry; dust lightly with a soft dry brush.',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-11-29_at_12.12.23_AM_f6468d08.jpeg',
    galleryImages: [
      '/assets/aistudio/WhatsApp_Image_2026-11-29_at_12.12.23_AM_f6468d08.jpeg',
    ],
    videoUrl: '/assets/aistudio/WhatsApp_Video_2026-11-29_at_12.06.27_AM_9fd8ffbf.mp4',
    galleryVideos: [
      '/assets/aistudio/WhatsApp_Video_2026-11-29_at_12.06.27_AM_9fd8ffbf.mp4',
    ],
    colorways: [{ name: 'Saffron & Golden Gada', hex: '#F26B29' }],
    sizes: ['5-Inch Figure'],
  },
  {
    id: 'pt-small-sunflower',
    name: 'Small Crochet Sunflower Stem',
    collection: 'as-is',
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
      'A cheerful pocket-sized keepsake bloom featuring bright golden-yellow crocheted petals, a textured chocolate-brown center, and a leafy green stem tucked into crisp white florist wrap tied with a pink satin bow.',
    careNotes: 'Keep dry; dust petals lightly with a soft dry brush.',
    videoUrl: '/assets/aistudio/WhatsApp_Video_2026-11-29_at_12.06.28_AM_63d6102a.mp4',
    galleryVideos: [
      '/assets/aistudio/WhatsApp_Video_2026-11-29_at_12.06.28_AM_63d6102a.mp4',
    ],
    colorways: [{ name: 'Sunny Yellow & Pink Bow', hex: '#F3B229' }],
    sizes: ['Single Wrapped Stem'],
  },
  {
    id: 'pt-tiny-chick-keychain',
    name: 'Tiny Hooded Chick Keychain',
    collection: 'as-is',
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
      'A pocket-sized handmade amigurumi chick charm in sunny marigold yarn, tucked into a tiny sage-green babushka headscarf and finished with a sturdy silver keyring clasp.',
    careNotes: 'Spot clean gently with mild soap and air dry.',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-11-29_at_12.06.28_AM_c05918e8.jpeg',
    galleryImages: [
      '/assets/aistudio/WhatsApp_Image_2026-11-29_at_12.06.28_AM_c05918e8.jpeg',
    ],
    colorways: [{ name: 'Marigold & Sage Hood', hex: '#7FA06B' }],
    sizes: ['Keychain Clasp'],
  },
  {
    id: 'pt-strawberries-cigs-keychain',
    name: 'Strawberries & Cigarettes Keychain',
    collection: 'as-is',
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
    colorways: [{ name: 'Crimson Berry & Pink Blossom', hex: '#D92B3A' }],
    sizes: ['Keychain Clasp'],
  },
  {
    id: 'pt-crochet-bow-keychain',
    name: 'Crochet Ribbon Bow Keychain',
    collection: 'studio',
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
    sizes: ['Keychain Clasp'],
  },
  {
    id: 'pt-mini-spiderman-plush',
    name: 'Mini Spiderman Crochet Plush',
    collection: 'as-is',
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
      'A pocket-sized handmade Spiderman amigurumi crocheted in classic crimson and cobalt cotton yarn, complete with stitched mask eyes and a hand-embroidered spider crest.',
    careNotes: 'Spot clean gently with mild soap and cool water; air dry.',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-11-29_at_12.12.27_AM_56e724b3.jpeg',
    galleryImages: [
      '/assets/aistudio/WhatsApp_Image_2026-11-29_at_12.12.27_AM_56e724b3.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-11-29_at_12.11.57_AM_b757e3d6.jpeg',
    ],
    colorways: [{ name: 'Classic Red & Blue', hex: '#D92B3A' }],
    sizes: ['Palm-Size Plush (~4.5 in)'],
  },
  {
    id: 'pt-mr-bean-teddy',
    name: 'Mr. Bean Teddy Crochet Plush',
    collection: 'as-is',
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
      'A charming pocket-sized brown crochet bear inspired by Mr. Bean’s beloved Teddy—crafted with stitched dark eyes, signature white muzzle detail, rounded bear ears, and warm tan paw tips.',
    careNotes: 'Spot clean gently with mild soap and cool water; air dry.',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-11-29_at_12.12.12_AM_1748c802.jpeg',
    galleryImages: [
      '/assets/aistudio/WhatsApp_Image_2026-11-29_at_12.12.12_AM_1748c802.jpeg',
    ],
    colorways: [{ name: 'Classic Cocoa & Tan Paws', hex: '#6B4226' }],
    sizes: ['Pocket Plush (~4.5 in)'],
  },
  {
    id: 'pt-vir18-keychain',
    name: 'VIR 18 Cricket Jersey Keychain',
    collection: 'as-is',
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
      'Show your cricket pride with this handmade red-and-black jersey keychain embroidered with "VIR 18" on the back, complete with a mini golden crochet cricket bat and white-and-red stitched ball on a sturdy silver keyring.',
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
    colorways: [{ name: 'Red & Black (VIR 18)', hex: '#D92B3A' }],
    sizes: ['Keychain Clasp'],
  },
  {
    id: 'pt-mushroom-bunny-keychain',
    name: 'Mushroom-Hat Bunny Keychain Toy',
    collection: 'as-is',
    category: 'Accessories',
    price: 500,
    material: 'Organic Cotton',
    stitchStyle: 'Dressed Amigurumi & Beaded Charm',
    dimensions: 'Approx. 4.5 inches tall · Silver keyring included',
    leadTimeDays: 4,
    rating: 5.0,
    reviewCount: 48,
    tag: 'Keychain Toy · ₹500',
    shortDescription:
      'Handmade white crochet rabbit keychain toy with red mushroom cap, overalls, blush cheeks, and beaded charm.',
    fullDescription:
      'A whimsical pocket-sized bunny keychain toy dressed in crimson crochet overalls and a ruffled polka-dot mushroom hat, complete with rosy cheeks and a beaded necklace charm on a sturdy silver keyring.',
    careNotes: 'Spot clean gently with mild soap and cool water; air dry.',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-11-29_at_12.12.28_AM_0d847c98.jpeg',
    galleryImages: [
      '/assets/aistudio/WhatsApp_Image_2026-11-29_at_12.12.28_AM_0d847c98.jpeg',
    ],
    colorways: [{ name: 'Crimson Mushroom & Overalls', hex: '#C4364E' }],
    sizes: ['Keychain Toy (~4.5 in)'],
  },
  {
    id: 'pt-lilac-halter-top',
    name: 'Lilac Lace Crochet Halter Top',
    collection: 'studio',
    category: 'Apparel',
    price: 1200,
    material: 'Organic Cotton',
    stitchStyle: 'Lace Mesh & Scalloped Hem',
    dimensions: 'Adjustable halter & back tie · Custom sizing available',
    leadTimeDays: 6,
    rating: 5.0,
    reviewCount: 38,
    tag: 'Custom Fit & Colors · ₹1,200',
    shortDescription:
      'Customizable crochet halter crop top with openwork lace midriff, scalloped hem, and adjustable ties.',
    fullDescription:
      'Hand-crocheted in breathable soft-spun organic cotton yarn featuring a sculpted V-neck halter bodice, airy geometric lace midriff band, and delicate scalloped picot hem with adjustable neck and back ties. Order in soft lavender lilac or customize your yarn shade and fit.',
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
      { name: 'Ivory Cream', hex: '#EFE7DA' },
      { name: 'Baby Sky Blue', hex: '#CDE4F5' },
      { name: 'Custom Color Shade', hex: '#B495D3' },
    ],
    sizes: [
      'XS / S (Adjustable Tie)',
      'M (Adjustable Tie)',
      'L / XL (Adjustable Tie)',
      'Custom Measurements',
    ],
  },
  {
    id: 'pt-pet-dog-replica',
    name: 'Custom Pet Dog Crochet Replica',
    collection: 'studio',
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
    colorways: [{ name: 'Matched From Dog Photo', hex: '#E39B2D' }],
    sizes: ['Desk Pup Replica'],
  },
  {
    id: 'pt-no-face-plush',
    name: 'No-Face Crochet Pocket Plush',
    collection: 'as-is',
    category: 'Dolls & Plushies',
    price: 150,
    material: 'Organic Cotton',
    stitchStyle: 'Mini Amigurumi & Mask',
    dimensions: 'Approx. 3.5 inches tall · Desk companion',
    leadTimeDays: 2,
    rating: 5.0,
    reviewCount: 43,
    tag: 'Anime Plush · ₹150',
    shortDescription:
      'Cute palm-sized No-Face (Kaonashi) crochet figure with black cloak and embroidered purple-and-white mask.',
    fullDescription:
      'A charming miniature No-Face crochet keepsake crafted in soft black cotton yarn with a detailed white crocheted mask, purple facial markings, and gentle embroidered expression.',
    careNotes: 'Spot clean gently with mild soap and cool water; air dry.',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-11-29_at_12.12.14_AM_edcd20cf.jpeg',
    galleryImages: [
      '/assets/aistudio/WhatsApp_Image_2026-11-29_at_12.12.14_AM_edcd20cf.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-11-29_at_12.12.15_AM_349115eb.jpeg',
    ],
    colorways: [{ name: 'Classic Black & Violet Mask', hex: '#4B306A' }],
    sizes: ['Desk Figure (~3.5 in)'],
  },
  {
    id: 'pt-couple-star-moon-keychain',
    name: 'Couple Star & Moon Keychain Set',
    collection: 'as-is',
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
      'A sweet couple or best-friend keychain duo—one sky-blue crescent moon and one sunny yellow star with cheerful stitched eyes that nestle together perfectly, complete with two silver keyrings.',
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
    colorways: [{ name: 'Sky Blue Moon & Gold Star', hex: '#90C3E6' }],
    sizes: ['Matching Pair (2 Keychains)'],
  },
  {
    id: 'pt-sunflower-bouquet',
    name: 'Golden Sunflower Crochet Bouquet',
    collection: 'studio',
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
      'Two sunny golden-yellow crochet sunflowers arranged in black-and-gold florist wrap with vintage newsprint inner paper and a golden satin ribbon bow. Priced at ₹200 per flower (₹400 for 2 flowers)—select extra stems below or request even more flowers with additional charges.',
    careNotes: 'Keep dry; dust petals gently with a soft dry brush.',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-11-29_at_12.12.22_AM_22e0b5eb.jpeg',
    galleryImages: [
      '/assets/aistudio/WhatsApp_Image_2026-11-29_at_12.12.22_AM_22e0b5eb.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-11-29_at_12.12.19_AM_17bd4f7a.jpeg',
    ],
    supportsColorNote: true,
    colorways: [{ name: 'Black & Gold Wrap + Yellow Bow', hex: '#F3B229' }],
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
    collection: 'as-is',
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
    colorways: [{ name: 'Lavender & Emerald Bow', hex: '#B495D3' }],
    sizes: ['Wrapped Orchid Stem'],
  },
  {
    id: 'pt-spiderman-keychain',
    name: 'Spiderman Crochet Keychain',
    collection: 'as-is',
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
    colorways: [{ name: 'Classic Crimson & Blue', hex: '#D92B3A' }],
    sizes: ['Keychain Clasp'],
  },
  {
    id: 'pt-single-crochet-rose',
    name: 'Single Crochet Rose Stem',
    collection: 'as-is',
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
      'A classic everlasting single crochet rose in deep crimson yarn with green calyx sepals and leaf on a wrapped stem, tucked into vintage newsprint florist paper and tied with a soft baby-blue satin ribbon bow.',
    careNotes: 'Keep dry; dust petals gently with a soft dry brush.',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-11-29_at_12.12.28_AM_14e43f64.jpeg',
    galleryImages: [
      '/assets/aistudio/WhatsApp_Image_2026-11-29_at_12.12.28_AM_14e43f64.jpeg',
    ],
    colorways: [{ name: 'Crimson Rose & Sky Blue Bow', hex: '#9E1B2B' }],
    sizes: ['Single Wrapped Stem'],
  },
  {
    id: 'pt-blush-tulip-daisy-bouquet',
    name: 'Blush Tulip & Daisy Mixed Bouquet',
    collection: 'as-is',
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
    colorways: [{ name: 'Raspberry, Peach & Daisy White', hex: '#E11D5B' }],
    sizes: ['8-Stem Mixed Bouquet'],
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
    productId: 'pt-lilac-halter-top',
    productName: 'Lilac Lace Crochet Halter Top',
    category: 'Apparel',
    rating: 5,
    date: 'November 18, 2026',
    title: 'Softest lilac cotton and flattering lace fit',
    comment:
      'The scalloped hem and geometric midriff lace look so delicate in person, and the adjustable halter ties fit comfortably all day.',
    verified: true,
  },
  {
    id: 'rev-2',
    author: 'Clara Bennett',
    location: 'Mumbai',
    productId: 'pt-six-rose-bouquet',
    productName: '6-Rose Crochet Bouquet',
    category: 'Home Decor',
    rating: 5,
    date: 'November 10, 2026',
    title: 'Asked for custom blush & cream roses and loved it',
    comment:
      'The petal tension is crisp and sturdy, and the boutique paper wrapping made it feel like a real florist bouquet that lasts forever.',
    verified: true,
  },
  {
    id: 'rev-3',
    author: 'Meera Nair',
    location: 'Pune',
    productId: 'pt-couple-star-moon-keychain',
    productName: 'Couple Star & Moon Keychain Set',
    category: 'Accessories',
    rating: 5,
    date: 'October 28, 2026',
    title: 'Cutest matching star and moon duo for our bags',
    comment:
      'Got the sky-blue moon and golden star set for my best friend and me. The stitching is super neat and the keyrings feel sturdy.',
    verified: true,
  },
];

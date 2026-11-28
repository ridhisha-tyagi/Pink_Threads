export type ProductCategory = 'Accessories' | 'Home Decor';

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

export const HERO_IMAGE_URL = '/src/assets/images/hero_pink_threads_1795888904952.jpg';

export const CATALOG_PRODUCTS: Product[] = [
  {
    id: 'pt-rosebud-tote',
    name: 'Rosebud Granny-Square Tote',
    category: 'Accessories',
    price: 68,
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
    sizes: ['Standard Tote', 'Oversized Weekender (+$14)'],
  },
  {
    id: 'pt-meadow-throw',
    name: 'Meadow Puff-Stitch Throw',
    category: 'Home Decor',
    price: 145,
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
    price: 28,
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
    price: 58,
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
    price: 32,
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
    price: 48,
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
    price: 42,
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
    price: 74,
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
    location: 'Portland',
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
    location: 'Mumbai',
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
  {
    id: 'rev-4',
    author: 'Sophie Laurent',
    location: 'Lyon',
    productId: 'pt-daisy-hair-set',
    productName: 'Daisy Meadow Hair Set',
    category: 'Accessories',
    rating: 5,
    date: 'October 19, 2026',
    title: 'Gentle hold and adorable micro-daisy stitching',
    comment:
      'The scrunchies never snag my hair and the little daisy clips feel sturdy. Already commissioning a custom cardigan collar next.',
    verified: true,
  },
];

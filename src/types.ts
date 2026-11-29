import type { ProductCategory, YarnMaterial } from './data/catalog';

export interface CartItem {
  cartKey: string;
  isCustom: boolean;
  productId?: string;
  baseProductId?: string;
  title: string;
  category: ProductCategory;
  unitPrice: number;
  quantity: number;
  variantLabel: string;
  colorway?: string;
  size?: string;
  tierId?: 'minor' | 'tailored' | 'bespoke';
  customizationPct?: number;
  customNotes?: string;
  referencePhotoName?: string;
  imageUrl?: string;
  videoUrl?: string;
  illustrationVariant?: 'scarf' | 'pouch' | 'runner';
}

export interface CraftAnalysisResult {
  detectedStyle: string;
  detectedMaterial: string;
  stitchComplexity: 'Simple' | 'Moderate' | 'Intricate';
  recommendedTier: 'minor' | 'tailored' | 'bespoke';
  estimatedPriceMin: number;
  estimatedPriceMax: number;
  estimatedDays: number;
  colorPalette: string[];
  artisanNotes: string;
  similarProductIds: string[];
  providerUsed: 'OpenRouter Free Vision' | 'Gemini Vision';
}

export interface OrderConfirmation {
  orderId: string;
  createdAt: string;
  status: string;
  customer: {
    fullName: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    postalCode: string;
  };
  paymentMethod: 'card' | 'upi' | 'paypal' | 'cod';
  paymentDetailSummary: string;
  items: Array<{
    title: string;
    quantity: number;
    unitPrice: number;
    variantLabel: string;
    isCustom: boolean;
  }>;
  subtotal: number;
  shippingFee: number;
  total: number;
  estimatedDispatch: string;
}

export interface FilterState {
  search: string;
  category: 'All' | ProductCategory;
  material: 'All' | YarnMaterial;
  maxPrice: number;
  sortBy: 'featured' | 'price-asc' | 'price-desc' | 'rating';
}

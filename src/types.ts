import type { ProductCategory, YarnMaterial } from './data/catalog';

export interface CartItem {
  cartKey: string;
  productId: string;
  title: string;
  category: ProductCategory;
  unitPrice: number;
  quantity: number;
  variantLabel: string;
  colorway?: string;
  size?: string;
  customNotes?: string;
  referencePhotoName?: string;
  referencePhotoDataUrl?: string;
  imageUrl?: string;
  videoUrl?: string;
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
    customNotes?: string;
    referencePhotoName?: string;
    referencePhotoDataUrl?: string;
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

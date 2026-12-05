import { useState, useEffect, useMemo } from 'react';
import {
  Search,
  ShoppingBag,
  Star,
  SlidersHorizontal,
  ArrowRight,
  Plus,
  RotateCcw,
  Heart,
  Menu,
  X,
} from 'lucide-react';
import {
  CATALOG_PRODUCTS,
  INITIAL_REVIEWS,
  type Product,
  type ProductCategory,
  type Review,
  type YarnMaterial,
} from './data/catalog';
import type { CartItem, FilterState, OrderConfirmation } from './types';
import {
  BotanicalSprig,
  FourPointBloom,
  FloralSectionDivider,
  ProductCardSlideshow,
  ProductVisual,
} from './components/FloralAccents';
import { ProductModal } from './components/ProductModal';
import { CartDrawer } from './components/CartDrawer';
import { StudioSection } from './components/StudioSection';
import { HeroScrollshow } from './components/HeroScrollshow';
import { ReviewsSection } from './components/ReviewsSection';
import { EnquirySection } from './components/EnquirySection';
import { CheckoutModal } from './components/CheckoutModal';

// Soft pastel color-blocked frames cycling across cards like the boutique reference
const CARD_PASTEL_BACKGROUNDS = [
  '#FAD6DE', // Blush Pink
  '#CDE4F5', // Baby Sky Blue
  '#FAD6DE', // Blush Pink
  '#FBE9D7', // Warm Peach Cream
  '#DCEEE2', // Soft Mint Sage
  '#EAE0F5', // Soft Lilac
  '#FBE9D7', // Warm Peach Cream
  '#CDE4F5', // Baby Sky Blue
];

const CART_STORAGE_KEY = 'pink_threads_cart_v1';
const FAVORITES_STORAGE_KEY = 'pink_threads_favorites_v1';
const DEFAULT_FAVORITE_IDS = ['pt-heart-bunny-plush', 'pt-couple-star-moon-keychain'];

function readStoredJson<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [filters, setFilters] = useState<FilterState>({
    search: '',
    category: 'All',
    material: 'All',
    maxPrice: 5000,
    sortBy: 'featured',
  });
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const [favoriteIds, setFavoriteIds] = useState<string[]>(() =>
    readStoredJson<string[]>(FAVORITES_STORAGE_KEY, DEFAULT_FAVORITE_IDS)
  );

  const [cart, setCart] = useState<CartItem[]>(() =>
    readStoredJson<CartItem[]>(CART_STORAGE_KEY, [])
  );
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [openModalWithVideo, setOpenModalWithVideo] = useState(false);
  const [reviews, setReviews] = useState<Review[]>(INITIAL_REVIEWS);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [lastOrder, setLastOrder] = useState<OrderConfirmation | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore quota errors in private browsing
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favoriteIds));
    } catch {
      // Ignore quota errors in private browsing
    }
  }, [favoriteIds]);

  useEffect(() => {
    fetch('/api/reviews')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && Array.isArray(data.reviews)) {
          setReviews(data.reviews);
        }
      })
      .catch(() => {
        // Keep initial curated reviews on offline fallback
      });
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3200);
  };

  const toggleFavorite = (productId: string) => {
    setFavoriteIds((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
    );
  };

  const asIsProducts = useMemo(
    () => CATALOG_PRODUCTS.filter((p) => p.collection === 'as-is'),
    []
  );

  const filteredProducts = useMemo(() => {
    const query = filters.search.trim().toLowerCase();
    const result = asIsProducts.filter((p) => {
      if (favoritesOnly && !favoriteIds.includes(p.id)) return false;
      if (filters.category !== 'All' && p.category !== filters.category) return false;
      if (filters.material !== 'All' && p.material !== filters.material) return false;
      if (p.price > filters.maxPrice) return false;
      if (query) {
        const haystack =
          `${p.name} ${p.category} ${p.material} ${p.stitchStyle} ${p.shortDescription}`.toLowerCase();
        if (!haystack.includes(query)) return false;
      }
      return true;
    });

    if (filters.sortBy === 'price-asc') {
      return [...result].sort((a, b) => a.price - b.price);
    }
    if (filters.sortBy === 'price-desc') {
      return [...result].sort((a, b) => b.price - a.price);
    }
    if (filters.sortBy === 'rating') {
      return [...result].sort((a, b) => b.rating - a.rating);
    }
    return result;
  }, [asIsProducts, filters, favoritesOnly, favoriteIds]);

  const totalBagCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleAddStandardProduct = ({
    product,
    colorway,
    size,
    quantity,
    customNotes,
    referencePhotoName,
    referencePhotoDataUrl,
  }: {
    product: Product;
    colorway: string;
    size: string;
    quantity: number;
    customNotes?: string;
    referencePhotoName?: string;
    referencePhotoDataUrl?: string;
  }) => {
    const upchargeMatch = size.match(/\+₹(\d+)/);
    const sizeUpcharge = upchargeMatch ? Number(upchargeMatch[1]) : 0;
    const unitPrice = product.price + sizeUpcharge;
    const cartKey = customNotes || referencePhotoName || referencePhotoDataUrl
      ? `${product.id}::${colorway}::${size}::${Date.now()}`
      : `${product.id}::${colorway}::${size}`;

    setCart((prev) => {
      const existing = prev.find((i) => i.cartKey === cartKey);
      if (existing) {
        return prev.map((i) =>
          i.cartKey === cartKey ? { ...i, quantity: i.quantity + quantity } : i
        );
      }
      return [
        ...prev,
        {
          cartKey,
          productId: product.id,
          title: product.name,
          category: product.category,
          unitPrice,
          quantity,
          variantLabel: `${colorway} · ${size}`,
          colorway,
          size,
          customNotes,
          referencePhotoName,
          referencePhotoDataUrl,
          imageUrl: product.imageUrl,
          videoUrl: product.videoUrl,
        },
      ];
    });
    showToast(`Added ${product.name} to your bag`);
  };

  const handleUpdateQty = (cartKey: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.cartKey === cartKey ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (cartKey: string) => {
    setCart((prev) => prev.filter((item) => item.cartKey !== cartKey));
  };

  const handleOrderComplete = (order: OrderConfirmation) => {
    setLastOrder(order);
    setCart([]);
  };

  const resetFilters = () => {
    setFavoritesOnly(false);
    setFilters({
      search: '',
      category: 'All',
      material: 'All',
      maxPrice: 5000,
      sortBy: 'featured',
    });
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const exploreMore = () => {
    setIsCartOpen(false);
    setIsCheckoutOpen(false);
    setActiveProduct(null);
    setOpenModalWithVideo(false);
    setToastMessage(null);
    scrollToSection('collection');
  };

  return (
    <div className="min-h-screen bg-[#F9C6D0] py-4 sm:py-8 px-2.5 sm:px-6 text-[#2E1F24]">
      {/* Framed Warm Cream Boutique Sheet matching the reference aesthetic */}
      <div className="max-w-[1220px] mx-auto bg-[#FDF8F2] rounded-[28px] shadow-[0_24px_60px_rgba(140,56,74,0.14)] border border-[#F5E4E8] overflow-hidden flex flex-col">
        {/* Strict 3-Zone Top Bar */}
        <header className="sticky top-0 z-40 bg-[#FDF8F2]/95 backdrop-blur-sm border-b border-[#F0DFE3]">
          <div className="px-5 sm:px-9 h-16 flex items-center justify-between gap-8">
            {/* Zone 1: Single-line Brand Wordmark */}
            <a
              href="#top"
              className="font-display text-2xl font-semibold tracking-tight text-[#2E1F24] whitespace-nowrap shrink-0 inline-flex items-center gap-2.5"
            >
              <span className="w-8 h-8 rounded-full bg-[#C4364E] flex items-center justify-center shrink-0">
                <BotanicalSprig className="w-4 h-4 text-white" />
              </span>
              Pink Threads
            </a>

            {/* Zone 2: 5 concise single-line nav links */}
            <nav
              aria-label="Primary Navigation"
              className="hidden md:flex items-center gap-6 text-sm font-medium text-[#6C555D]"
            >
              <a
                href="#collection"
                className="text-[#2E1F24] border-b-2 border-[#C4364E] pb-0.5 transition-colors whitespace-nowrap shrink-0"
              >
                Collection
              </a>
              <a
                href="#studio"
                className="hover:text-[#C4364E] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
              >
                Studio
              </a>
              <a
                href="#reviews"
                className="hover:text-[#C4364E] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
              >
                Reviews
              </a>
              <a
                href="#enquiry"
                className="hover:text-[#C4364E] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
              >
                Enquiry
              </a>
              <button
                type="button"
                onClick={() => setIsCheckoutOpen(true)}
                className="hover:text-[#C4364E] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
              >
                Checkout
              </button>
            </nav>

            {/* Zone 3: 1 Primary Action + Mobile Menu Trigger */}
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setIsCartOpen(true)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#C4364E] hover:bg-[#A6293F] text-white text-xs font-medium transition-colors whitespace-nowrap shrink-0"
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>Bag ({totalBagCount})</span>
              </button>
              <button
                type="button"
                onClick={() => setIsMobileMenuOpen((prev) => !prev)}
                aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={isMobileMenuOpen}
                className="md:hidden p-2 rounded-full border border-[#F0DFE3] text-[#2E1F24] hover:border-[#C4364E] transition-colors"
              >
                {isMobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {isMobileMenuOpen && (
            <nav
              aria-label="Mobile Navigation"
              className="md:hidden px-5 pb-4 pt-2 border-t border-[#F0DFE3] bg-[#FDF8F2] flex flex-wrap items-center gap-4 text-xs font-semibold text-[#6C555D]"
            >
              <a
                href="#collection"
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-[#C4364E]"
              >
                Collection
              </a>
              <a
                href="#studio"
                onClick={() => setIsMobileMenuOpen(false)}
                className="hover:text-[#C4364E]"
              >
                Studio
              </a>
              <a
                href="#reviews"
                onClick={() => setIsMobileMenuOpen(false)}
                className="hover:text-[#C4364E]"
              >
                Reviews
              </a>
              <a
                href="#enquiry"
                onClick={() => setIsMobileMenuOpen(false)}
                className="hover:text-[#C4364E]"
              >
                Enquiry
              </a>
              <button
                type="button"
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  setIsCheckoutOpen(true);
                }}
                className="hover:text-[#C4364E]"
              >
                Checkout
              </button>
            </nav>
          )}
        </header>

        <main id="top" className="flex-1">
          {/* Post-Checkout Order Banner */}
          {lastOrder && (
            <div className="bg-[#DCEEE2] border-b border-[#BFD8C7]">
              <div className="px-5 sm:px-9 py-3 flex flex-wrap items-center justify-between gap-3 text-xs text-[#2B4735]">
                <span>
                  <strong>{lastOrder.status}</strong> · {lastOrder.paymentDetailSummary} · Total{' '}
                  <span className="tabular-nums">₹{lastOrder.total}</span>
                </span>
                <div className="flex items-center gap-4">
                  <button
                    type="button"
                    onClick={exploreMore}
                    className="underline underline-offset-4 font-semibold text-[#C4364E]"
                  >
                    Explore More!
                  </button>
                  <button
                    type="button"
                    onClick={() => setLastOrder(null)}
                    className="underline underline-offset-4 font-medium"
                  >
                    Dismiss
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Section 1: Soft Pastel Blush Hero Banner with Compact Two-Lane Scrollshow Beside Title */}
          <section className="px-5 sm:px-9 pt-6 sm:pt-8 pb-6">
            <div className="bg-[#FAD6DE] rounded-2xl p-6 sm:p-8 lg:p-10 relative overflow-hidden">
              <div className="grid grid-cols-1 sm:grid-cols-12 items-center gap-6 lg:gap-8">
                <div className="sm:col-span-7">
                  <div className="flex items-center gap-2.5">
                    <p className="text-xs tracking-[0.1em] text-[#7D3545] font-medium">
                      Pink Threads · Handmade Crochet Boutique
                    </p>
                    <FourPointBloom className="w-4 h-4 text-[#C4364E] shrink-0" />
                  </div>

                  <h1 className="font-display text-3xl sm:text-4xl lg:text-[48px] font-semibold text-[#C4364E] leading-[1.06] tracking-tight mt-3 [text-wrap:balance]">
                    Everlasting Blooms & Pocket Plushies
                  </h1>
                  <p className="text-sm sm:text-base text-[#4B2E36] leading-relaxed mt-3.5 max-w-lg">
                    Shop ready-to-order bouquets, plushies, and keychains sold just as shown—or
                    visit Studio for custom tops, photo replicas, and bespoke color palettes.
                  </p>

                  <div className="mt-6 flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={() => scrollToSection('collection')}
                      className="inline-flex items-center gap-2 px-5 py-2.5 sm:px-6 sm:py-3 rounded-full bg-[#C4364E] hover:bg-[#A6293F] text-white text-sm font-medium transition-colors whitespace-nowrap shrink-0"
                    >
                      Shop As-Shown Collection
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => scrollToSection('studio')}
                      className="text-sm font-medium text-[#7D3545] hover:text-[#C4364E] underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
                    >
                      Customize in Studio
                    </button>
                  </div>
                </div>

                {/* Compact all-products two-lane opposing vertical scrollshow beside the title */}
                <div className="sm:col-span-5 flex justify-center sm:justify-end">
                  <HeroScrollshow
                    onInspectProduct={(p) => {
                      setOpenModalWithVideo(false);
                      setActiveProduct(p);
                    }}
                  />
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#E9BCC7] grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div>
                  <p className="font-display text-xl sm:text-2xl font-semibold text-[#2E1F24] tabular-nums">
                    {asIsProducts.length}
                  </p>
                  <p className="text-xs text-[#6C555D]">Sold As Shown</p>
                </div>
                <div>
                  <p className="font-display text-xl sm:text-2xl font-semibold text-[#2E1F24] tabular-nums">
                    {CATALOG_PRODUCTS.length - asIsProducts.length}
                  </p>
                  <p className="text-xs text-[#6C555D]">Studio Customizable</p>
                </div>
                <div>
                  <p className="font-display text-xl sm:text-2xl font-semibold text-[#2E1F24] tabular-nums">
                    ₹500+
                  </p>
                  <p className="text-xs text-[#6C555D]">No Delivery Charge</p>
                </div>
                <div>
                  <p className="font-display text-xl sm:text-2xl font-semibold text-[#2E1F24] tabular-nums">
                    100%
                  </p>
                  <p className="text-xs text-[#6C555D]">Handmade Crochet</p>
                </div>
              </div>
            </div>
          </section>

          {/* Section 2: Signature Collection — Sold As They Are (16 Pieces) */}
          <section id="collection" className="px-5 sm:px-9 py-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
              <div>
                <p className="text-xs tracking-[0.1em] text-[#7D3545] font-medium mb-1">
                  Ready to Order · Sold As Shown
                </p>
                <div className="flex items-center gap-2.5">
                  <FourPointBloom className="w-5 h-5 text-[#C4364E] shrink-0" />
                  <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#C4364E]">
                    Signature Collection
                  </h2>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-4">
                <p className="text-xs sm:text-sm text-[#6C555D] tabular-nums">
                  Showing {filteredProducts.length} of {asIsProducts.length} as-shown pieces
                </p>
                <button
                  type="button"
                  onClick={() => scrollToSection('studio')}
                  className="text-xs font-semibold text-[#C4364E] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
                >
                  Looking to customize? Visit Studio →
                </button>
              </div>
            </div>

            {/* Soft Pastel Search & Filter Bar */}
            <div className="bg-[#FDF3F5] border border-[#F0DFE3] rounded-2xl p-4 sm:p-5 mb-8 space-y-4">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-center">
                {/* Search input */}
                <div className="lg:col-span-4 relative">
                  <Search className="w-4 h-4 text-[#6C555D] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="search"
                    value={filters.search}
                    onChange={(e) => setFilters((f) => ({ ...f, search: e.target.value }))}
                    placeholder="Search bouquets, keychains, replicas, tops..."
                    aria-label="Search crochet products"
                    className="w-full pl-10 pr-4 py-2.5 rounded-full border border-[#F0DFE3] bg-white text-sm text-[#2E1F24] placeholder:text-[#9E848C] focus:outline-none focus:border-[#C4364E]"
                  />
                </div>

                {/* Category Segmented Tabs (only categories present in Sold As Shown) */}
                <div className="lg:col-span-6 flex items-center gap-1 p-1 rounded-full bg-[#F6E2E7] overflow-x-auto">
                  {(['All', 'Dolls & Plushies', 'Accessories', 'Home Decor'] as const).map((cat) => {
                    const active = filters.category === cat;
                    return (
                      <button
                        key={cat}
                        type="button"
                        onClick={() =>
                          setFilters((f) => ({ ...f, category: cat as 'All' | ProductCategory }))
                        }
                        className={`flex-1 px-3 py-1.5 rounded-full text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                          active
                            ? 'bg-white text-[#2E1F24] shadow-sm'
                            : 'text-[#6C555D] hover:text-[#2E1F24]'
                        }`}
                      >
                        {cat === 'All' ? 'All Pieces' : cat}
                      </button>
                    );
                  })}
                </div>

                {/* Sort dropdown */}
                <div className="lg:col-span-2">
                  <select
                    aria-label="Sort products"
                    value={filters.sortBy}
                    onChange={(e) =>
                      setFilters((f) => ({
                        ...f,
                        sortBy: e.target.value as FilterState['sortBy'],
                      }))
                    }
                    className="w-full px-3.5 py-2.5 rounded-full border border-[#F0DFE3] bg-white text-xs font-medium text-[#2E1F24] focus:outline-none focus:border-[#C4364E]"
                  >
                    <option value="featured">Sort: Featured</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                    <option value="rating">Highest Rated</option>
                  </select>
                </div>
              </div>

              {/* Secondary Filter Row */}
              <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-[#F0DFE3] text-xs">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center gap-1.5 font-medium text-[#2E1F24]">
                    <SlidersHorizontal className="w-3.5 h-3.5 text-[#C4364E]" />
                    Fiber:
                  </span>
                  <select
                    aria-label="Filter by yarn fiber"
                    value={filters.material}
                    onChange={(e) =>
                      setFilters((f) => ({
                        ...f,
                        material: e.target.value as 'All' | YarnMaterial,
                      }))
                    }
                    className="px-3.5 py-1.5 rounded-full border border-[#F0DFE3] bg-white text-xs text-[#2E1F24] focus:outline-none focus:border-[#C4364E]"
                  >
                    <option value="All">All Fibers</option>
                    <option value="Organic Cotton">Organic Cotton</option>
                    <option value="Velvet Chenille">Velvet Chenille</option>
                  </select>

                  <span className="font-medium text-[#2E1F24] ml-1">Max Price:</span>
                  <select
                    aria-label="Filter by maximum price"
                    value={filters.maxPrice}
                    onChange={(e) =>
                      setFilters((f) => ({ ...f, maxPrice: Number(e.target.value) }))
                    }
                    className="px-3.5 py-1.5 rounded-full border border-[#F0DFE3] bg-white text-xs text-[#2E1F24] focus:outline-none focus:border-[#C4364E]"
                  >
                    <option value={5000}>Any Price</option>
                    <option value={600}>Under ₹600</option>
                    <option value={1300}>Under ₹1,300</option>
                  </select>

                  <button
                    type="button"
                    onClick={() => setFavoritesOnly((prev) => !prev)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      favoritesOnly
                        ? 'border-[#C4364E] bg-[#FAD6DE] text-[#2E1F24]'
                        : 'border-[#F0DFE3] bg-white text-[#6C555D] hover:text-[#2E1F24]'
                    }`}
                  >
                    <Heart
                      className={`w-3.5 h-3.5 ${
                        favoritesOnly ? 'fill-[#C4364E] text-[#C4364E]' : 'text-[#C4364E]'
                      }`}
                    />
                    Saved ({favoriteIds.length})
                  </button>
                </div>

                {(favoritesOnly ||
                  filters.search ||
                  filters.category !== 'All' ||
                  filters.material !== 'All' ||
                  filters.maxPrice < 5000) && (
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#C4364E] hover:underline underline-offset-4"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Reset Filters
                  </button>
                )}
              </div>
            </div>

            {/* Pastel Color-Blocked Product Grid */}
            {filteredProducts.length === 0 ? (
              <div className="py-14 text-center bg-[#FAD6DE]/40 border border-[#F0DFE3] rounded-2xl">
                <p className="font-display text-2xl text-[#2E1F24]">
                  No handmade pieces match those filters
                </p>
                <p className="text-sm text-[#6C555D] mt-2">
                  Try clearing your filters or send us a note in the enquiry section below.
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="mt-4 px-5 py-2.5 rounded-full bg-[#C4364E] text-white text-xs font-medium"
                >
                  Show All Pieces
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {filteredProducts.map((product, index) => {
                  const pastelBg =
                    CARD_PASTEL_BACKGROUNDS[index % CARD_PASTEL_BACKGROUNDS.length];
                  const isFav = favoriteIds.includes(product.id);

                  return (
                    <article
                      key={product.id}
                      className="group flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5"
                    >
                      {/* Pastel Color-Blocked Visual Box with top-right heart */}
                      <div
                        className="relative aspect-[4/4.2] w-full rounded-2xl p-3 overflow-hidden"
                        style={{ backgroundColor: pastelBg }}
                      >
                        <button
                          type="button"
                          onClick={() => toggleFavorite(product.id)}
                          aria-label={
                            isFav
                              ? `Remove ${product.name} from favorites`
                              : `Save ${product.name} to favorites`
                          }
                          className="absolute top-3.5 right-3.5 z-10 w-8 h-8 rounded-full bg-white/85 hover:bg-white flex items-center justify-center transition-colors shadow-sm"
                        >
                          <Heart
                            className={`w-4 h-4 ${
                              isFav ? 'fill-[#C4364E] text-[#C4364E]' : 'text-[#2E1F24]'
                            }`}
                          />
                        </button>

                        <ProductCardSlideshow
                          product={product}
                          pastelBg={pastelBg}
                          onOpenModal={(startWithVideo) => {
                            setOpenModalWithVideo(startWithVideo);
                            setActiveProduct(product);
                          }}
                        />
                      </div>

                      {/* Clean Bottom Info + Circular + Quick-Add matching reference */}
                      <div className="pt-3.5 px-1 flex items-end justify-between gap-3">
                        <div className="min-w-0">
                          <p className="text-[11px] uppercase tracking-[0.08em] text-[#6C555D] truncate">
                            {product.category} · {product.material}
                          </p>
                          <button
                            type="button"
                            onClick={() => {
                              setOpenModalWithVideo(false);
                              setActiveProduct(product);
                            }}
                            className="text-left block w-full mt-0.5"
                          >
                            <h3 className="text-[15px] font-semibold text-[#2E1F24] group-hover:text-[#C4364E] transition-colors truncate">
                              {product.name}
                            </h3>
                          </button>
                          <div className="flex items-center gap-2 mt-1">
                            <span className="text-sm font-semibold text-[#C4364E] tabular-nums">
                              ₹{product.price}
                            </span>
                            <span className="inline-flex items-center gap-0.5 text-xs text-[#6C555D] tabular-nums">
                              <Star className="w-3 h-3 fill-[#C4364E] text-[#C4364E]" />
                              {product.rating.toFixed(1)}
                            </span>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => {
                            if (product.requiresPhotoUpload) {
                              setOpenModalWithVideo(false);
                              setActiveProduct(product);
                              showToast('Please upload your dog’s photo to add this replica');
                              return;
                            }
                            handleAddStandardProduct({
                              product,
                              colorway: product.colorways[0]?.name ?? 'Classic',
                              size: product.sizes[0] ?? 'Standard',
                              quantity: 1,
                            });
                          }}
                          aria-label={`Quick add ${product.name} to bag`}
                          className="w-9 h-9 rounded-full bg-[#C4364E] hover:bg-[#A6293F] text-white flex items-center justify-center transition-colors shrink-0 shadow-sm"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </section>

          <FloralSectionDivider />

          {/* Section 3: Studio — Customizable Collection (7 Pieces) */}
          <StudioSection
            favoriteIds={favoriteIds}
            onToggleFavorite={toggleFavorite}
            onInspectProduct={(p, startWithVideo = false) => {
              setOpenModalWithVideo(startWithVideo);
              setActiveProduct(p);
            }}
            onExploreMore={exploreMore}
          />

          {/* Section 4: Editorial Story Strip */}
          <section className="px-5 sm:px-9 pt-2 pb-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center bg-[#FBE9D7]/60 border border-[#F0DFE3] rounded-2xl p-6 sm:p-8">
              <div className="lg:col-span-5 aspect-[4/3] rounded-2xl overflow-hidden bg-[#FAD6DE]">
                <ProductVisual
                  imageUrl={CATALOG_PRODUCTS.find((p) => p.id === 'pt-blush-tulip-daisy-bouquet')?.imageUrl}
                  alt="Handmade mixed crochet flower bouquet with tulip, bellflowers, and daisies"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="lg:col-span-5 space-y-4">
                <div className="flex items-center gap-2">
                  <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#C4364E] leading-tight">
                    Made to Gift & Keep Forever
                  </h2>
                  <FourPointBloom className="w-5 h-5 text-[#C4364E] shrink-0" />
                </div>
                <p className="text-sm text-[#4B2E36] leading-relaxed">
                  From everlasting rose, sunflower, and orchid bouquets that never wilt to custom
                  photo replicas, cute bag charms, and handmade lace tops—every piece is crocheted
                  by hand.
                </p>
                <button
                  type="button"
                  onClick={() => scrollToSection('enquiry')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#C4364E] text-[#C4364E] hover:bg-[#FAD6DE]/50 text-xs font-semibold transition-colors whitespace-nowrap"
                >
                  Ask About Gifting & Bulk Orders
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
              <div className="lg:col-span-2 hidden lg:flex flex-col items-center justify-center gap-3">
                <div className="w-full aspect-[3/4] rounded-2xl overflow-hidden bg-[#CDE4F5] p-2">
                  <ProductVisual
                    imageUrl={CATALOG_PRODUCTS.find((p) => p.id === 'pt-lavender-orchids-bouquet')?.imageUrl}
                    alt="Everlasting lavender crochet orchids stem wrapped with emerald satin ribbon"
                    className="w-full h-full object-cover rounded-xl"
                  />
                </div>
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C4364E]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C4364E]/50" />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C4364E]/25" />
                </div>
              </div>
            </div>
          </section>

          {/* Section 4: Verified Customer Reviews */}
          <ReviewsSection
            reviews={reviews}
            onReviewAdded={(newRev) => setReviews((prev) => [newRev, ...prev])}
          />

          {/* Section 5: Studio Enquiry Form */}
          <EnquirySection onExploreMore={exploreMore} />
        </main>

        {/* Clean Boutique Footer inside the cream frame */}
        <footer className="bg-[#FDF8F2] border-t border-[#F0DFE3] px-5 sm:px-9 py-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#6C555D]">
            <div className="flex flex-wrap items-center gap-2">
              <BotanicalSprig className="w-4 h-4 text-[#C4364E]" />
              <span className="font-display text-base font-semibold text-[#2E1F24]">
                Pink Threads
              </span>
              <span>· Handmade Crochet · No delivery charge on orders above ₹500</span>
            </div>
            <div className="flex flex-wrap items-center gap-6">
              <a href="#collection" className="hover:text-[#C4364E] transition-colors">
                Collection
              </a>
              <a href="#studio" className="hover:text-[#C4364E] transition-colors">
                Studio
              </a>
              <a href="#reviews" className="hover:text-[#C4364E] transition-colors">
                Reviews
              </a>
              <a href="#enquiry" className="hover:text-[#C4364E] transition-colors">
                Enquiry
              </a>
              <button
                type="button"
                onClick={() => setIsCheckoutOpen(true)}
                className="hover:text-[#C4364E] transition-colors"
              >
                Checkout
              </button>
            </div>
          </div>
        </footer>
      </div>

      {/* Modals & Drawers */}
      <ProductModal
        product={activeProduct}
        initialShowVideo={openModalWithVideo}
        onClose={() => {
          setActiveProduct(null);
          setOpenModalWithVideo(false);
        }}
        onExploreMore={exploreMore}
        onAddToCart={handleAddStandardProduct}
      />

      <CartDrawer
        isOpen={isCartOpen}
        items={cart}
        onClose={() => setIsCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onProceedToCheckout={() => {
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }}
        onExploreMore={exploreMore}
        onInspectProduct={(p) => {
          setIsCartOpen(false);
          setOpenModalWithVideo(false);
          setActiveProduct(p);
        }}
        onQuickAddProduct={(p) => {
          handleAddStandardProduct({
            product: p,
            colorway: p.colorways[0]?.name ?? 'Classic',
            size: p.sizes[0] ?? 'Standard',
            quantity: 1,
          });
        }}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        items={cart}
        onClose={() => setIsCheckoutOpen(false)}
        onExploreMore={exploreMore}
        onOrderComplete={handleOrderComplete}
      />

      {/* Non-intrusive Add-to-Bag Feedback Toast */}
      {toastMessage && (
        <div
          role="status"
          className="fixed bottom-5 right-5 z-50 bg-[#2E1F24] text-white px-4 py-3 rounded-full shadow-lg flex items-center gap-3 text-xs"
        >
          <span>{toastMessage}</span>
          <button
            type="button"
            onClick={() => {
              setToastMessage(null);
              setIsCartOpen(true);
            }}
            className="text-[#FAD6DE] hover:text-white font-semibold underline underline-offset-4 whitespace-nowrap"
          >
            View Bag
          </button>
          <button
            type="button"
            onClick={exploreMore}
            className="text-white/80 hover:text-white font-medium underline underline-offset-4 whitespace-nowrap"
          >
            Explore More!
          </button>
        </div>
      )}
    </div>
  );
}

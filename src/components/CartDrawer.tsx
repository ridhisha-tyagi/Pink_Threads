import { useMemo } from 'react';
import { X, Trash2, ShoppingBag, ArrowRight, ArrowLeft, Plus, Truck } from 'lucide-react';
import {
  CATALOG_PRODUCTS,
  FREE_SHIPPING_THRESHOLD,
  STANDARD_SHIPPING_FEE,
  type Product,
} from '../data/catalog';
import type { CartItem } from '../types';
import { ProductVisual } from './FloralAccents';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (cartKey: string, delta: number) => void;
  onRemoveItem: (cartKey: string) => void;
  onProceedToCheckout: () => void;
  onExploreMore: () => void;
  onInspectProduct: (product: Product) => void;
  onQuickAddProduct: (product: Product) => void;
}

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onProceedToCheckout,
  onExploreMore,
  onInspectProduct,
  onQuickAddProduct,
}: CartDrawerProps) {
  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const progressPct = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));
  const shippingFee =
    subtotal >= FREE_SHIPPING_THRESHOLD || subtotal === 0 ? 0 : STANDARD_SHIPPING_FEE;

  const similarProducts = useMemo(() => {
    const inBagIds = new Set(items.map((i) => i.productId));
    const bagCategories = new Set(items.map((i) => i.category));

    const candidates = CATALOG_PRODUCTS.filter((p) => !inBagIds.has(p.id));
    const scored = [...candidates].sort((a, b) => {
      const aSameCat = bagCategories.has(a.category) ? 1 : 0;
      const bSameCat = bagCategories.has(b.category) ? 1 : 0;
      if (aSameCat !== bSameCat) return bSameCat - aSameCat;

      // When under ₹500, prioritize pocket-friendly add-ons that help unlock free delivery
      if (remainingForFreeShipping > 0) {
        const aHelpsFree = a.price >= remainingForFreeShipping && a.price <= 500 ? 1 : 0;
        const bHelpsFree = b.price >= remainingForFreeShipping && b.price <= 500 ? 1 : 0;
        if (aHelpsFree !== bHelpsFree) return bHelpsFree - aHelpsFree;
      }

      return b.rating - a.rating || a.price - b.price;
    });

    return scored.slice(0, 4);
  }, [items, remainingForFreeShipping]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#2E1F24]/35 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
      onClick={onClose}
    >
      <aside
        className="w-full max-w-md bg-[#FDF8F2] h-full flex flex-col border-l border-[#F0DFE3] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-[#F0DFE3] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#C4364E]" strokeWidth={1.6} />
            <h2 className="font-display text-2xl font-semibold text-[#2E1F24]">
              Your Bag ({items.reduce((sum, i) => sum + i.quantity, 0)})
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onExploreMore}
              className="text-xs font-semibold text-[#C4364E] hover:underline underline-offset-4 whitespace-nowrap"
            >
              Explore More!
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close bag"
              className="p-2 rounded-full text-[#6C555D] hover:text-[#2E1F24] hover:bg-[#FAD6DE]/40 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Free Delivery Above ₹500 Banner */}
        <div className="px-6 py-3.5 bg-[#FAD6DE]/40 border-b border-[#F0DFE3]">
          <div className="flex items-start gap-2 mb-2">
            <Truck className="w-4 h-4 text-[#C4364E] shrink-0 mt-0.5" />
            <p className="text-xs text-[#4B2E36] leading-snug">
              {items.length === 0 ? (
                <>
                  <strong className="font-semibold text-[#2E1F24]">
                    Orders above ₹{FREE_SHIPPING_THRESHOLD} have no delivery charge
                  </strong>{' '}
                  (₹{STANDARD_SHIPPING_FEE} delivery below ₹{FREE_SHIPPING_THRESHOLD}).
                </>
              ) : remainingForFreeShipping === 0 ? (
                <>
                  <strong className="font-semibold text-[#2E1F24]">Free delivery unlocked!</strong>{' '}
                  No delivery charge on orders above ₹{FREE_SHIPPING_THRESHOLD}.
                </>
              ) : (
                <>
                  Add <strong className="tabular-nums text-[#C4364E]">₹{remainingForFreeShipping}</strong> more for{' '}
                  <strong className="font-semibold text-[#2E1F24]">free delivery</strong> — orders above ₹
                  {FREE_SHIPPING_THRESHOLD} have no delivery charge.
                </>
              )}
            </p>
          </div>
          <div className="h-1.5 w-full bg-[#F0DFE3] rounded-full overflow-hidden">
            <div
              className="h-full bg-[#C4364E] transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {/* Scrollable Items + Similar Product Suggestions */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
          {items.length === 0 ? (
            <div className="py-8 text-center">
              <p className="font-display text-2xl text-[#2E1F24]">Your bag is empty</p>
              <p className="text-sm text-[#6C555D] mt-2">
                Add handmade crochet bouquets, photo replicas, plushies, keychains, or tops.
              </p>
              <button
                type="button"
                onClick={onExploreMore}
                className="mt-4 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#C4364E] hover:bg-[#A6293F] text-white text-xs font-medium transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                Explore More!
              </button>
            </div>
          ) : (
            <div className="space-y-5">
              {items.map((item) => (
                <div
                  key={item.cartKey}
                  className="flex gap-4 pb-5 border-b border-[#F0DFE3] last:border-b-0 last:pb-0"
                >
                  <div className="w-20 h-20 rounded-xl overflow-hidden bg-[#FAD6DE]/40 border border-[#F0DFE3] shrink-0">
                    <ProductVisual
                      imageUrl={item.imageUrl}
                      videoUrl={item.videoUrl}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-sm font-semibold text-[#2E1F24] truncate">
                        {item.title}
                      </h3>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.cartKey)}
                        aria-label={`Remove ${item.title}`}
                        className="text-[#6C555D] hover:text-[#C4364E] p-1 transition-colors shrink-0"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="text-xs text-[#6C555D] mt-0.5">{item.variantLabel}</p>
                    {item.referencePhotoName && (
                      <div className="flex items-center gap-2 mt-1.5">
                        {item.referencePhotoDataUrl && (
                          <img
                            src={item.referencePhotoDataUrl}
                            alt={`Reference for ${item.title}`}
                            className="w-7 h-7 rounded-md object-cover border border-[#F0DFE3] shrink-0"
                          />
                        )}
                        <p className="text-xs text-[#C4364E] truncate">
                          Photo: {item.referencePhotoName}
                        </p>
                      </div>
                    )}
                    {item.customNotes && (
                      <p className="text-xs text-[#506C54] mt-1 line-clamp-2">
                        Note: {item.customNotes}
                      </p>
                    )}

                    <div className="flex items-center justify-between mt-3">
                      <div className="inline-flex items-center border border-[#F0DFE3] rounded-full bg-white">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.cartKey, -1)}
                          className="px-2.5 py-1 text-xs text-[#2E1F24] hover:bg-[#FAD6DE]/30 rounded-l-full"
                          aria-label="Decrease item quantity"
                        >
                          −
                        </button>
                        <span className="px-2.5 py-1 text-xs font-medium tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.cartKey, 1)}
                          className="px-2.5 py-1 text-xs text-[#2E1F24] hover:bg-[#FAD6DE]/30 rounded-r-full"
                          aria-label="Increase item quantity"
                        >
                          +
                        </button>
                      </div>
                      <span className="text-sm font-semibold text-[#C4364E] tabular-nums">
                        ₹{item.unitPrice * item.quantity}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Similar Product Suggestions Under Cart */}
          {similarProducts.length > 0 && (
            <div className="pt-5 border-t border-[#F0DFE3]">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-xs uppercase tracking-[0.1em] font-semibold text-[#7D3545]">
                  {items.length > 0 ? 'Similar Pieces You May Like' : 'Popular Handmade Pieces'}
                </h3>
                <button
                  type="button"
                  onClick={onExploreMore}
                  className="text-xs font-medium text-[#C4364E] hover:underline underline-offset-4"
                >
                  Explore More!
                </button>
              </div>

              <div className="space-y-2.5">
                {similarProducts.map((prod) => {
                  const needsModal =
                    prod.collection === 'studio' ||
                    prod.requiresPhotoUpload ||
                    prod.supportsPhotoCustomization;

                  return (
                    <div
                      key={prod.id}
                      className="flex items-center gap-3 p-2.5 rounded-xl bg-white border border-[#F0DFE3] hover:border-[#E2BDC7] transition-colors"
                    >
                      <button
                        type="button"
                        onClick={() => onInspectProduct(prod)}
                        className="w-12 h-12 rounded-lg overflow-hidden bg-[#FAD6DE]/40 shrink-0"
                        aria-label={`View ${prod.name}`}
                      >
                        <ProductVisual
                          imageUrl={prod.imageUrl || prod.galleryImages?.[0]}
                          videoUrl={prod.videoUrl || prod.galleryVideos?.[0]}
                          alt={prod.name}
                          className="w-full h-full object-cover"
                        />
                      </button>

                      <button
                        type="button"
                        onClick={() => onInspectProduct(prod)}
                        className="flex-1 min-w-0 text-left"
                      >
                        <p className="text-xs font-semibold text-[#2E1F24] truncate hover:text-[#C4364E] transition-colors">
                          {prod.name}
                        </p>
                        <p className="text-[11px] text-[#6C555D] truncate">
                          {prod.category} · <span className="font-semibold text-[#C4364E] tabular-nums">₹{prod.price}</span>
                        </p>
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          needsModal ? onInspectProduct(prod) : onQuickAddProduct(prod)
                        }
                        aria-label={
                          needsModal ? `Customize ${prod.name}` : `Add ${prod.name} to bag`
                        }
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#FAD6DE]/70 hover:bg-[#C4364E] text-[#2E1F24] hover:text-white text-[11px] font-semibold transition-colors whitespace-nowrap shrink-0"
                      >
                        {!needsModal && <Plus className="w-3 h-3" />}
                        {needsModal ? 'Customize' : 'Add'}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="p-6 border-t border-[#F0DFE3] bg-white space-y-3.5">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-[#6C555D]">
                <span>Subtotal</span>
                <span className="tabular-nums">₹{subtotal}</span>
              </div>
              <div className="flex justify-between text-[#6C555D]">
                <span>Delivery Charge</span>
                <span className="tabular-nums">
                  {shippingFee === 0 ? 'Free (Above ₹500)' : `₹${shippingFee}`}
                </span>
              </div>
              <p className="text-[11px] text-[#6C555D]">
                Orders above ₹{FREE_SHIPPING_THRESHOLD} do not have any delivery charge.
              </p>
              <div className="flex justify-between font-semibold text-[#2E1F24] pt-2 border-t border-[#F0DFE3]">
                <span>Total</span>
                <span className="tabular-nums text-[#C4364E]">₹{subtotal + shippingFee}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={onProceedToCheckout}
              className="w-full py-3 px-5 rounded-full bg-[#C4364E] hover:bg-[#A6293F] text-white text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors"
            >
              Proceed to Secure Checkout
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={onExploreMore}
              className="w-full py-2.5 px-4 rounded-full border border-[#F0DFE3] hover:border-[#C4364E] text-[#7D3545] hover:text-[#C4364E] text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Explore More!
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}

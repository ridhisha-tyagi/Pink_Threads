import { X, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { FREE_SHIPPING_THRESHOLD, STANDARD_SHIPPING_FEE } from '../data/catalog';
import type { CartItem } from '../types';
import { ProductVisual } from './FloralAccents';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (cartKey: string, delta: number) => void;
  onRemoveItem: (cartKey: string) => void;
  onProceedToCheckout: () => void;
}

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onProceedToCheckout,
}: CartDrawerProps) {
  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const progressPct = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));
  const shippingFee = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_FEE;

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
        <div className="px-6 py-5 border-b border-[#F0DFE3] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#C4364E]" strokeWidth={1.6} />
            <h2 className="font-display text-2xl font-semibold text-[#2E1F24]">
              Your Bag ({items.reduce((sum, i) => sum + i.quantity, 0)})
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close bag"
            className="p-2 rounded-full text-[#6C555D] hover:text-[#2E1F24] hover:bg-[#FAD6DE]/40 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free shipping progress */}
        <div className="px-6 py-3.5 bg-[#FAD6DE]/35 border-b border-[#F0DFE3]">
          <p className="text-xs text-[#4B2E36] mb-2">
            {remainingForFreeShipping === 0
              ? 'Complimentary tracked shipping unlocked for your order.'
              : `Add ₹${remainingForFreeShipping} more for complimentary tracked shipping.`}
          </p>
          <div className="h-1.5 w-full bg-[#F0DFE3] rounded-full overflow-hidden">
            <div
              className="h-full bg-[#C4364E] transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {/* Items list */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
          {items.length === 0 ? (
            <div className="py-16 text-center">
              <p className="font-display text-2xl text-[#2E1F24]">Your bag is empty</p>
              <p className="text-sm text-[#6C555D] mt-2">
                Explore handmade crochet replicas, accessories, home decor, or custom commissions.
              </p>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.cartKey}
                className="flex gap-4 pb-5 border-b border-[#F0DFE3] last:border-b-0"
              >
                <div className="w-20 h-20 rounded-xl overflow-hidden bg-[#FAD6DE]/40 border border-[#F0DFE3] shrink-0">
                  <ProductVisual
                    imageUrl={item.imageUrl}
                    videoUrl={item.videoUrl}
                    illustrationVariant={item.illustrationVariant}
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
                    <p className="text-xs text-[#C4364E] mt-1 truncate">
                      Photo: {item.referencePhotoName}
                    </p>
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
            ))
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="p-6 border-t border-[#F0DFE3] bg-white space-y-4">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-[#6C555D]">
                <span>Subtotal</span>
                <span className="tabular-nums">₹{subtotal}</span>
              </div>
              <div className="flex justify-between text-[#6C555D]">
                <span>Estimated Shipping</span>
                <span className="tabular-nums">
                  {shippingFee === 0 ? 'Free' : `₹${shippingFee}`}
                </span>
              </div>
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
          </div>
        )}
      </aside>
    </div>
  );
}

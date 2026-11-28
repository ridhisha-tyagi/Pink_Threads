import { useState, useEffect } from 'react';
import { X, Star, Clock, Sparkles, Check } from 'lucide-react';
import type { Product } from '../data/catalog';
import { ProductVisual } from './FloralAccents';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (payload: {
    product: Product;
    colorway: string;
    size: string;
    quantity: number;
  }) => void;
}

export function ProductModal({ product, onClose, onAddToCart }: ProductModalProps) {
  const [selectedColor, setSelectedColor] = useState('');
  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (product) {
      setSelectedColor(product.colorways[0]?.name ?? '');
      setSelectedSize(product.sizes[0] ?? '');
      setQuantity(1);
    }
  }, [product]);

  if (!product) return null;

  const sizeUpcharge = selectedSize.includes('+$14') ? 14 : 0;
  const activePrice = product.price + sizeUpcharge;

  const handleConfirm = () => {
    onAddToCart({
      product,
      colorway: selectedColor,
      size: selectedSize,
      quantity,
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#2D2327]/40 backdrop-blur-[2px] p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-title"
      onClick={onClose}
    >
      <div
        className="bg-[#FDF8F2] border border-[#F0DFE3] rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-xl grid grid-cols-1 md:grid-cols-2"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Left: Stable 4:3 / full-height visual */}
        <div className="bg-[#F9F2F4] relative min-h-[300px] md:min-h-[480px] flex items-center justify-center overflow-hidden">
          <ProductVisual
            imageUrl={product.imageUrl}
            illustrationVariant={product.illustrationVariant}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Right: Contiguous Purchase Module */}
        <div className="p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div>
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.12em] text-[#6B585F]">
                  {product.category} · {product.material}
                </p>
                <h2
                  id="pdp-title"
                  className="font-display text-3xl font-semibold text-[#2D2327] mt-1 leading-tight"
                >
                  {product.name}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close product details"
                className="p-2 rounded-lg text-[#6B585F] hover:text-[#2D2327] hover:bg-[#F3E9EC] transition-colors shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex items-center gap-3 mt-3 text-sm text-[#6B585F]">
              <span className="font-semibold text-xl text-[#2D2327] tabular-nums">
                ${activePrice}
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 tabular-nums">
                <Star className="w-4 h-4 fill-[#C97B8E] text-[#C97B8E]" />
                {product.rating.toFixed(1)} ({product.reviewCount} reviews)
              </span>
            </div>

            <p className="text-sm text-[#4A3B41] leading-relaxed mt-4">
              {product.fullDescription}
            </p>

            {/* Colorway Selection */}
            <div className="mt-6">
              <div className="flex items-center justify-between text-xs mb-2">
                <span className="font-medium text-[#2D2327]">Yarn Colorway</span>
                <span className="text-[#6B585F]">{selectedColor}</span>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {product.colorways.map((cw) => {
                  const active = selectedColor === cw.name;
                  return (
                    <button
                      key={cw.name}
                      type="button"
                      onClick={() => setSelectedColor(cw.name)}
                      className={`inline-flex items-center gap-2 px-3 py-2 rounded-lg border text-xs font-medium transition-all whitespace-nowrap shrink-0 ${
                        active
                          ? 'border-[#A64D69] bg-[#F9F2F4] text-[#2D2327]'
                          : 'border-[#EADCE0] bg-white text-[#6B585F] hover:border-[#C79BA8]'
                      }`}
                    >
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-black/10 shrink-0"
                        style={{ backgroundColor: cw.hex }}
                      />
                      {cw.name}
                      {active && <Check className="w-3.5 h-3.5 text-[#A64D69]" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Size / Edition Selection */}
            <div className="mt-5">
              <span className="block text-xs font-medium text-[#2D2327] mb-2">
                Size & Edition
              </span>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => {
                  const active = selectedSize === size;
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`px-3.5 py-2 rounded-lg border text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                        active
                          ? 'border-[#A64D69] bg-[#A64D69] text-white'
                          : 'border-[#EADCE0] bg-white text-[#2D2327] hover:bg-[#F9F2F4]'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Craft specs */}
            <div className="mt-5 pt-4 border-t border-[#EADCE0] space-y-1.5 text-xs text-[#6B585F]">
              <p>
                <strong className="text-[#2D2327] font-medium">Stitch:</strong> {product.stitchStyle}
              </p>
              <p>
                <strong className="text-[#2D2327] font-medium">Dimensions:</strong> {product.dimensions}
              </p>
              <p>
                <strong className="text-[#2D2327] font-medium">Care:</strong> {product.careNotes}
              </p>
            </div>
          </div>

          {/* Purchase CTA Row */}
          <div className="pt-4 border-t border-[#EADCE0] space-y-3">
            <div className="flex items-center gap-3">
              <div className="inline-flex items-center border border-[#EADCE0] rounded-lg bg-white">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="px-3 py-2 text-sm text-[#2D2327] hover:bg-[#F9F2F4]"
                  aria-label="Decrease quantity"
                >
                  −
                </button>
                <span className="px-3 py-2 text-sm font-medium tabular-nums">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                  className="px-3 py-2 text-sm text-[#2D2327] hover:bg-[#F9F2F4]"
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>

              <button
                type="button"
                onClick={handleConfirm}
                className="flex-1 py-3 px-5 rounded-full bg-[#C4364E] hover:bg-[#A6293F] text-white text-sm font-medium transition-colors whitespace-nowrap"
              >
                Add to Bag — <span className="tabular-nums">${activePrice * quantity}</span>
              </button>
            </div>

            <div className="flex items-center justify-between text-xs text-[#6B585F]">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-[#A64D69]" />
                Handcrafted in {product.leadTimeDays} days
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#677A6A]" />
                Free shipping over $75
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

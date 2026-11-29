import { useState, useEffect, type ChangeEvent } from 'react';
import {
  X,
  Star,
  Clock,
  Sparkles,
  Check,
  Play,
  Upload,
  Image as ImageIcon,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { FREE_SHIPPING_THRESHOLD, type Product } from '../data/catalog';
import { buildProductMediaSlides, ProductVisual } from './FloralAccents';

interface ProductModalProps {
  product: Product | null;
  initialShowVideo?: boolean;
  onClose: () => void;
  onAddToCart: (payload: {
    product: Product;
    colorway: string;
    size: string;
    quantity: number;
    customNotes?: string;
    referencePhotoName?: string;
  }) => void;
}

export function ProductModal({
  product,
  initialShowVideo = false,
  onClose,
  onAddToCart,
}: ProductModalProps) {
  const [selectedColor, setSelectedColor] = useState('');
  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [slideIdx, setSlideIdx] = useState(0);
  const [lookNotes, setLookNotes] = useState('');
  const [referencePhotoName, setReferencePhotoName] = useState('');
  const [photoError, setPhotoError] = useState('');

  useEffect(() => {
    if (product) {
      setSelectedColor(product.colorways[0]?.name ?? '');
      setSelectedSize(product.sizes[0] ?? '');
      setQuantity(1);
      const slides = buildProductMediaSlides(product);
      if (initialShowVideo) {
        const firstVideo = slides.findIndex((s) => s.type === 'video');
        setSlideIdx(firstVideo >= 0 ? firstVideo : 0);
      } else {
        setSlideIdx(0);
      }
      setLookNotes('');
      setReferencePhotoName('');
      setPhotoError('');
    }
  }, [product, initialShowVideo]);

  if (!product) return null;

  const slides = buildProductMediaSlides(product);
  const activeSlide = slides[slideIdx] ?? slides[0];

  const upchargeMatch = selectedSize.match(/\+₹(\d+)/);
  const sizeUpcharge = upchargeMatch ? Number(upchargeMatch[1]) : 0;
  const activePrice = product.price + sizeUpcharge;

  const handlePhotoUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setReferencePhotoName(file.name);
      setPhotoError('');
    }
  };

  const handleConfirm = () => {
    if (product.requiresPhotoUpload && !referencePhotoName) {
      setPhotoError('Please upload a picture of your dog before adding this replica to your bag.');
      return;
    }
    onAddToCart({
      product,
      colorway: selectedColor,
      size: selectedSize,
      quantity,
      customNotes: lookNotes.trim() || undefined,
      referencePhotoName: referencePhotoName || undefined,
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#2E1F24]/45 backdrop-blur-[2px] p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-title"
      onClick={onClose}
    >
      <div
        className="bg-[#FDF8F2] border border-[#F0DFE3] rounded-3xl max-w-4xl w-full max-h-[92vh] overflow-y-auto shadow-2xl grid grid-cols-1 md:grid-cols-2"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Left: Interactive Slideshow Gallery (Photos + Videos with Prev/Next Arrows & Dots) */}
        <div className="bg-[#FAD6DE]/40 p-4 sm:p-5 flex flex-col gap-3 justify-between">
          <div className="relative aspect-[4/4.3] w-full rounded-2xl overflow-hidden bg-[#FDF8F2] border border-[#F0DFE3] flex items-center justify-center">
            {activeSlide?.type === 'video' ? (
              <video
                key={activeSlide.src}
                src={activeSlide.src}
                controls
                autoPlay
                loop
                playsInline
                className="w-full h-full object-cover"
              />
            ) : (
              <ProductVisual
                imageUrl={activeSlide?.src}
                illustrationVariant={product.illustrationVariant}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            )}

            {slides.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => setSlideIdx((prev) => (prev - 1 + slides.length) % slides.length)}
                  aria-label="Previous slide"
                  className="absolute left-3 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-white/90 hover:bg-white text-[#2E1F24] flex items-center justify-center shadow-md transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() => setSlideIdx((prev) => (prev + 1) % slides.length)}
                  aria-label="Next slide"
                  className="absolute right-3 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-white/90 hover:bg-white text-[#2E1F24] flex items-center justify-center shadow-md transition-colors"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
                <span className="absolute top-3 left-3 z-10 px-2.5 py-1 rounded-full bg-white/90 text-[11px] font-semibold text-[#2E1F24] tabular-nums shadow-xs">
                  {slideIdx + 1} / {slides.length}
                </span>
              </>
            )}
          </div>

          {/* Thumbnail / Clip Switcher */}
          {slides.length > 1 && (
            <div className="flex items-center gap-2.5 overflow-x-auto pb-1">
              {slides.map((slide, idx) => {
                const isSelected = idx === slideIdx;
                if (slide.type === 'photo') {
                  return (
                    <button
                      key={`${slide.src}-${idx}`}
                      type="button"
                      onClick={() => setSlideIdx(idx)}
                      aria-label={`View photo ${idx + 1} of ${product.name}`}
                      className={`w-16 h-16 rounded-xl overflow-hidden border-2 shrink-0 transition-all ${
                        isSelected
                          ? 'border-[#C4364E] scale-[1.03]'
                          : 'border-white opacity-80 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={slide.src}
                        alt={`${product.name} view ${idx + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  );
                }

                const videoNumber =
                  slides.slice(0, idx + 1).filter((s) => s.type === 'video').length;
                return (
                  <button
                    key={`${slide.src}-${idx}`}
                    type="button"
                    onClick={() => setSlideIdx(idx)}
                    aria-label={`Play studio video ${videoNumber} of ${product.name}`}
                    className={`h-16 px-3.5 rounded-xl border-2 shrink-0 inline-flex items-center gap-1.5 text-xs font-semibold transition-all whitespace-nowrap ${
                      isSelected
                        ? 'border-[#C4364E] bg-[#C4364E] text-white'
                        : 'border-white bg-white text-[#C4364E] hover:bg-[#FAD6DE]/40'
                    }`}
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    {slides.filter((s) => s.type === 'video').length > 1
                      ? `Clip ${videoNumber}`
                      : 'Video'}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Right: Contiguous Purchase Module */}
        <div className="p-6 sm:p-8 flex flex-col justify-between gap-5">
          <div>
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.12em] text-[#6C555D]">
                  {product.category} · {product.material}
                </p>
                <h2
                  id="pdp-title"
                  className="font-display text-3xl font-semibold text-[#2E1F24] mt-1 leading-tight"
                >
                  {product.name}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close product details"
                className="p-2 rounded-full text-[#6C555D] hover:text-[#2E1F24] hover:bg-[#FAD6DE]/40 transition-colors shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex items-center gap-3 mt-3 text-sm text-[#6C555D]">
              <span className="font-semibold text-xl text-[#C4364E] tabular-nums">
                ₹{activePrice}
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 tabular-nums">
                <Star className="w-4 h-4 fill-[#C4364E] text-[#C4364E]" />
                {product.rating.toFixed(1)} ({product.reviewCount} reviews)
              </span>
            </div>

            <p className="text-sm text-[#4B2E36] leading-relaxed mt-3.5">
              {product.fullDescription}
            </p>

            {/* Colorway / Edition Selection */}
            <div className="mt-5">
              <div className="flex items-center justify-between text-xs mb-2">
                <span className="font-medium text-[#2E1F24]">Look & Colorway</span>
                <span className="text-[#6C555D]">{selectedColor}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.colorways.map((cw) => {
                  const active = selectedColor === cw.name;
                  return (
                    <button
                      key={cw.name}
                      type="button"
                      onClick={() => setSelectedColor(cw.name)}
                      className={`inline-flex items-center gap-2 px-3 py-2 rounded-full border text-xs font-medium transition-all whitespace-nowrap shrink-0 ${
                        active
                          ? 'border-[#C4364E] bg-[#FAD6DE]/45 text-[#2E1F24]'
                          : 'border-[#F0DFE3] bg-white text-[#6C555D] hover:border-[#C4364E]/50'
                      }`}
                    >
                      <span
                        className="w-3 h-3 rounded-full border border-black/10 shrink-0"
                        style={{ backgroundColor: cw.hex }}
                      />
                      {cw.name}
                      {active && <Check className="w-3.5 h-3.5 text-[#C4364E]" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Size / Option Selection */}
            <div className="mt-4">
              <span className="block text-xs font-medium text-[#2E1F24] mb-2">
                Size & Option
              </span>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => {
                  const active = selectedSize === size;
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`px-3.5 py-2 rounded-full border text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                        active
                          ? 'border-[#C4364E] bg-[#C4364E] text-white'
                          : 'border-[#F0DFE3] bg-white text-[#2E1F24] hover:bg-[#FAD6DE]/30'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Photo & Look Customization for Person / Pet Replicas */}
            {product.supportsPhotoCustomization && (
              <div
                className={`mt-4 p-4 rounded-2xl border space-y-2.5 ${
                  photoError
                    ? 'bg-[#FAD6DE]/60 border-[#C4364E]'
                    : 'bg-[#FAD6DE]/35 border-[#F0DFE3]'
                }`}
              >
                <span className="block text-xs font-semibold text-[#2E1F24]">
                  {product.requiresPhotoUpload
                    ? 'Upload Your Pet Dog’s Picture (Required to Order)'
                    : 'Customize From Your Picture or Look Details'}
                </span>
                <label
                  className={`flex items-center justify-between gap-2 px-3.5 py-2 rounded-xl border border-dashed bg-white cursor-pointer text-xs text-[#6C555D] hover:border-[#C4364E] ${
                    photoError ? 'border-[#C4364E]' : 'border-[#C4364E]/60'
                  }`}
                >
                  <span className="inline-flex items-center gap-2 truncate">
                    {referencePhotoName ? (
                      <>
                        <ImageIcon className="w-4 h-4 text-[#C4364E] shrink-0" />
                        <span className="text-[#2E1F24] font-medium truncate">
                          {referencePhotoName}
                        </span>
                      </>
                    ) : (
                      <>
                        <Upload className="w-4 h-4 text-[#C4364E] shrink-0" />
                        <span>
                          {product.requiresPhotoUpload
                            ? 'Upload your dog’s photo (required) *'
                            : 'Upload person’s reference photo (optional)'}
                        </span>
                      </>
                    )}
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handlePhotoUpload}
                    className="sr-only"
                  />
                </label>

                {photoError && (
                  <p role="alert" className="text-xs font-medium text-[#C4364E]">
                    {photoError}
                  </p>
                )}

                <input
                  type="text"
                  value={lookNotes}
                  onChange={(e) => setLookNotes(e.target.value)}
                  placeholder={
                    product.id === 'pt-pet-dog-replica'
                      ? 'Dog’s name, coat patches, ear shape, or collar color...'
                      : 'Hairstyle, outfit colors, glasses, or expression notes...'
                  }
                  className="w-full px-3.5 py-2 rounded-xl border border-[#F0DFE3] bg-white text-xs text-[#2E1F24] placeholder:text-[#9E848C] focus:outline-none focus:border-[#C4364E]"
                />
              </div>
            )}

            {/* Custom Color Note Input for Bouquets & Plushies */}
            {product.supportsColorNote && (
              <div className="mt-4 p-4 rounded-2xl bg-[#FAD6DE]/35 border border-[#F0DFE3] space-y-2">
                <label
                  htmlFor="bouquet-color-notes"
                  className="block text-xs font-semibold text-[#2E1F24]"
                >
                  {product.id === 'pt-six-rose-bouquet'
                    ? 'Customize Your 6 Rose & Ribbon Colors (Optional)'
                    : product.id === 'pt-spiderman-stem'
                    ? 'Customize Spiderman, Wrap & Ribbon Colors (Optional)'
                    : product.id === 'pt-hanuman-ji-figure'
                    ? 'Customize Dhoti Shade or Gift Note (Optional)'
                    : product.id === 'pt-small-sunflower'
                    ? 'Customize Ribbon Color or Gift Note (Optional)'
                    : product.id === 'pt-tiny-chick-keychain'
                    ? 'Customize Hood Color or Clasp Note (Optional)'
                    : product.id === 'pt-strawberries-cigs-keychain'
                    ? 'Customize Flower Color or Gift Note (Optional)'
                    : product.id === 'pt-crochet-bow-keychain'
                    ? 'Customize Bow Color or Edge Detail (Optional)'
                    : product.id === 'pt-mini-spiderman-plush'
                    ? 'Customize Suit Edition or Gift Note (Optional)'
                    : product.id === 'pt-mr-bean-teddy'
                    ? 'Customize Mini Scarf, Bow or Gift Note (Optional)'
                    : product.id === 'pt-vir18-keychain'
                    ? 'Customize Jersey Name, Number or Team Colors (Optional)'
                    : product.id === 'pt-mushroom-bunny-keychain'
                    ? 'Customize Beaded Name Necklace & Hat Color (Optional)'
                    : product.id === 'pt-lilac-halter-top'
                    ? 'Custom Measurements, Length or Color Notes (Optional)'
                    : product.id === 'pt-no-face-plush'
                    ? 'Customize Mask Accent or Gift Note (Optional)'
                    : product.id === 'pt-couple-star-moon-keychain'
                    ? 'Customize Moon/Star Colors or Gift Note (Optional)'
                    : product.id === 'pt-sunflower-bouquet'
                    ? 'Request Extra Flowers (₹200/pc) or Wrap Color (Optional)'
                    : product.id === 'pt-lavender-orchids-bouquet'
                    ? 'Customize Orchid Shade, Ribbon or Gift Note (Optional)'
                    : product.id === 'pt-spiderman-keychain'
                    ? 'Customize Suit Colors or Gift Note (Optional)'
                    : product.id === 'pt-single-crochet-rose'
                    ? 'Customize Rose Shade, Ribbon or Gift Note (Optional)'
                    : product.id === 'pt-blush-tulip-daisy-bouquet'
                    ? 'Customize Flower Shades, Wrap or Gift Note (Optional)'
                    : 'Customize Heart & Ribbon Colors (Optional)'}
                </label>
                <input
                  id="bouquet-color-notes"
                  type="text"
                  value={lookNotes}
                  onChange={(e) => setLookNotes(e.target.value)}
                  placeholder={
                    product.id === 'pt-six-rose-bouquet'
                      ? 'e.g. 3 pastel pink, 3 ivory roses with blush wrapping...'
                      : product.id === 'pt-spiderman-stem'
                      ? 'e.g. classic red mask, pastel pink Spider-Gwen, or custom ribbon...'
                      : product.id === 'pt-hanuman-ji-figure'
                      ? 'e.g. bright saffron dhoti, festive gift card message...'
                      : product.id === 'pt-small-sunflower'
                      ? 'e.g. pastel pink ribbon, kraft wrap, or custom gift tag...'
                      : product.id === 'pt-tiny-chick-keychain'
                      ? 'e.g. lavender hood, blush pink scarf, or bulk party tags...'
                      : product.id === 'pt-strawberries-cigs-keychain'
                      ? 'e.g. white daisy flower, pastel pink strawberry, or gift note...'
                      : product.id === 'pt-crochet-bow-keychain'
                      ? 'e.g. pastel lilac bow, sage green, or white scalloped trim...'
                      : product.id === 'pt-mini-spiderman-plush'
                      ? 'e.g. classic red & blue, Miles black suit, or gift tag note...'
                      : product.id === 'pt-mr-bean-teddy'
                      ? 'e.g. tiny pastel scarf, red bow tie, or birthday gift note...'
                      : product.id === 'pt-vir18-keychain'
                      ? 'e.g. custom initials & number, blue jersey, or gift tag...'
                      : product.id === 'pt-mushroom-bunny-keychain'
                      ? 'e.g. name beads "RIYA", pastel pink hat, or flower beads...'
                      : product.id === 'pt-lilac-halter-top'
                      ? 'e.g. bust 34 in, slightly longer torso, or buttercream shade...'
                      : product.id === 'pt-no-face-plush'
                      ? 'e.g. blush cheek markings, tiny gold heart, or gift note...'
                      : product.id === 'pt-couple-star-moon-keychain'
                      ? 'e.g. pastel pink star & cream moon, initials note...'
                      : product.id === 'pt-sunflower-bouquet'
                      ? 'e.g. 8 sunflowers, pink florist paper, or handwritten card...'
                      : product.id === 'pt-lavender-orchids-bouquet'
                      ? 'e.g. pastel pink petals, blush satin bow, or gift message...'
                      : product.id === 'pt-spiderman-keychain'
                      ? 'e.g. classic red & blue, Miles black suit, or gift tag...'
                      : product.id === 'pt-single-crochet-rose'
                      ? 'e.g. pastel pink rose, white satin bow, or gift note...'
                      : product.id === 'pt-blush-tulip-daisy-bouquet'
                      ? 'e.g. pastel pink tulip, extra daisies, or handwritten note...'
                      : 'e.g. baby blue heart, lilac ear bows, or custom gift tag...'
                  }
                  className="w-full px-3.5 py-2 rounded-xl border border-[#F0DFE3] bg-white text-xs text-[#2E1F24] placeholder:text-[#9E848C] focus:outline-none focus:border-[#C4364E]"
                />
              </div>
            )}

            {/* Craft specs */}
            <div className="mt-4 pt-3.5 border-t border-[#F0DFE3] space-y-1 text-xs text-[#6C555D]">
              <p>
                <strong className="text-[#2E1F24] font-medium">Stitch:</strong> {product.stitchStyle}
              </p>
              <p>
                <strong className="text-[#2E1F24] font-medium">Dimensions:</strong> {product.dimensions}
              </p>
              <p>
                <strong className="text-[#2E1F24] font-medium">Care:</strong> {product.careNotes}
              </p>
            </div>
          </div>

          {/* Purchase CTA Row */}
          <div className="pt-4 border-t border-[#F0DFE3] space-y-3">
            <div className="flex items-center gap-3">
              <div className="inline-flex items-center border border-[#F0DFE3] rounded-full bg-white">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="px-3.5 py-2 text-sm text-[#2E1F24] hover:bg-[#FAD6DE]/30 rounded-l-full"
                  aria-label="Decrease quantity"
                >
                  −
                </button>
                <span className="px-3 py-2 text-sm font-medium tabular-nums">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                  className="px-3.5 py-2 text-sm text-[#2E1F24] hover:bg-[#FAD6DE]/30 rounded-r-full"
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
                Add to Bag — <span className="tabular-nums">₹{activePrice * quantity}</span>
              </button>
            </div>

            <div className="flex items-center justify-between text-xs text-[#6C555D]">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-[#C4364E]" />
                Handcrafted in {product.leadTimeDays} days
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#6D8774]" />
                Free shipping over ₹{FREE_SHIPPING_THRESHOLD}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

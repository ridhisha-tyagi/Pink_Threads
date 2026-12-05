import { useState, useEffect } from 'react';
import { Flower2, ChevronLeft, ChevronRight, Play } from 'lucide-react';
import type { Product } from '../data/catalog';

export function BotanicalSprig({ className = 'w-6 h-6 text-[#C4364E]' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" className={className}>
      <path
        d="M32 54C32 39 32 25 32 12"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M32 38C24 37 18 32 16 25C23 25 29 29 32 38Z"
        stroke="#6D8774"
        strokeWidth="1.3"
        fill="#DCEEE2"
        fillOpacity="0.8"
      />
      <path
        d="M32 30C40 29 46 24 48 17C41 17 35 21 32 30Z"
        stroke="#6D8774"
        strokeWidth="1.3"
        fill="#DCEEE2"
        fillOpacity="0.8"
      />
      <circle cx="32" cy="14" r="3.5" fill="#FAD6DE" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="25.5" cy="17.5" r="3" fill="#FBE9D7" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="38.5" cy="17.5" r="3" fill="#FBE9D7" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="27.5" cy="10" r="2.8" fill="#FAD6DE" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="36.5" cy="10" r="2.8" fill="#FAD6DE" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="32" cy="14" r="1.6" fill="#C4364E" />
    </svg>
  );
}

export function FourPointBloom({ className = 'w-5 h-5 text-[#C4364E]' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M16 2C17.4 10.2 21.8 14.6 30 16C21.8 17.4 17.4 21.8 16 30C14.6 21.8 10.2 17.4 2 16C10.2 14.6 14.6 10.2 16 2Z" />
    </svg>
  );
}

export function FloralSectionDivider() {
  return (
    <div className="flex items-center justify-center gap-4 my-2" aria-hidden="true">
      <div className="h-px w-20 bg-[#F0DFE3]" />
      <BotanicalSprig className="w-6 h-6 text-[#C4364E]/80" />
      <div className="h-px w-20 bg-[#F0DFE3]" />
    </div>
  );
}

export function ProductVisual({
  imageUrl,
  videoUrl,
  alt,
  pastelBg = '#FAD6DE',
  className = 'w-full h-full object-cover',
}: {
  imageUrl?: string;
  videoUrl?: string;
  alt: string;
  pastelBg?: string;
  className?: string;
}) {
  const [hasError, setHasError] = useState(false);

  if (!imageUrl && videoUrl) {
    return (
      <video
        src={videoUrl}
        aria-label={alt}
        autoPlay
        muted
        loop
        playsInline
        className={className}
      />
    );
  }

  if (!imageUrl || hasError) {
    return (
      <div
        className="w-full h-full flex flex-col items-center justify-center p-6 text-center"
        style={{ backgroundColor: pastelBg }}
      >
        <Flower2 className="w-8 h-8 text-[#C4364E] mb-2" strokeWidth={1.5} />
        <span className="font-display text-lg text-[#2E1F24] font-semibold">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={imageUrl}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}

export interface MediaSlide {
  type: 'photo' | 'video';
  src: string;
}

export function buildProductMediaSlides(product: Product): MediaSlide[] {
  const photos =
    product.galleryImages && product.galleryImages.length > 0
      ? product.galleryImages
      : product.imageUrl
      ? [product.imageUrl]
      : [];
  const videos =
    product.galleryVideos && product.galleryVideos.length > 0
      ? product.galleryVideos
      : product.videoUrl
      ? [product.videoUrl]
      : [];

  return [
    ...photos.map((src) => ({ type: 'photo' as const, src })),
    ...videos.map((src) => ({ type: 'video' as const, src })),
  ];
}

export function ProductCardSlideshow({
  product,
  pastelBg,
  onOpenModal,
}: {
  product: Product;
  pastelBg: string;
  onOpenModal: (startWithVideo: boolean) => void;
}) {
  const slides = buildProductMediaSlides(product);
  const [slideIdx, setSlideIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    setSlideIdx(0);
  }, [product.id]);

  // Auto-advance slideshow gently when product has multiple media items
  useEffect(() => {
    if (slides.length <= 1 || isPaused) return;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    const timer = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % slides.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [slides.length, isPaused]);

  const activeSlide = slides[slideIdx] ?? slides[0];

  return (
    <div
      className="w-full h-full relative rounded-xl overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <button
        type="button"
        onClick={() => onOpenModal(activeSlide?.type === 'video')}
        className="w-full h-full block text-left"
        aria-label={`Inspect ${product.name}`}
      >
        {activeSlide?.type === 'video' ? (
          <video
            key={activeSlide.src}
            src={activeSlide.src}
            aria-label={`${product.name} preview clip`}
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <ProductVisual
            imageUrl={activeSlide?.src}
            alt={product.name}
            pastelBg={pastelBg}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        )}
      </button>

      {/* Slideshow Prev / Next Arrows & Dots for multi-media products */}
      {slides.length > 1 && (
        <>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setSlideIdx((prev) => (prev - 1 + slides.length) % slides.length);
            }}
            aria-label={`Previous media slide for ${product.name}`}
            className="absolute left-2 top-1/2 -translate-y-1/2 z-10 w-7 h-7 rounded-full bg-white/90 hover:bg-white text-[#2E1F24] flex items-center justify-center shadow-sm transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setSlideIdx((prev) => (prev + 1) % slides.length);
            }}
            aria-label={`Next media slide for ${product.name}`}
            className="absolute right-2 top-1/2 -translate-y-1/2 z-10 w-7 h-7 rounded-full bg-white/90 hover:bg-white text-[#2E1F24] flex items-center justify-center shadow-sm transition-colors"
          >
            <ChevronRight className="w-4 h-4" />
          </button>

          {/* Bottom slide indicator dots */}
          <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 z-10 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/85 backdrop-blur-sm shadow-sm">
            {slides.map((s, idx) => (
              <button
                key={`${s.src}-${idx}`}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setSlideIdx(idx);
                }}
                aria-label={`Show ${s.type} ${idx + 1} for ${product.name}`}
                className={`h-1.5 rounded-full transition-all ${
                  idx === slideIdx
                    ? 'w-4 bg-[#C4364E]'
                    : 'w-1.5 bg-[#C4364E]/35 hover:bg-[#C4364E]/65'
                }`}
              />
            ))}
          </div>
        </>
      )}

      {/* Top-left video switch button when product includes video slides */}
      {product.videoUrl && activeSlide?.type !== 'video' && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            const vidIndex = slides.findIndex((s) => s.type === 'video');
            if (vidIndex >= 0) setSlideIdx(vidIndex);
          }}
          aria-label={`Switch card preview to video for ${product.name}`}
          className="absolute top-2.5 left-2.5 z-10 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/90 hover:bg-white text-[11px] font-semibold text-[#C4364E] shadow-sm transition-colors"
        >
          <Play className="w-3 h-3 fill-current" />
          Video
        </button>
      )}
    </div>
  );
}

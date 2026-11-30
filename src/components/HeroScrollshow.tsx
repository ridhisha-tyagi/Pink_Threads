import { CATALOG_PRODUCTS, type Product } from '../data/catalog';
import { ProductVisual } from './FloralAccents';

interface HeroScrollshowProps {
  onInspectProduct: (product: Product) => void;
}

function ScrollshowLane({
  products,
  direction,
  onInspectProduct,
}: {
  products: Product[];
  direction: 'up' | 'down';
  onInspectProduct: (product: Product) => void;
}) {
  const repeated = [...products, ...products];

  return (
    <div className="h-full overflow-hidden">
      <div
        className={`flex flex-col hero-scroll-track will-change-transform ${
          direction === 'up' ? 'animate-hero-scroll-up' : 'animate-hero-scroll-down'
        }`}
      >
        {repeated.map((product, idx) => {
          const isDuplicate = idx >= products.length;
          return (
            <div key={`${product.id}-${idx}`} className="pb-2" aria-hidden={isDuplicate}>
              <button
                type="button"
                tabIndex={isDuplicate ? -1 : 0}
                onClick={() => onInspectProduct(product)}
                aria-label={`View ${product.name} (₹${product.price})`}
                className="w-full text-left rounded-xl overflow-hidden bg-[#FDF8F2] border border-white/90 shadow-xs hover:shadow-md hover:border-[#C4364E] transition-all group block"
              >
                <div className="aspect-[4/3.6] w-full overflow-hidden bg-[#FDF3F5]">
                  <ProductVisual
                    imageUrl={product.imageUrl || product.galleryImages?.[0]}
                    videoUrl={product.videoUrl || product.galleryVideos?.[0]}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="px-2 py-1.5 flex items-center justify-between gap-1.5">
                  <span className="text-[10px] font-semibold text-[#2E1F24] truncate group-hover:text-[#C4364E] transition-colors">
                    {product.name}
                  </span>
                  <span className="text-[10px] font-semibold text-[#C4364E] tabular-nums shrink-0">
                    ₹{product.price}
                  </span>
                </div>
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function HeroScrollshow({ onInspectProduct }: HeroScrollshowProps) {
  const laneUp = CATALOG_PRODUCTS.filter((_, idx) => idx % 2 === 0);
  const laneDown = CATALOG_PRODUCTS.filter((_, idx) => idx % 2 === 1);

  return (
    <div
      className="relative h-[240px] sm:h-[270px] lg:h-[300px] w-full max-w-[340px] sm:ml-auto grid grid-cols-2 gap-2.5 overflow-hidden rounded-2xl"
      aria-label="Scrollshow preview of all Pink Threads products"
    >
      {/* Top soft blush fade */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-8 z-10 bg-gradient-to-b from-[#FAD6DE] via-[#FAD6DE]/70 to-transparent"
      />

      <ScrollshowLane
        products={laneUp}
        direction="up"
        onInspectProduct={onInspectProduct}
      />
      <ScrollshowLane
        products={laneDown}
        direction="down"
        onInspectProduct={onInspectProduct}
      />

      {/* Bottom soft blush fade */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-8 z-10 bg-gradient-to-t from-[#FAD6DE] via-[#FAD6DE]/70 to-transparent"
      />
    </div>
  );
}

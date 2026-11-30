import { ArrowUpRight, Heart, SlidersHorizontal, Star } from 'lucide-react';
import { CATALOG_PRODUCTS, type Product } from '../data/catalog';
import { BotanicalSprig, ProductCardSlideshow } from './FloralAccents';

interface StudioSectionProps {
  favoriteIds: string[];
  onToggleFavorite: (productId: string) => void;
  onInspectProduct: (product: Product, startWithVideo?: boolean) => void;
  onExploreMore?: () => void;
}

const STUDIO_CARD_PASTELS = [
  '#FBE9D7', // Warm Peach Cream
  '#CDE4F5', // Baby Sky Blue
  '#DCEEE2', // Soft Mint Sage
  '#EAE0F5', // Soft Lilac
  '#FAD6DE', // Blush Pink
  '#FBE9D7', // Warm Peach Cream
  '#CDE4F5', // Baby Sky Blue
];

function getStudioBadgeText(product: Product): string {
  if (product.requiresPhotoUpload) return 'Dog Photo Required';
  if (product.supportsPhotoCustomization) return 'Upload Reference Photo';
  if (product.id === 'pt-sunflower-bouquet') return '+₹200 / Extra Flower';
  if (product.category === 'Apparel') return 'Custom Colors & Fit';
  return 'Custom Colors';
}

export function StudioSection({
  favoriteIds,
  onToggleFavorite,
  onInspectProduct,
  onExploreMore,
}: StudioSectionProps) {
  const studioProducts = CATALOG_PRODUCTS.filter((p) => p.collection === 'studio');

  return (
    <section id="studio" className="px-5 sm:px-9 py-10">
      <div className="bg-[#FAD6DE]/35 border border-[#F0DFE3] rounded-3xl p-6 sm:p-10">
        {/* Clean Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 mb-8 border-b border-[#EED7DD]">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-[#7D3545] font-medium">
              <BotanicalSprig className="w-4 h-4 text-[#C4364E]" />
              <span>Customizable Collection · {studioProducts.length} Pieces</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#C4364E] mt-1.5">
              Studio
            </h2>
            <p className="text-sm sm:text-base text-[#4B2E36] mt-2 leading-relaxed">
              Every piece in Studio is made to your request—upload a photo for person or pet dog
              replicas, choose custom yarn shades and sizing for tops, or add extra blooms to
              sunflower bouquets.
            </p>
          </div>
          <div className="flex flex-col sm:items-end gap-1.5 shrink-0">
            <p className="text-xs text-[#6C555D]">
              Select any piece below to customize & add to bag
            </p>
            {onExploreMore && (
              <button
                type="button"
                onClick={onExploreMore}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#C4364E] hover:underline underline-offset-4 whitespace-nowrap"
              >
                Explore More! (As-Shown Collection)
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Studio Grid (7 customizable items) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {studioProducts.map((product, index) => {
            const pastelBg = STUDIO_CARD_PASTELS[index % STUDIO_CARD_PASTELS.length];
            const isFav = favoriteIds.includes(product.id);
            const badgeText = getStudioBadgeText(product);

            return (
              <article
                key={product.id}
                className="group bg-[#FDF8F2] border border-[#F0DFE3] rounded-2xl p-3.5 flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5 shadow-xs"
              >
                <div>
                  <div
                    className="relative aspect-[4/4.1] w-full rounded-xl p-2.5 overflow-hidden"
                    style={{ backgroundColor: pastelBg }}
                  >
                    <button
                      type="button"
                      onClick={() => onToggleFavorite(product.id)}
                      aria-label={
                        isFav
                          ? `Remove ${product.name} from favorites`
                          : `Save ${product.name} to favorites`
                      }
                      className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-white/90 hover:bg-white flex items-center justify-center transition-colors shadow-sm"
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
                      onOpenModal={(startWithVideo) => onInspectProduct(product, startWithVideo)}
                    />
                  </div>

                  <div className="pt-3.5 px-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] uppercase tracking-[0.08em] text-[#7D3545] font-medium">
                        {badgeText}
                      </span>
                      <span className="inline-flex items-center gap-0.5 text-xs text-[#6C555D] tabular-nums">
                        <Star className="w-3 h-3 fill-[#C4364E] text-[#C4364E]" />
                        {product.rating.toFixed(1)}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onInspectProduct(product, false)}
                      className="text-left block w-full mt-1"
                    >
                      <h3 className="text-base font-semibold text-[#2E1F24] group-hover:text-[#C4364E] transition-colors truncate">
                        {product.name}
                      </h3>
                    </button>

                    <p className="text-xs text-[#6C555D] leading-relaxed mt-1 line-clamp-2">
                      {product.shortDescription}
                    </p>
                  </div>
                </div>

                <div className="pt-3.5 mt-3.5 px-1 border-t border-[#F0DFE3] flex items-center justify-between gap-3">
                  <div>
                    <span className="block text-[10px] uppercase tracking-wider text-[#6C555D]">
                      Starting Price
                    </span>
                    <span className="text-base font-semibold text-[#C4364E] tabular-nums">
                      ₹{product.price}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onInspectProduct(product, false)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#C4364E] hover:bg-[#A6293F] text-white text-xs font-medium transition-colors whitespace-nowrap shrink-0"
                  >
                    <SlidersHorizontal className="w-3.5 h-3.5" />
                    Customize
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

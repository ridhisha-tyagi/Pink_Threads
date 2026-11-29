import { ArrowRight, Camera, Flower2, Sparkles } from 'lucide-react';
import { CATALOG_PRODUCTS, type Product, type ProductCategory } from '../data/catalog';
import { BotanicalSprig } from './FloralAccents';

interface StudioHighlightsSectionProps {
  onInspectProduct: (product: Product) => void;
  onSelectCategory: (category: ProductCategory) => void;
}

export function StudioHighlightsSection({
  onInspectProduct,
  onSelectCategory,
}: StudioHighlightsSectionProps) {
  const personReplica = CATALOG_PRODUCTS.find((p) => p.id === 'pt-custom-replica-doll');
  const dogReplica = CATALOG_PRODUCTS.find((p) => p.id === 'pt-pet-dog-replica');
  const roseBouquet = CATALOG_PRODUCTS.find((p) => p.id === 'pt-six-rose-bouquet');
  const sunflowerBouquet = CATALOG_PRODUCTS.find((p) => p.id === 'pt-sunflower-bouquet');
  const bowKeychain = CATALOG_PRODUCTS.find((p) => p.id === 'pt-crochet-bow-keychain');
  const lilacTop = CATALOG_PRODUCTS.find((p) => p.id === 'pt-lilac-halter-top');

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="made-to-order" className="px-5 sm:px-9 py-14">
      <div className="bg-[#FAD6DE]/35 border border-[#F0DFE3] rounded-3xl p-6 sm:p-10">
        <div className="max-w-2xl mx-auto text-center mb-10">
          <div className="flex items-center justify-center gap-2 text-xs uppercase tracking-[0.14em] text-[#7D3545] mb-2">
            <BotanicalSprig className="w-5 h-5 text-[#C4364E]" />
            <span>Signature Studio Specialties</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#C4364E] text-balance">
            Photo Replicas, Everlasting Blooms & Pocket Charms
          </h2>
          <p className="text-sm sm:text-base text-[#5C444B] mt-3 leading-relaxed">
            Whether you are gifting a custom 5-inch doll stitched from a photo, a wrapped flower
            bouquet that never wilts, or a handmade keychain charm, every piece is crocheted by hand.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: Custom Photo Replicas */}
          <article className="bg-[#FDF8F2] border border-[#F0DFE3] rounded-2xl p-6 flex flex-col justify-between gap-5">
            <div>
              <div className="w-10 h-10 rounded-full bg-[#FAD6DE] flex items-center justify-center mb-4">
                <Camera className="w-5 h-5 text-[#C4364E]" />
              </div>
              <p className="text-[11px] uppercase tracking-[0.12em] text-[#7D3545] font-medium">
                ₹250 – ₹500 · Made From Your Photo
              </p>
              <h3 className="font-display text-2xl font-semibold text-[#2E1F24] mt-1">
                Person & Pet Dog Replicas
              </h3>
              <p className="text-sm text-[#5C444B] mt-2 leading-relaxed">
                Upload a picture directly while ordering to get a 5-inch person replica (₹500) or
                a seated crochet replica of your pet dog (₹250).
              </p>
            </div>

            <div className="space-y-2 pt-3 border-t border-[#F0DFE3]">
              {personReplica && (
                <button
                  type="button"
                  onClick={() => onInspectProduct(personReplica)}
                  className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl border border-[#F0DFE3] bg-white hover:border-[#C4364E] text-xs font-medium text-[#2E1F24] transition-colors"
                >
                  <span>5-Inch Person Replica (₹500)</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#C4364E]" />
                </button>
              )}
              {dogReplica && (
                <button
                  type="button"
                  onClick={() => onInspectProduct(dogReplica)}
                  className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl border border-[#F0DFE3] bg-white hover:border-[#C4364E] text-xs font-medium text-[#2E1F24] transition-colors"
                >
                  <span>Pet Dog Replica (₹250 · Photo Req.)</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#C4364E]" />
                </button>
              )}
            </div>
          </article>

          {/* Card 2: Custom Flower Bouquets */}
          <article className="bg-[#FDF8F2] border border-[#F0DFE3] rounded-2xl p-6 flex flex-col justify-between gap-5">
            <div>
              <div className="w-10 h-10 rounded-full bg-[#FBE9D7] flex items-center justify-center mb-4">
                <Flower2 className="w-5 h-5 text-[#C4364E]" />
              </div>
              <p className="text-[11px] uppercase tracking-[0.12em] text-[#7D3545] font-medium">
                ₹150 – ₹1,200 · Florist Wrapped
              </p>
              <h3 className="font-display text-2xl font-semibold text-[#2E1F24] mt-1">
                Everlasting Flower Bouquets
              </h3>
              <p className="text-sm text-[#5C444B] mt-2 leading-relaxed">
                From single ₹150 roses and ₹400 sunflower bouquets (add blooms at ₹200 each) to
                custom-color 6-rose bouquets, lavender orchids, and mixed tulip bouquets.
              </p>
            </div>

            <div className="space-y-2 pt-3 border-t border-[#F0DFE3]">
              {roseBouquet && (
                <button
                  type="button"
                  onClick={() => onInspectProduct(roseBouquet)}
                  className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl border border-[#F0DFE3] bg-white hover:border-[#C4364E] text-xs font-medium text-[#2E1F24] transition-colors"
                >
                  <span>6-Rose Bouquet (Custom Colors · ₹1,000)</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#C4364E]" />
                </button>
              )}
              {sunflowerBouquet && (
                <button
                  type="button"
                  onClick={() => onInspectProduct(sunflowerBouquet)}
                  className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl border border-[#F0DFE3] bg-white hover:border-[#C4364E] text-xs font-medium text-[#2E1F24] transition-colors"
                >
                  <span>Sunflower Bouquet (₹400 · ₹200/Flower)</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#C4364E]" />
                </button>
              )}
            </div>
          </article>

          {/* Card 3: Keychains, Plushies & Crochet Top */}
          <article className="bg-[#FDF8F2] border border-[#F0DFE3] rounded-2xl p-6 flex flex-col justify-between gap-5">
            <div>
              <div className="w-10 h-10 rounded-full bg-[#DCEEE2] flex items-center justify-center mb-4">
                <Sparkles className="w-5 h-5 text-[#C4364E]" />
              </div>
              <p className="text-[11px] uppercase tracking-[0.12em] text-[#7D3545] font-medium">
                ₹100 – ₹1,200 · Ready-to-Order Favorites
              </p>
              <h3 className="font-display text-2xl font-semibold text-[#2E1F24] mt-1">
                Keychains, Plushies & Apparel
              </h3>
              <p className="text-sm text-[#5C444B] mt-2 leading-relaxed">
                Shop character plushies (Bunny, Hanuman Ji, Spiderman, Mr. Bean Teddy, No-Face),
                pocket keychains starting at ₹100, and our handmade lilac lace halter top.
              </p>
            </div>

            <div className="space-y-2 pt-3 border-t border-[#F0DFE3]">
              {bowKeychain && (
                <button
                  type="button"
                  onClick={() => onInspectProduct(bowKeychain)}
                  className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl border border-[#F0DFE3] bg-white hover:border-[#C4364E] text-xs font-medium text-[#2E1F24] transition-colors"
                >
                  <span>Ribbon Bow Keychain (Custom Shade · ₹250)</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#C4364E]" />
                </button>
              )}
              {lilacTop ? (
                <button
                  type="button"
                  onClick={() => onInspectProduct(lilacTop)}
                  className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl border border-[#F0DFE3] bg-white hover:border-[#C4364E] text-xs font-medium text-[#2E1F24] transition-colors"
                >
                  <span>Lilac Lace Halter Top (₹1,200)</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#C4364E]" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    onSelectCategory('Accessories');
                    scrollTo('collection');
                  }}
                  className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl border border-[#F0DFE3] bg-white hover:border-[#C4364E] text-xs font-medium text-[#2E1F24] transition-colors"
                >
                  <span>Browse All Keychains & Accessories</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#C4364E]" />
                </button>
              )}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

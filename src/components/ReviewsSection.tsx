import { useState, type FormEvent } from 'react';
import { Star, CheckCircle2, MessageSquarePlus } from 'lucide-react';
import { CATALOG_PRODUCTS, type ProductCategory, type Review } from '../data/catalog';

interface ReviewsSectionProps {
  reviews: Review[];
  onReviewAdded: (review: Review) => void;
}

export function ReviewsSection({ reviews, onReviewAdded }: ReviewsSectionProps) {
  const [filterCat, setFilterCat] = useState<'All' | ProductCategory>('All');
  const [showForm, setShowForm] = useState(false);

  const [author, setAuthor] = useState('');
  const [location, setLocation] = useState('');
  const [productId, setProductId] = useState(CATALOG_PRODUCTS[0].id);
  const [rating, setRating] = useState(5);
  const [title, setTitle] = useState('');
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const filtered =
    filterCat === 'All' ? reviews : reviews.filter((r) => r.category === filterCat);

  const avgRating =
    reviews.length > 0
      ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
      : '4.9';

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg(null);
    setSuccessMsg(null);

    try {
      const resp = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          author,
          location,
          productId,
          rating,
          title,
          comment,
        }),
      });
      const data = await resp.json();
      if (!resp.ok) {
        throw new Error(data.error || 'Unable to submit review.');
      }
      onReviewAdded(data.review as Review);
      setAuthor('');
      setLocation('');
      setTitle('');
      setComment('');
      setRating(5);
      setShowForm(false);
      setSuccessMsg('Thank you for sharing your Pink Threads review.');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to post review.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="reviews" className="px-5 sm:px-9 py-14">
      <div>
        {/* Top Trust & Summary Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#F0DFE3]">
          <div>
            <p className="text-xs uppercase tracking-[0.14em] text-[#6C555D]">
              Customer Trust & Craft Notes
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#C4364E] mt-1">
              Loved by Slow-Craft Collectors
            </h2>
            <div className="flex flex-wrap items-center gap-4 mt-3 text-sm text-[#4B2E36]">
              <span className="inline-flex items-center gap-1.5 font-semibold text-[#2E1F24] tabular-nums">
                <Star className="w-4 h-4 fill-[#C4364E] text-[#C4364E]" />
                {avgRating} / 5.0 Average
              </span>
              <span aria-hidden="true" className="text-[#C7B3BA]">·</span>
              <span className="tabular-nums">{reviews.length} Verified Studio Reviews</span>
              <span aria-hidden="true" className="text-[#C7B3BA]">·</span>
              <span>99% On-Time Handcrafted Dispatch</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Interactive category segmented tabs */}
            <div className="inline-flex flex-wrap items-center p-1 rounded-full bg-[#F6E2E7] gap-1">
              {(['All', 'Dolls & Plushies', 'Apparel', 'Accessories', 'Home Decor'] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilterCat(cat)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    filterCat === cat
                      ? 'bg-white text-[#2E1F24] shadow-sm'
                      : 'text-[#6C555D] hover:text-[#2E1F24]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setShowForm((s) => !s)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#C4364E] text-[#C4364E] hover:bg-[#FAD6DE]/40 text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              <MessageSquarePlus className="w-3.5 h-3.5" />
              {showForm ? 'Close Form' : 'Write a Review'}
            </button>
          </div>
        </div>

        {successMsg && (
          <div className="mt-6 p-3.5 rounded-xl bg-[#F1F6F2] border border-[#C6D8C8] text-xs text-[#3C523F] flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            {successMsg}
          </div>
        )}

        {/* Interactive Review Composer */}
        {showForm && (
          <form
            onSubmit={handleSubmit}
            className="mt-8 bg-white border border-[#EADCE0] rounded-2xl p-6 space-y-4"
          >
            <h3 className="font-display text-2xl font-semibold text-[#2D2327]">
              Share Your Handmade Piece Experience
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label htmlFor="rev-author" className="block text-xs font-medium text-[#2D2327] mb-1">
                  Your Name
                </label>
                <input
                  id="rev-author"
                  type="text"
                  required
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  placeholder="e.g. Elena Ross"
                  className="w-full px-3.5 py-2 rounded-lg border border-[#EADCE0] bg-[#FDFBFA] text-sm focus:outline-none focus:border-[#A64D69]"
                />
              </div>
              <div>
                <label htmlFor="rev-location" className="block text-xs font-medium text-[#2D2327] mb-1">
                  City
                </label>
                <input
                  id="rev-location"
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g. Bengaluru"
                  className="w-full px-3.5 py-2 rounded-lg border border-[#EADCE0] bg-[#FDFBFA] text-sm focus:outline-none focus:border-[#A64D69]"
                />
              </div>
              <div>
                <label htmlFor="rev-product" className="block text-xs font-medium text-[#2D2327] mb-1">
                  Piece Purchased
                </label>
                <select
                  id="rev-product"
                  value={productId}
                  onChange={(e) => setProductId(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-lg border border-[#EADCE0] bg-[#FDFBFA] text-sm focus:outline-none focus:border-[#A64D69]"
                >
                  {CATALOG_PRODUCTS.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-end">
              <div className="sm:col-span-2">
                <label htmlFor="rev-title" className="block text-xs font-medium text-[#2D2327] mb-1">
                  Review Headline
                </label>
                <input
                  id="rev-title"
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Gorgeous bouquet wrapping and neat crochet petals"
                  className="w-full px-3.5 py-2 rounded-lg border border-[#EADCE0] bg-[#FDFBFA] text-sm focus:outline-none focus:border-[#A64D69]"
                />
              </div>

              <div>
                <span className="block text-xs font-medium text-[#2D2327] mb-1">Rating</span>
                <div className="flex items-center gap-1.5 py-1.5">
                  {[1, 2, 3, 4, 5].map((starVal) => (
                    <button
                      key={starVal}
                      type="button"
                      onClick={() => setRating(starVal)}
                      aria-label={`Rate ${starVal} stars`}
                      className="p-1"
                    >
                      <Star
                        className={`w-5 h-5 ${
                          starVal <= rating
                            ? 'fill-[#A64D69] text-[#A64D69]'
                            : 'text-[#D6C6CC]'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <label htmlFor="rev-comment" className="block text-xs font-medium text-[#2D2327] mb-1">
                Your Feedback
              </label>
              <textarea
                id="rev-comment"
                rows={3}
                required
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Tell future shoppers about the stitching, bouquet wrapping, or gifting experience..."
                className="w-full px-3.5 py-2 rounded-lg border border-[#EADCE0] bg-[#FDFBFA] text-sm focus:outline-none focus:border-[#A64D69]"
              />
            </div>

            {errorMsg && (
              <p className="text-xs text-[#8A3A53]">{errorMsg}</p>
            )}

            <div className="flex justify-end">
              <button
                type="submit"
                disabled={submitting}
                className="px-5 py-2.5 rounded-lg bg-[#A64D69] hover:bg-[#8A3A53] text-white text-sm font-medium transition-colors"
              >
                {submitting ? 'Publishing...' : 'Publish Verified Review'}
              </button>
            </div>
          </form>
        )}

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10">
          {filtered.map((rev) => (
            <article
              key={rev.id}
              className="bg-white border border-[#EADCE0] rounded-2xl p-6 flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs text-[#6B585F]">
                  <span>{rev.productName} · {rev.category}</span>
                  <div className="flex items-center gap-0.5" aria-label={`${rev.rating} out of 5 stars`}>
                    {Array.from({ length: rev.rating }).map((_, idx) => (
                      <Star key={idx} className="w-3.5 h-3.5 fill-[#A64D69] text-[#A64D69]" />
                    ))}
                  </div>
                </div>

                <h3 className="font-display text-xl font-semibold text-[#2D2327] mt-2">
                  {rev.title}
                </h3>
                <p className="text-sm text-[#4A3B41] leading-relaxed mt-2">
                  “{rev.comment}”
                </p>
              </div>

              <div className="pt-3 border-t border-[#F1E7EA] flex items-center justify-between text-xs text-[#6B585F]">
                <span className="font-medium text-[#2D2327]">
                  {rev.author} · {rev.location}
                </span>
                <span className="inline-flex items-center gap-1 text-[#677A6A]">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Verified Buyer · {rev.date}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

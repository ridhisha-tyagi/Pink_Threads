import { useState, type FormEvent } from 'react';
import { Send, CheckCircle2, ArrowUpRight } from 'lucide-react';
import { BotanicalSprig } from './FloralAccents';

export function EnquirySection({ onExploreMore }: { onExploreMore?: () => void }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [enquiryType, setEnquiryType] = useState('Extra Flowers & Custom Bouquet Colors');
  const [preferredContact, setPreferredContact] = useState('Email');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg(null);
    setConfirmation(null);

    try {
      const resp = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          enquiryType,
          preferredContact,
          message,
        }),
      });
      const data = await resp.json();
      if (!resp.ok) {
        throw new Error(data.error || 'Unable to send enquiry.');
      }
      setConfirmation(data.message);
      setName('');
      setEmail('');
      setMessage('');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to send enquiry.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="enquiry" className="px-5 sm:px-9 pb-14">
      <div className="bg-[#CDE4F5]/35 border border-[#F0DFE3] rounded-3xl p-6 sm:p-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left editorial studio invitation */}
          <div className="lg:col-span-5 space-y-5">
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-[#6C555D]">
              <BotanicalSprig className="w-5 h-5 text-[#C4364E]" />
              <span>Studio Enquiries</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#C4364E] text-balance">
              Planning a Gift Bouquet, Photo Replica, or Bulk Return Gifts?
            </h2>
            <p className="text-sm sm:text-base text-[#5C444B] leading-relaxed">
              Every piece at Pink Threads is crocheted by hand. Send us a note for extra blooms on
              a bouquet, custom color requests, bulk party keychains, or replica photo questions.
            </p>

            <div className="pt-4 border-t border-[#E6D4DA] space-y-2.5 text-sm text-[#4B2E36]">
              <p>
                <strong className="font-medium text-[#2E1F24]">Studio Hours:</strong> Mon – Sat,
                9:30 AM – 6:00 PM
              </p>
              <p>
                <strong className="font-medium text-[#2E1F24]">Average Reply Time:</strong> Under
                24 hours
              </p>
              <p>
                <strong className="font-medium text-[#2E1F24]">Delivery:</strong> No delivery
                charge on orders above ₹500
              </p>
              <p>
                <strong className="font-medium text-[#2E1F24]">Florist Wrapping:</strong> Kraft &
                newsprint gift wrap finished with satin ribbon bows
              </p>
              {onExploreMore && (
                <button
                  type="button"
                  onClick={onExploreMore}
                  className="inline-flex items-center gap-1.5 pt-2 text-xs font-semibold text-[#C4364E] hover:underline underline-offset-4"
                >
                  Explore More!
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Right Enquiry Form */}
          <div className="lg:col-span-7 bg-[#FDF8F2] border border-[#F0DFE3] rounded-2xl p-6 sm:p-8">
            {confirmation ? (
              <div className="py-10 text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-[#DCEEE2] border border-[#B8D8C2] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6 text-[#3E644B]" />
                </div>
                <h3 className="font-display text-2xl font-semibold text-[#2E1F24]">
                  Enquiry Received
                </h3>
                <p className="text-sm text-[#4B2E36] max-w-md mx-auto">{confirmation}</p>
                <div className="flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => setConfirmation(null)}
                    className="px-5 py-2 rounded-full border border-[#C4364E] text-[#C4364E] hover:bg-[#FAD6DE]/40 text-xs font-semibold transition-colors"
                  >
                    Send Another Note
                  </button>
                  {onExploreMore && (
                    <button
                      type="button"
                      onClick={onExploreMore}
                      className="px-5 py-2 rounded-full bg-[#C4364E] hover:bg-[#A6293F] text-white text-xs font-semibold transition-colors"
                    >
                      Explore More!
                    </button>
                  )}
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="enq-name" className="block text-xs font-medium text-[#2E1F24] mb-1">
                      Your Name
                    </label>
                    <input
                      id="enq-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Clara Bennett"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#F0DFE3] bg-white text-sm focus:outline-none focus:border-[#C4364E]"
                    />
                  </div>
                  <div>
                    <label htmlFor="enq-email" className="block text-xs font-medium text-[#2E1F24] mb-1">
                      Email Address
                    </label>
                    <input
                      id="enq-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="clara@example.com"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#F0DFE3] bg-white text-sm focus:outline-none focus:border-[#C4364E]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="enq-type" className="block text-xs font-medium text-[#2E1F24] mb-1">
                      Enquiry Topic
                    </label>
                    <select
                      id="enq-type"
                      value={enquiryType}
                      onChange={(e) => setEnquiryType(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#F0DFE3] bg-white text-sm focus:outline-none focus:border-[#C4364E]"
                    >
                      <option>Extra Flowers & Custom Bouquet Colors</option>
                      <option>Custom Photo Replica Question</option>
                      <option>Bulk Keychains & Party Favors</option>
                      <option>Apparel Sizing & Order Update</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="enq-contact" className="block text-xs font-medium text-[#2E1F24] mb-1">
                      Preferred Reply Channel
                    </label>
                    <select
                      id="enq-contact"
                      value={preferredContact}
                      onChange={(e) => setPreferredContact(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#F0DFE3] bg-white text-sm focus:outline-none focus:border-[#C4364E]"
                    >
                      <option>Email</option>
                      <option>WhatsApp / SMS</option>
                      <option>Studio Call</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="enq-message" className="block text-xs font-medium text-[#2E1F24] mb-1">
                    Message
                  </label>
                  <textarea
                    id="enq-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your flower count, bouquet colors, keychain quantity, or gifting date..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#F0DFE3] bg-white text-sm focus:outline-none focus:border-[#C4364E]"
                  />
                </div>

                {errorMsg && <p className="text-xs text-[#C4364E]">{errorMsg}</p>}

                <div className="flex justify-end pt-1">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#C4364E] hover:bg-[#A6293F] text-white text-sm font-medium transition-colors"
                  >
                    <Send className="w-4 h-4" />
                    {submitting ? 'Sending...' : 'Send Enquiry'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

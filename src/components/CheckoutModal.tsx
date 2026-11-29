import { useState, type FormEvent } from 'react';
import {
  X,
  CreditCard,
  Smartphone,
  Wallet,
  Truck,
  ShieldCheck,
  CheckCircle2,
  Lock,
} from 'lucide-react';
import { FREE_SHIPPING_THRESHOLD, STANDARD_SHIPPING_FEE } from '../data/catalog';
import type { CartItem, OrderConfirmation } from '../types';

interface CheckoutModalProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onOrderComplete: (order: OrderConfirmation) => void;
}

type PaymentGateway = 'card' | 'upi' | 'paypal' | 'cod';

export function CheckoutModal({
  isOpen,
  items,
  onClose,
  onOrderComplete,
}: CheckoutModalProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [postalCode, setPostalCode] = useState('');

  const [paymentMethod, setPaymentMethod] = useState<PaymentGateway>('card');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvc, setCardCvc] = useState('');
  const [upiId, setUpiId] = useState('');
  const [paypalEmail, setPaypalEmail] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmedOrder, setConfirmedOrder] = useState<OrderConfirmation | null>(null);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const shippingFee =
    subtotal >= FREE_SHIPPING_THRESHOLD || subtotal === 0 ? 0 : STANDARD_SHIPPING_FEE;
  const total = subtotal + shippingFee;

  const formatCard = (val: string) => {
    const digits = val.replace(/\D/g, '').slice(0, 16);
    return digits.replace(/(.{4})/g, '$1 ').trim();
  };

  const handlePlaceOrder = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg(null);

    try {
      const resp = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customer: {
            fullName,
            email,
            phone,
            address,
            city,
            postalCode,
          },
          paymentMethod,
          paymentDetails: {
            cardNumber,
            cardExpiry,
            cardCvc,
            upiId,
            paypalEmail: paypalEmail || email,
          },
          items: items.map((i) => ({
            isCustom: i.isCustom,
            productId: i.productId,
            baseProductId: i.baseProductId,
            tierId: i.tierId,
            customizationPct: i.customizationPct,
            title: i.title,
            quantity: i.quantity,
            colorway: i.colorway,
            size: i.size,
          })),
        }),
      });
      const data = await resp.json();
      if (!resp.ok) {
        throw new Error(data.error || 'Checkout verification failed.');
      }
      const order = data as OrderConfirmation;
      setConfirmedOrder(order);
      onOrderComplete(order);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to complete order.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleCloseAfterConfirm = () => {
    setConfirmedOrder(null);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#2D2327]/45 backdrop-blur-[2px] p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Secure Checkout"
      onClick={confirmedOrder ? handleCloseAfterConfirm : onClose}
    >
      <div
        className="bg-[#FDFBFA] border border-[#EADCE0] rounded-2xl max-w-5xl w-full max-h-[92vh] overflow-y-auto shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar */}
        <div className="px-6 sm:px-8 py-5 border-b border-[#EADCE0] flex items-center justify-between bg-white">
          <div className="flex items-center gap-2.5">
            <Lock className="w-4 h-4 text-[#A64D69]" />
            <h2 className="font-display text-2xl font-semibold text-[#2D2327]">
              Pink Threads Secure Checkout
            </h2>
          </div>
          <button
            type="button"
            onClick={confirmedOrder ? handleCloseAfterConfirm : onClose}
            aria-label="Close checkout"
            className="p-2 rounded-lg text-[#6B585F] hover:text-[#2D2327] hover:bg-[#F3E9EC]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Confirmed Receipt Screen */}
        {confirmedOrder ? (
          <div className="p-8 sm:p-10 max-w-2xl mx-auto space-y-6">
            <div className="text-center space-y-2">
              <div className="w-12 h-12 rounded-full bg-[#EFF5F0] border border-[#C5D8C7] flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-6 h-6 text-[#506C54]" />
              </div>
              <p className="text-xs uppercase tracking-[0.14em] text-[#6B585F]">
                Order Verified
              </p>
              <h3 className="font-display text-3xl font-semibold text-[#2D2327]">
                {confirmedOrder.status}
              </h3>
              <p className="text-sm text-[#6B585F]">
                Receipt emailed to {confirmedOrder.customer.email} · Estimated dispatch in{' '}
                {confirmedOrder.estimatedDispatch}
              </p>
            </div>

            <div className="bg-white border border-[#EADCE0] rounded-2xl p-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs pb-4 border-b border-[#EADCE0]">
                <div>
                  <span className="block text-[#6B585F]">Deliver To</span>
                  <span className="font-medium text-[#2D2327] mt-0.5 block">
                    {confirmedOrder.customer.fullName}
                  </span>
                  <span className="text-[#4A3B41]">
                    {confirmedOrder.customer.address}, {confirmedOrder.customer.city}{' '}
                    {confirmedOrder.customer.postalCode}
                  </span>
                </div>
                <div>
                  <span className="block text-[#6B585F]">Payment Gateway</span>
                  <span className="font-medium text-[#2D2327] mt-0.5 block">
                    {confirmedOrder.paymentDetailSummary}
                  </span>
                  <span className="text-[#4A3B41]">Phone: {confirmedOrder.customer.phone}</span>
                </div>
              </div>

              <div className="space-y-2.5">
                {confirmedOrder.items.map((item, idx) => (
                  <div key={idx} className="flex justify-between text-sm">
                    <div>
                      <span className="font-medium text-[#2D2327]">
                        {item.quantity}× {item.title}
                      </span>
                      <span className="block text-xs text-[#6B585F]">{item.variantLabel}</span>
                    </div>
                    <span className="font-medium tabular-nums">
                      ₹{item.unitPrice * item.quantity}
                    </span>
                  </div>
                ))}
              </div>

              <div className="pt-3 border-t border-[#EADCE0] space-y-1 text-sm">
                <div className="flex justify-between text-[#6B585F]">
                  <span>Subtotal</span>
                  <span className="tabular-nums">₹{confirmedOrder.subtotal}</span>
                </div>
                <div className="flex justify-between text-[#6B585F]">
                  <span>Shipping</span>
                  <span className="tabular-nums">
                    {confirmedOrder.shippingFee === 0 ? 'Free' : `₹${confirmedOrder.shippingFee}`}
                  </span>
                </div>
                <div className="flex justify-between font-semibold text-[#2D2327] text-base pt-2 border-t border-[#EADCE0]">
                  <span>Total</span>
                  <span className="tabular-nums">₹{confirmedOrder.total}</span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCloseAfterConfirm}
              className="w-full py-3 rounded-full bg-[#C4364E] hover:bg-[#A6293F] text-white text-sm font-medium transition-colors"
            >
              Return to Pink Threads Boutique
            </button>
          </div>
        ) : items.length === 0 ? (
          <div className="p-12 text-center space-y-4">
            <p className="font-display text-2xl text-[#2D2327]">
              Your shopping bag is currently empty
            </p>
            <p className="text-sm text-[#6B585F]">
              Add a handmade piece or custom commission before checking out.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-lg bg-[#A64D69] text-white text-sm font-medium"
            >
              Browse Collection
            </button>
          </div>
        ) : (
          <form
            onSubmit={handlePlaceOrder}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 p-6 sm:p-8"
          >
            {/* Left: Customer & Multi-Gateway Payment */}
            <div className="lg:col-span-7 space-y-7">
              {/* 1. Shipping & Contact */}
              <div className="space-y-4">
                <h3 className="font-display text-2xl font-semibold text-[#2D2327]">
                  1. Delivery & Contact Details
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="chk-name" className="block text-xs font-medium text-[#2D2327] mb-1">
                      Full Name
                    </label>
                    <input
                      id="chk-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Ridhisha Tyagi"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#EADCE0] bg-white text-sm focus:outline-none focus:border-[#A64D69]"
                    />
                  </div>
                  <div>
                    <label htmlFor="chk-email" className="block text-xs font-medium text-[#2D2327] mb-1">
                      Email for Receipt
                    </label>
                    <input
                      id="chk-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#EADCE0] bg-white text-sm focus:outline-none focus:border-[#A64D69]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="chk-phone" className="block text-xs font-medium text-[#2D2327] mb-1">
                      Phone Number
                    </label>
                    <input
                      id="chk-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+1 555 234 5678"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#EADCE0] bg-white text-sm focus:outline-none focus:border-[#A64D69]"
                    />
                  </div>
                  <div>
                    <label htmlFor="chk-address" className="block text-xs font-medium text-[#2D2327] mb-1">
                      Street Address
                    </label>
                    <input
                      id="chk-address"
                      type="text"
                      required
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="42 Blossom Lane, Apt 3B"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#EADCE0] bg-white text-sm focus:outline-none focus:border-[#A64D69]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="chk-city" className="block text-xs font-medium text-[#2D2327] mb-1">
                      City
                    </label>
                    <input
                      id="chk-city"
                      type="text"
                      required
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="Portland"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#EADCE0] bg-white text-sm focus:outline-none focus:border-[#A64D69]"
                    />
                  </div>
                  <div>
                    <label htmlFor="chk-postal" className="block text-xs font-medium text-[#2D2327] mb-1">
                      Postal Code
                    </label>
                    <input
                      id="chk-postal"
                      type="text"
                      required
                      value={postalCode}
                      onChange={(e) => setPostalCode(e.target.value)}
                      placeholder="97205"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#EADCE0] bg-white text-sm focus:outline-none focus:border-[#A64D69]"
                    />
                  </div>
                </div>
              </div>

              {/* 2. Payment Gateway Selection */}
              <div className="space-y-4 pt-5 border-t border-[#EADCE0]">
                <h3 className="font-display text-2xl font-semibold text-[#2D2327]">
                  2. Select Payment Gateway
                </h3>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {[
                    { id: 'card' as const, label: 'Card', icon: CreditCard },
                    { id: 'upi' as const, label: 'UPI / QR', icon: Smartphone },
                    { id: 'paypal' as const, label: 'PayPal', icon: Wallet },
                    { id: 'cod' as const, label: 'Cash on Delivery', icon: Truck },
                  ].map((gw) => {
                    const Icon = gw.icon;
                    const active = paymentMethod === gw.id;
                    return (
                      <button
                        key={gw.id}
                        type="button"
                        onClick={() => setPaymentMethod(gw.id)}
                        className={`p-3 rounded-xl border text-left flex flex-col gap-1.5 transition-colors ${
                          active
                            ? 'border-[#A64D69] bg-[#F9F2F4] text-[#2D2327]'
                            : 'border-[#EADCE0] bg-white text-[#6B585F] hover:border-[#C9A6B1]'
                        }`}
                      >
                        <Icon className={`w-4 h-4 ${active ? 'text-[#A64D69]' : ''}`} />
                        <span className="text-xs font-semibold whitespace-nowrap">{gw.label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Gateway-Specific Fields */}
                {paymentMethod === 'card' && (
                  <div className="p-4 rounded-xl bg-white border border-[#EADCE0] space-y-3">
                    <div>
                      <label htmlFor="card-num" className="block text-xs font-medium text-[#2D2327] mb-1">
                        Card Number (Visa · Mastercard · Amex)
                      </label>
                      <input
                        id="card-num"
                        type="text"
                        required
                        value={cardNumber}
                        onChange={(e) => setCardNumber(formatCard(e.target.value))}
                        placeholder="4242 4242 4242 4242"
                        className="w-full px-3.5 py-2 rounded-lg border border-[#EADCE0] bg-[#FDFBFA] text-sm tabular-nums focus:outline-none focus:border-[#A64D69]"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label htmlFor="card-exp" className="block text-xs font-medium text-[#2D2327] mb-1">
                          Expiry (MM/YY)
                        </label>
                        <input
                          id="card-exp"
                          type="text"
                          required
                          maxLength={5}
                          value={cardExpiry}
                          onChange={(e) => setCardExpiry(e.target.value)}
                          placeholder="08/29"
                          className="w-full px-3.5 py-2 rounded-lg border border-[#EADCE0] bg-[#FDFBFA] text-sm tabular-nums focus:outline-none focus:border-[#A64D69]"
                        />
                      </div>
                      <div>
                        <label htmlFor="card-cvc" className="block text-xs font-medium text-[#2D2327] mb-1">
                          CVC
                        </label>
                        <input
                          id="card-cvc"
                          type="password"
                          required
                          maxLength={4}
                          value={cardCvc}
                          onChange={(e) => setCardCvc(e.target.value)}
                          placeholder="•••"
                          className="w-full px-3.5 py-2 rounded-lg border border-[#EADCE0] bg-[#FDFBFA] text-sm tabular-nums focus:outline-none focus:border-[#A64D69]"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {paymentMethod === 'upi' && (
                  <div className="p-4 rounded-xl bg-white border border-[#EADCE0] flex flex-col sm:flex-row gap-4 items-center">
                    <div className="w-24 h-24 rounded-xl bg-[#F9F2F4] border border-[#EADCE0] p-2 shrink-0 flex items-center justify-center">
                      {/* Crisp vector QR preview */}
                      <svg viewBox="0 0 64 64" className="w-full h-full text-[#2D2327]" fill="currentColor">
                        <rect x="6" y="6" width="18" height="18" rx="2" fill="none" stroke="currentColor" strokeWidth="4" />
                        <rect x="12" y="12" width="6" height="6" />
                        <rect x="40" y="6" width="18" height="18" rx="2" fill="none" stroke="currentColor" strokeWidth="4" />
                        <rect x="46" y="12" width="6" height="6" />
                        <rect x="6" y="40" width="18" height="18" rx="2" fill="none" stroke="currentColor" strokeWidth="4" />
                        <rect x="12" y="46" width="6" height="6" />
                        <rect x="30" y="10" width="4" height="10" />
                        <rect x="28" y="28" width="10" height="8" rx="1" fill="#A64D69" />
                        <rect x="42" y="32" width="14" height="4" />
                        <rect x="32" y="44" width="12" height="4" />
                        <rect x="48" y="42" width="8" height="14" />
                      </svg>
                    </div>
                    <div className="flex-1 w-full space-y-2">
                      <label htmlFor="upi-id" className="block text-xs font-medium text-[#2D2327]">
                        Enter UPI ID / VPA (GPay · PhonePe · Paytm)
                      </label>
                      <input
                        id="upi-id"
                        type="text"
                        required
                        value={upiId}
                        onChange={(e) => setUpiId(e.target.value)}
                        placeholder="yourname@okaxis"
                        className="w-full px-3.5 py-2 rounded-lg border border-[#EADCE0] bg-[#FDFBFA] text-sm focus:outline-none focus:border-[#A64D69]"
                      />
                      <p className="text-[11px] text-[#6B585F]">
                        Instant verification request sent to your UPI app for{' '}
                        <strong className="text-[#2D2327] tabular-nums">₹{total}</strong>.
                      </p>
                    </div>
                  </div>
                )}

                {paymentMethod === 'paypal' && (
                  <div className="p-4 rounded-xl bg-white border border-[#EADCE0] space-y-2.5">
                    <label htmlFor="paypal-email" className="block text-xs font-medium text-[#2D2327]">
                      PayPal / Express Wallet Email
                    </label>
                    <input
                      id="paypal-email"
                      type="email"
                      value={paypalEmail}
                      onChange={(e) => setPaypalEmail(e.target.value)}
                      placeholder={email || 'wallet@example.com'}
                      className="w-full px-3.5 py-2 rounded-lg border border-[#EADCE0] bg-[#FDFBFA] text-sm focus:outline-none focus:border-[#A64D69]"
                    />
                    <p className="text-[11px] text-[#6B585F]">
                      Protected by PayPal Buyer Protection for handmade commissions.
                    </p>
                  </div>
                )}

                {paymentMethod === 'cod' && (
                  <div className="p-4 rounded-xl bg-[#F9F2F4] border border-[#EADCE0] space-y-1.5 text-xs text-[#4A3B41]">
                    <p className="font-semibold text-[#2D2327]">
                      Cash on Delivery — Total Payable at Doorstep: <span className="tabular-nums">₹{total}</span>
                    </p>
                    <p>
                      Free delivery applies automatically on orders ₹{FREE_SHIPPING_THRESHOLD}+. Please keep your phone
                      number reachable for courier arrival confirmation.
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Right: Order Summary Sidebar */}
            <div className="lg:col-span-5">
              <div className="bg-white border border-[#EADCE0] rounded-2xl p-6 space-y-5 sticky top-4">
                <h3 className="font-display text-2xl font-semibold text-[#2D2327]">
                  Order Summary
                </h3>

                <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
                  {items.map((item) => (
                    <div key={item.cartKey} className="flex justify-between gap-3 text-sm">
                      <div className="min-w-0">
                        <p className="font-medium text-[#2D2327] truncate">
                          {item.quantity}× {item.title}
                        </p>
                        <p className="text-xs text-[#6B585F] truncate">{item.variantLabel}</p>
                      </div>
                      <span className="font-medium text-[#2D2327] tabular-nums shrink-0">
                        ₹{item.unitPrice * item.quantity}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="pt-4 border-t border-[#EADCE0] space-y-2 text-sm">
                  <div className="flex justify-between text-[#6B585F]">
                    <span>Subtotal</span>
                    <span className="tabular-nums">₹{subtotal}</span>
                  </div>
                  <div className="flex justify-between text-[#6B585F]">
                    <span>Tracked Shipping</span>
                    <span className="tabular-nums">
                      {shippingFee === 0 ? `Free (₹${FREE_SHIPPING_THRESHOLD}+ threshold)` : `₹${shippingFee}`}
                    </span>
                  </div>
                  <div className="flex justify-between text-base font-semibold text-[#2D2327] pt-2 border-t border-[#EADCE0]">
                    <span>Total Due</span>
                    <span className="tabular-nums">₹{total}</span>
                  </div>
                </div>

                {errorMsg && (
                  <div className="p-3 rounded-lg bg-[#FDF2F4] border border-[#E5BCC6] text-xs text-[#8A3A53]">
                    {errorMsg}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3 px-5 rounded-full bg-[#C4364E] hover:bg-[#A6293F] disabled:opacity-60 text-white text-sm font-medium transition-colors"
                >
                  {submitting
                    ? 'Verifying & Confirming...'
                    : paymentMethod === 'cod'
                    ? `Confirm COD Order — ₹${total}`
                    : `Pay Securely — ₹${total}`}
                </button>

                <div className="flex items-center justify-center gap-2 text-xs text-[#6B585F]">
                  <ShieldCheck className="w-4 h-4 text-[#677A6A]" />
                  <span>256-bit encrypted checkout · Server-verified pricing</span>
                </div>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

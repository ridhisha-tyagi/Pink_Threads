import { useState, useEffect, type FormEvent } from 'react';
import QRCode from 'qrcode';
import {
  X,
  CreditCard,
  Smartphone,
  Wallet,
  Truck,
  ShieldCheck,
  CheckCircle2,
  Lock,
  ArrowLeft,
  ExternalLink,
} from 'lucide-react';
import { FREE_SHIPPING_THRESHOLD, STANDARD_SHIPPING_FEE } from '../data/catalog';
import type { CartItem, OrderConfirmation } from '../types';

interface CheckoutModalProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onExploreMore: () => void;
  onOrderComplete: (order: OrderConfirmation) => void;
}

type PaymentGateway = 'upi' | 'card' | 'paypal' | 'cod';

const MERCHANT_UPI_ID =
  import.meta.env.VITE_MERCHANT_UPI_ID?.trim() || 'pinkthreads@okicici';
const MERCHANT_NAME =
  import.meta.env.VITE_MERCHANT_NAME?.trim() || 'Pink Threads';

export function CheckoutModal({
  isOpen,
  items,
  onClose,
  onExploreMore,
  onOrderComplete,
}: CheckoutModalProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [postalCode, setPostalCode] = useState('');

  const [paymentMethod, setPaymentMethod] = useState<PaymentGateway>('upi');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvc, setCardCvc] = useState('');
  const [upiId, setUpiId] = useState('');
  const [paypalEmail, setPaypalEmail] = useState('');
  const [qrDataUrl, setQrDataUrl] = useState<string>('');

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmedOrder, setConfirmedOrder] = useState<OrderConfirmation | null>(null);

  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const shippingFee =
    subtotal >= FREE_SHIPPING_THRESHOLD || subtotal === 0 ? 0 : STANDARD_SHIPPING_FEE;
  const total = subtotal + shippingFee;
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);

  const upiIntentUrl = `upi://pay?pa=${encodeURIComponent(MERCHANT_UPI_ID)}&pn=${encodeURIComponent(
    MERCHANT_NAME
  )}&am=${total.toFixed(2)}&cu=INR&tn=${encodeURIComponent('Pink Threads Crochet Order')}`;

  useEffect(() => {
    if (!isOpen || total <= 0) return;
    let active = true;
    QRCode.toDataURL(upiIntentUrl, {
      width: 220,
      margin: 1,
      color: {
        dark: '#2E1F24',
        light: '#FFFFFF',
      },
    })
      .then((url) => {
        if (active) setQrDataUrl(url);
      })
      .catch(() => {
        if (active) setQrDataUrl('');
      });
    return () => {
      active = false;
    };
  }, [isOpen, total, upiIntentUrl]);

  if (!isOpen) return null;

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
            productId: i.productId,
            title: i.title,
            quantity: i.quantity,
            colorway: i.colorway,
            size: i.size,
            customNotes: i.customNotes,
            referencePhotoName: i.referencePhotoName,
            referencePhotoDataUrl: i.referencePhotoDataUrl,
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

  const handleExploreMoreClick = () => {
    setConfirmedOrder(null);
    onExploreMore();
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
        {/* Top Bar with Explore More! return action */}
        <div className="px-6 sm:px-8 py-4 border-b border-[#EADCE0] flex items-center justify-between gap-4 bg-white">
          <div className="flex items-center gap-2.5 min-w-0">
            <Lock className="w-4 h-4 text-[#A64D69] shrink-0" />
            <h2 className="font-display text-xl sm:text-2xl font-semibold text-[#2D2327] truncate">
              Pink Threads Secure Checkout
            </h2>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={handleExploreMoreClick}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#F0DFE3] hover:border-[#C4364E] text-xs font-semibold text-[#C4364E] transition-colors whitespace-nowrap"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Explore More!
            </button>
            <button
              type="button"
              onClick={confirmedOrder ? handleCloseAfterConfirm : onClose}
              aria-label="Close checkout"
              className="p-2 rounded-lg text-[#6B585F] hover:text-[#2D2327] hover:bg-[#F3E9EC]"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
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
                  <span className="block text-[#6B585F]">Payment Method</span>
                  <span className="font-medium text-[#2D2327] mt-0.5 block">
                    {confirmedOrder.paymentDetailSummary}
                  </span>
                  <span className="text-[#4A3B41]">Phone: {confirmedOrder.customer.phone}</span>
                </div>
              </div>

              <div className="space-y-3">
                {confirmedOrder.items.map((item, idx) => (
                  <div key={idx} className="flex justify-between gap-3 text-sm">
                    <div className="min-w-0">
                      <span className="font-medium text-[#2D2327]">
                        {item.quantity}× {item.title}
                      </span>
                      <span className="block text-xs text-[#6B585F]">{item.variantLabel}</span>
                      {item.referencePhotoName && (
                        <div className="flex items-center gap-2 mt-1">
                          {item.referencePhotoDataUrl && (
                            <img
                              src={item.referencePhotoDataUrl}
                              alt={`Reference for ${item.title}`}
                              className="w-8 h-8 rounded object-cover border border-[#EADCE0]"
                            />
                          )}
                          <span className="text-xs text-[#A64D69] truncate">
                            Photo: {item.referencePhotoName}
                          </span>
                        </div>
                      )}
                      {item.customNotes && (
                        <span className="block text-xs text-[#506C54] mt-0.5">
                          Note: {item.customNotes}
                        </span>
                      )}
                    </div>
                    <span className="font-medium tabular-nums shrink-0">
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
                  <span>Delivery Charge</span>
                  <span className="tabular-nums">
                    {confirmedOrder.shippingFee === 0
                      ? 'Free (Order above ₹500)'
                      : `₹${confirmedOrder.shippingFee}`}
                  </span>
                </div>
                <div className="flex justify-between font-semibold text-[#2D2327] text-base pt-2 border-t border-[#EADCE0]">
                  <span>Total</span>
                  <span className="tabular-nums">₹{confirmedOrder.total}</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={handleExploreMoreClick}
                className="flex-1 py-3 px-5 rounded-full bg-[#C4364E] hover:bg-[#A6293F] text-white text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                Explore More!
              </button>
              <button
                type="button"
                onClick={handleCloseAfterConfirm}
                className="py-3 px-5 rounded-full border border-[#EADCE0] hover:border-[#C4364E] text-[#2D2327] text-sm font-medium transition-colors"
              >
                Close Receipt
              </button>
            </div>
          </div>
        ) : items.length === 0 ? (
          <div className="p-12 text-center space-y-4">
            <p className="font-display text-2xl text-[#2D2327]">
              Your shopping bag is currently empty
            </p>
            <p className="text-sm text-[#6B585F]">
              Add a handmade bouquet, plushie, keychain, or replica before checking out. Orders above ₹
              {FREE_SHIPPING_THRESHOLD} have no delivery charge.
            </p>
            <button
              type="button"
              onClick={handleExploreMoreClick}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#C4364E] hover:bg-[#A6293F] text-white text-sm font-medium transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Explore More!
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
                      placeholder="+91 98765 43210"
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
                      placeholder="18 Rose Garden Lane, Indiranagar"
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
                      placeholder="Bengaluru"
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
                      placeholder="560038"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#EADCE0] bg-white text-sm focus:outline-none focus:border-[#A64D69]"
                    />
                  </div>
                </div>
              </div>

              {/* 2. Payment Gateway Selection (GPay / UPI Scanner first!) */}
              <div className="space-y-4 pt-5 border-t border-[#EADCE0]">
                <h3 className="font-display text-2xl font-semibold text-[#2D2327]">
                  2. Select Payment Method
                </h3>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {[
                    { id: 'upi' as const, label: 'GPay / UPI QR', icon: Smartphone },
                    { id: 'card' as const, label: 'Card', icon: CreditCard },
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

                {/* Live Scannable Google Pay / UPI QR Scanner */}
                {paymentMethod === 'upi' && (
                  <div className="p-4 rounded-xl bg-white border border-[#EADCE0] flex flex-col sm:flex-row gap-5 items-center sm:items-start">
                    <div className="flex flex-col items-center gap-1.5 shrink-0">
                      <div className="w-32 h-32 rounded-xl bg-white border border-[#EADCE0] p-2 flex items-center justify-center shadow-xs">
                        {qrDataUrl ? (
                          <img
                            src={qrDataUrl}
                            alt={`Google Pay & UPI QR code to pay ₹${total}`}
                            className="w-full h-full object-contain"
                          />
                        ) : (
                          <span className="text-[11px] text-[#6B585F]">Generating QR...</span>
                        )}
                      </div>
                      <span className="text-[11px] font-semibold text-[#2D2327] tabular-nums">
                        Scan to pay ₹{total}
                      </span>
                    </div>

                    <div className="flex-1 w-full space-y-2.5">
                      <div>
                        <p className="text-xs font-semibold text-[#2D2327]">
                          Scan with Google Pay, PhonePe, or Paytm
                        </p>
                        <p className="text-[11px] text-[#6B585F] mt-0.5">
                          UPI ID: <strong className="text-[#2D2327]">{MERCHANT_UPI_ID}</strong> · Amount
                          pre-filled (<strong className="tabular-nums">₹{total}</strong>)
                        </p>
                      </div>

                      <a
                        href={upiIntentUrl}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#F9F2F4] hover:bg-[#FAD6DE]/60 border border-[#E5BCC6] text-xs font-semibold text-[#C4364E] transition-colors"
                      >
                        Open Google Pay / UPI App
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>

                      <div>
                        <label htmlFor="upi-id" className="block text-xs font-medium text-[#2D2327] mb-1">
                          Enter Your UPI ID or GPay Transaction Ref (UTR)
                        </label>
                        <input
                          id="upi-id"
                          type="text"
                          required
                          value={upiId}
                          onChange={(e) => setUpiId(e.target.value)}
                          placeholder="yourname@okaxis or 12-digit UTR after scanning"
                          className="w-full px-3.5 py-2 rounded-lg border border-[#EADCE0] bg-[#FDFBFA] text-sm focus:outline-none focus:border-[#A64D69]"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {paymentMethod === 'card' && (
                  <div className="p-4 rounded-xl bg-white border border-[#EADCE0] space-y-3">
                    <div>
                      <label htmlFor="card-num" className="block text-xs font-medium text-[#2D2327] mb-1">
                        Card Number (Visa · Mastercard · RuPay)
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
                      Orders above ₹{FREE_SHIPPING_THRESHOLD} have no delivery charge. Please keep your phone
                      number reachable for courier arrival confirmation.
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Right: Order Summary Sidebar */}
            <div className="lg:col-span-5">
              <div className="bg-white border border-[#EADCE0] rounded-2xl p-6 space-y-5 sticky top-4">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-2xl font-semibold text-[#2D2327]">
                    Order Summary
                  </h3>
                  <button
                    type="button"
                    onClick={handleExploreMoreClick}
                    className="text-xs font-semibold text-[#C4364E] hover:underline underline-offset-4 whitespace-nowrap"
                  >
                    + Explore More!
                  </button>
                </div>

                <div className="space-y-3 max-h-64 overflow-y-auto pr-1">
                  {items.map((item) => (
                    <div key={item.cartKey} className="flex justify-between gap-3 text-sm">
                      <div className="min-w-0">
                        <p className="font-medium text-[#2D2327] truncate">
                          {item.quantity}× {item.title}
                        </p>
                        <p className="text-xs text-[#6B585F] truncate">{item.variantLabel}</p>
                        {item.referencePhotoName && (
                          <div className="flex items-center gap-1.5 mt-1">
                            {item.referencePhotoDataUrl && (
                              <img
                                src={item.referencePhotoDataUrl}
                                alt={`Reference for ${item.title}`}
                                className="w-6 h-6 rounded object-cover border border-[#EADCE0] shrink-0"
                              />
                            )}
                            <span className="text-[11px] text-[#A64D69] truncate">
                              {item.referencePhotoName}
                            </span>
                          </div>
                        )}
                        {item.customNotes && (
                          <p className="text-[11px] text-[#506C54] mt-0.5 line-clamp-2">
                            Note: {item.customNotes}
                          </p>
                        )}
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
                    <span>Delivery Charge</span>
                    <span className="tabular-nums">
                      {shippingFee === 0
                        ? `Free (Above ₹${FREE_SHIPPING_THRESHOLD})`
                        : `₹${shippingFee}`}
                    </span>
                  </div>
                  <p className="text-[11px] text-[#6B585F]">
                    {remainingForFreeShipping > 0
                      ? `Add ₹${remainingForFreeShipping} more for free delivery — no delivery charge on orders above ₹${FREE_SHIPPING_THRESHOLD}.`
                      : `No delivery charge applied (order above ₹${FREE_SHIPPING_THRESHOLD}).`}
                  </p>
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
                    : paymentMethod === 'upi'
                    ? `Confirm UPI / GPay Order — ₹${total}`
                    : `Pay Securely — ₹${total}`}
                </button>

                <button
                  type="button"
                  onClick={handleExploreMoreClick}
                  className="w-full py-2.5 px-4 rounded-full border border-[#EADCE0] hover:border-[#C4364E] text-[#7D3545] hover:text-[#C4364E] text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  Explore More!
                </button>

                <div className="flex items-center justify-center gap-2 text-xs text-[#6B585F]">
                  <ShieldCheck className="w-4 h-4 text-[#677A6A]" />
                  <span>Server-verified pricing · No hidden charges</span>
                </div>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

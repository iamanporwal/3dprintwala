import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Trash2, ShoppingBag, CheckCircle2, ArrowRight, ShieldCheck } from 'lucide-react';
import { CartItem } from './InstantQuoteSection';

interface CartDrawerProps {
  isOpen: boolean;
  initialStep?: 'cart' | 'checkout';
  theme?: 'light' | 'dark';
  onClose: () => void;
  items: CartItem[];
  onUpdateQty: (id: string, qty: number) => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
}

export function CartDrawer({
  isOpen,
  initialStep = 'cart',
  theme = 'light',
  onClose,
  items,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [step, setStep] = useState<'cart' | 'checkout' | 'success'>(initialStep);
  const [customerName, setCustomerName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [orderId, setOrderId] = useState('');

  useEffect(() => {
    if (isOpen) {
      setStep(initialStep);
    }
  }, [isOpen, initialStep]);

  const isLight = theme === 'light';
  const freeShippingThreshold = isLight ? 999 : 1999;

  const subtotal = items.reduce((sum, item) => sum + item.unitPriceInr * item.quantity, 0);
  const shipping = subtotal >= freeShippingThreshold || subtotal === 0 ? 0 : 99;
  const gst = isLight ? 0 : Math.round(subtotal * 0.18); // D2C prices are GST-inclusive
  const grandTotal = subtotal + shipping + gst;

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const id = `PW-ORD-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderId(id);
    setStep('success');
    onClearCart();
  };

  const resetAndClose = () => {
    setStep('cart');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={resetAndClose}
            className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            className={`fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col border-l shadow-2xl ${
              isLight
                ? 'border-slate-200 bg-[#FAF9F6] text-slate-900'
                : 'border-white/10 bg-[#0B101A] text-white'
            }`}
          >
            {/* Header */}
            <div
              className={`flex items-center justify-between border-b px-6 py-4 ${
                isLight ? 'border-slate-200 bg-white' : 'border-white/10'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-5 w-5 text-[#FF5A1F]" />
                <h3 className="font-display text-lg font-bold">
                  {step === 'cart'
                    ? isLight
                      ? 'Your Shopping Bag'
                      : 'Your Print Order'
                    : step === 'checkout'
                    ? 'Express Checkout'
                    : 'Order Confirmed'}
                </h3>
              </div>
              <button
                type="button"
                onClick={resetAndClose}
                className={`rounded-lg p-1.5 ${
                  isLight
                    ? 'text-slate-500 hover:bg-slate-100 hover:text-slate-900'
                    : 'text-slate-400 hover:bg-white/5 hover:text-white'
                }`}
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {step === 'success' ? (
                <div className="py-12 text-center">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-500 ring-1 ring-emerald-500/40">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <span
                    className={`mt-4 inline-block rounded-full px-3 py-1 font-mono text-xs ${
                      isLight ? 'bg-slate-200 text-slate-800' : 'bg-white/5 text-[#00E5FF]'
                    }`}
                  >
                    ORDER ID: {orderId}
                  </span>
                  <h4 className="mt-3 font-display text-2xl font-bold">
                    Order Placed Successfully!
                  </h4>
                  <p className={`mt-2 text-sm ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>
                    Thank you, <strong>{customerName}</strong>! Confirmation and live tracking sent
                    to <strong>{email}</strong>.
                  </p>
                  <button
                    type="button"
                    onClick={resetAndClose}
                    className="mt-8 w-full rounded-xl bg-[#FF5A1F] py-3 text-sm font-bold text-white hover:bg-[#ff6d38]"
                  >
                    Continue Shopping
                  </button>
                </div>
              ) : items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <div
                    className={`flex h-14 w-14 items-center justify-center rounded-2xl border ${
                      isLight
                        ? 'border-slate-200 bg-white text-slate-400'
                        : 'border-white/10 bg-white/[0.03] text-slate-500'
                    }`}
                  >
                    <ShoppingBag className="h-6 w-6" />
                  </div>
                  <p className="mt-4 font-display text-base font-bold">Your bag is empty</p>
                  <p className={`mt-1 max-w-xs text-xs ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>
                    Add a 3D printed lamp, planter, or personalized gift to get started.
                  </p>
                </div>
              ) : step === 'cart' ? (
                <div className="space-y-4">
                  {items.map((item) => (
                    <div
                      key={item.id}
                      className={`rounded-2xl border p-4 ${
                        isLight
                          ? 'border-slate-200 bg-white shadow-sm'
                          : 'border-white/10 bg-[#070A11]'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-start gap-3">
                          <span
                            className={`mt-1 h-4 w-4 shrink-0 rounded-full border ${
                              isLight ? 'border-slate-300' : 'border-white/30'
                            }`}
                            style={{ backgroundColor: item.colorHex }}
                          />
                          <div>
                            <span className="font-mono text-[10px] font-semibold uppercase text-[#FF5A1F]">
                              {item.type}
                            </span>
                            <h4 className="text-sm font-bold">{item.name}</h4>
                            <p className={`mt-0.5 text-xs ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>
                              Color: {item.colorName}
                            </p>
                            <p className={`mt-0.5 text-[11px] ${isLight ? 'text-slate-500' : 'text-slate-500'}`}>
                              {item.specs}
                            </p>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.id)}
                          className="text-slate-400 hover:text-rose-500"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      <div
                        className={`mt-4 flex items-center justify-between border-t pt-3 ${
                          isLight ? 'border-slate-100' : 'border-white/10'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.id, Math.max(1, item.quantity - 1))}
                            className={`h-7 w-7 rounded-lg border text-xs font-bold ${
                              isLight
                                ? 'border-slate-200 bg-slate-50 text-slate-800'
                                : 'border-white/15 bg-white/5 text-white'
                            }`}
                          >
                            -
                          </button>
                          <span className="w-6 text-center font-mono text-xs font-bold">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.id, item.quantity + 1)}
                            className={`h-7 w-7 rounded-lg border text-xs font-bold ${
                              isLight
                                ? 'border-slate-200 bg-slate-50 text-slate-800'
                                : 'border-white/15 bg-white/5 text-white'
                            }`}
                          >
                            +
                          </button>
                        </div>

                        <div className="font-display text-base font-bold">
                          ₹{(item.unitPriceInr * item.quantity).toLocaleString('en-IN')}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <form id="checkout-form" onSubmit={handlePlaceOrder} className="space-y-4">
                  <div>
                    <label className={`mb-1 block text-xs font-semibold ${isLight ? 'text-slate-700' : 'text-slate-300'}`}>
                      Full Name *
                    </label>
                    <input
                      required
                      type="text"
                      placeholder="Rohan Kulkarni"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className={`w-full rounded-xl border px-3.5 py-2.5 text-sm focus:border-[#FF5A1F] focus:outline-none ${
                        isLight
                          ? 'border-slate-200 bg-white text-slate-900'
                          : 'border-white/10 bg-[#070A11] text-white'
                      }`}
                    />
                  </div>
                  <div>
                    <label className={`mb-1 block text-xs font-semibold ${isLight ? 'text-slate-700' : 'text-slate-300'}`}>
                      Email for Tracking *
                    </label>
                    <input
                      required
                      type="email"
                      placeholder="rohan@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className={`w-full rounded-xl border px-3.5 py-2.5 text-sm focus:border-[#FF5A1F] focus:outline-none ${
                        isLight
                          ? 'border-slate-200 bg-white text-slate-900'
                          : 'border-white/10 bg-[#070A11] text-white'
                      }`}
                    />
                  </div>
                  <div>
                    <label className={`mb-1 block text-xs font-semibold ${isLight ? 'text-slate-700' : 'text-slate-300'}`}>
                      Mobile Number *
                    </label>
                    <input
                      required
                      type="tel"
                      placeholder="+91 98XXX XXXXX"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className={`w-full rounded-xl border px-3.5 py-2.5 text-sm focus:border-[#FF5A1F] focus:outline-none ${
                        isLight
                          ? 'border-slate-200 bg-white text-slate-900'
                          : 'border-white/10 bg-[#070A11] text-white'
                      }`}
                    />
                  </div>
                  <div>
                    <label className={`mb-1 block text-xs font-semibold ${isLight ? 'text-slate-700' : 'text-slate-300'}`}>
                      Delivery Address &amp; Pincode *
                    </label>
                    <textarea
                      required
                      rows={3}
                      placeholder="Flat / Street, City, State - Pincode"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      className={`w-full rounded-xl border px-3.5 py-2.5 text-sm focus:border-[#FF5A1F] focus:outline-none ${
                        isLight
                          ? 'border-slate-200 bg-white text-slate-900'
                          : 'border-white/10 bg-[#070A11] text-white'
                      }`}
                    />
                  </div>
                  <div className="flex items-center gap-2 rounded-xl border border-emerald-500/25 bg-emerald-500/10 p-3 text-xs text-emerald-700">
                    <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-600" />
                    <span>Freshly made-to-order with safe damage-free delivery guarantee.</span>
                  </div>
                </form>
              )}
            </div>

            {/* Footer Totals */}
            {items.length > 0 && step !== 'success' && (
              <div
                className={`border-t px-6 py-5 ${
                  isLight ? 'border-slate-200 bg-white' : 'border-white/10 bg-[#070A11]'
                }`}
              >
                <div className="space-y-1.5 text-xs">
                  <div className={`flex justify-between ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>
                    <span>Subtotal {isLight && '(incl. taxes)'}</span>
                    <span className="font-mono font-semibold">₹{subtotal.toLocaleString('en-IN')}</span>
                  </div>
                  <div className={`flex justify-between ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>
                    <span>Express Delivery {shipping === 0 && `(Free ₹${freeShippingThreshold}+)`}</span>
                    <span className="font-mono font-semibold text-emerald-600">
                      {shipping === 0 ? 'FREE' : `₹${shipping}`}
                    </span>
                  </div>
                  {!isLight && (
                    <div className="flex justify-between text-slate-400">
                      <span>GST (18%)</span>
                      <span className="font-mono">₹{gst.toLocaleString('en-IN')}</span>
                    </div>
                  )}
                  <div
                    className={`flex justify-between border-t pt-2.5 text-sm font-bold ${
                      isLight ? 'border-slate-200' : 'border-white/10'
                    }`}
                  >
                    <span>Total Payable</span>
                    <span className="font-display text-lg">₹{grandTotal.toLocaleString('en-IN')}</span>
                  </div>
                </div>

                {step === 'cart' ? (
                  <button
                    type="button"
                    onClick={() => setStep('checkout')}
                    className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#FF5A1F] to-[#FF3D00] py-3.5 text-sm font-bold text-white transition hover:brightness-110"
                  >
                    <span>Proceed to Checkout</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                ) : (
                  <div className="mt-4 grid grid-cols-3 gap-2">
                    <button
                      type="button"
                      onClick={() => setStep('cart')}
                      className={`rounded-xl border py-3 text-xs font-bold ${
                        isLight
                          ? 'border-slate-200 text-slate-700 hover:bg-slate-50'
                          : 'border-white/15 text-slate-300 hover:bg-white/5'
                      }`}
                    >
                      ← Back
                    </button>
                    <button
                      type="submit"
                      form="checkout-form"
                      className="col-span-2 rounded-xl bg-gradient-to-r from-[#FF5A1F] to-[#FF3D00] py-3 text-sm font-bold text-white hover:brightness-110"
                    >
                      Place Order · ₹{grandTotal.toLocaleString('en-IN')}
                    </button>
                  </div>
                )}
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

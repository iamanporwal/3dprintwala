import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Star, Truck, Check, ShoppingBag, Zap, Sparkles } from 'lucide-react';
import { D2C_COLORS, D2CProduct } from '../data/catalog';
import { D2CProduct3DPreview } from './D2CProduct3DPreview';

interface ProductQuickViewModalProps {
  product: D2CProduct | null;
  initialColor?: { name: string; hex: string };
  onClose: () => void;
  onAddToCart: (
    product: D2CProduct,
    color: { name: string; hex: string },
    sizeIdx: number,
    customText: string,
    openCheckout: boolean
  ) => void;
}

export function ProductQuickViewModal({
  product,
  initialColor,
  onClose,
  onAddToCart,
}: ProductQuickViewModalProps) {
  const [selectedColor, setSelectedColor] = useState(initialColor || D2C_COLORS[0]);
  const [sizeIdx, setSizeIdx] = useState(0);
  const [customText, setCustomText] = useState('');

  useEffect(() => {
    if (product) {
      setSelectedColor(initialColor || D2C_COLORS[0]);
      setSizeIdx(0);
      setCustomText('');
    }
  }, [product, initialColor]);

  if (!product) return null;

  const chosenSize = product.sizes[sizeIdx] || product.sizes[0];
  const finalPrice = product.priceInr + chosenSize.extraInr;
  const finalMrp = product.mrpInr + chosenSize.extraInr;
  const savingsPct = Math.round(((finalMrp - finalPrice) / finalMrp) * 100);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 12 }}
          transition={{ duration: 0.25 }}
          onClick={(e) => e.stopPropagation()}
          className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl bg-white shadow-2xl"
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Close quick view"
            className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition hover:bg-slate-200 hover:text-slate-900"
          >
            <X className="h-5 w-5" />
          </button>

          <div className="grid md:grid-cols-12">
            {/* Left: Interactive 3D Consumer Spin Studio */}
            <div
              className="flex flex-col justify-between p-6 md:col-span-6"
              style={{
                background: `linear-gradient(135deg, ${product.gradientFrom}, ${product.gradientTo})`,
              }}
            >
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-white/85 px-3 py-1 text-xs font-bold text-slate-800 shadow-sm">
                  {product.category}
                </span>
                <span className="rounded-full bg-white/85 px-3 py-1 text-[11px] font-semibold text-slate-600 shadow-sm">
                  Drag to spin 360°
                </span>
              </div>

              <D2CProduct3DPreview
                shape={product.shape}
                colorHex={selectedColor.hex}
                heightClass="h-[280px] sm:h-[340px]"
              />

              <div className="rounded-xl bg-white/80 px-4 py-2.5 text-center text-xs font-medium text-slate-700 backdrop-blur">
                Size: <strong>{chosenSize.dimensions}</strong> · Color:{' '}
                <strong>{selectedColor.name}</strong>
              </div>
            </div>

            {/* Right: Consumer Purchase Controls */}
            <div className="p-6 sm:p-8 md:col-span-6">
              <div className="flex items-center gap-2 text-xs font-semibold text-amber-600">
                <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                <span>{product.rating}</span>
                <span className="text-slate-400">({product.reviewsCount} verified reviews)</span>
              </div>

              <h2 className="mt-2 font-display text-2xl font-bold text-slate-900">
                {product.name}
              </h2>

              <div className="mt-3 flex items-baseline gap-2.5">
                <span className="font-display text-3xl font-bold text-slate-900">
                  ₹{finalPrice}
                </span>
                <span className="text-sm text-slate-400 line-through">₹{finalMrp}</span>
                <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-bold text-emerald-700">
                  Save {savingsPct}%
                </span>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-slate-600">{product.fullDesc}</p>

              {/* Color Swatches */}
              <div className="mt-5">
                <div className="flex justify-between text-xs">
                  <span className="font-bold text-slate-700">Choose Color</span>
                  <span className="font-medium text-slate-500">{selectedColor.name}</span>
                </div>
                <div className="mt-2 flex flex-wrap gap-2.5">
                  {D2C_COLORS.map((c) => {
                    const active = c.name === selectedColor.name;
                    return (
                      <button
                        key={c.name}
                        type="button"
                        onClick={() => setSelectedColor(c)}
                        title={c.name}
                        className={`flex h-8 w-8 items-center justify-center rounded-full border-2 transition ${
                          active
                            ? 'scale-110 border-slate-900 ring-2 ring-[#FF5A1F]/40'
                            : 'border-slate-200 hover:scale-105'
                        }`}
                        style={{ backgroundColor: c.hex }}
                      >
                        {active && (
                          <Check className="h-4 w-4 text-white drop-shadow" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Size Picker */}
              {product.sizes.length > 1 && (
                <div className="mt-5">
                  <span className="text-xs font-bold text-slate-700">Select Size</span>
                  <div className="mt-2 grid grid-cols-2 gap-2.5">
                    {product.sizes.map((s, idx) => (
                      <button
                        key={s.label}
                        type="button"
                        onClick={() => setSizeIdx(idx)}
                        className={`rounded-xl border px-3 py-2 text-left text-xs transition ${
                          sizeIdx === idx
                            ? 'border-[#FF5A1F] bg-[#FFF4EF] font-bold text-slate-900'
                            : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                        }`}
                      >
                        <div>{s.label}</div>
                        <div className="text-[11px] font-normal text-slate-500">
                          {s.extraInr > 0 ? `+₹${s.extraInr}` : 'Standard price'}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Optional Personalization */}
              {product.customizableText && (
                <div className="mt-5">
                  <label className="flex items-center gap-1.5 text-xs font-bold text-slate-700">
                    <Sparkles className="h-3.5 w-3.5 text-[#6366F1]" />
                    Custom Name / Text (Free!)
                  </label>
                  <input
                    type="text"
                    maxLength={18}
                    placeholder="e.g., Aarav, PlayerOne, or Studio"
                    value={customText}
                    onChange={(e) => setCustomText(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-[#6366F1] focus:bg-white focus:outline-none"
                  />
                </div>
              )}

              {/* Highlights */}
              <ul className="mt-5 space-y-1.5 border-t border-slate-100 pt-4 text-xs text-slate-600">
                {product.highlights.map((h) => (
                  <li key={h} className="flex items-center gap-2">
                    <Check className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-4 flex items-center gap-2 text-xs font-semibold text-emerald-700">
                <Truck className="h-4 w-4" />
                <span>{product.shipsIn} · Free delivery on orders ₹999+</span>
              </div>

              {/* Dual Consumer Purchase Buttons */}
              <div className="mt-6 grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => {
                    onAddToCart(product, selectedColor, sizeIdx, customText, false);
                    onClose();
                  }}
                  className="flex items-center justify-center gap-2 rounded-xl border border-slate-900 bg-white py-3.5 text-xs font-bold text-slate-900 transition hover:bg-slate-50"
                >
                  <ShoppingBag className="h-4 w-4" />
                  Add to Bag
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onAddToCart(product, selectedColor, sizeIdx, customText, true);
                    onClose();
                  }}
                  className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#FF5A1F] to-[#FF3D00] py-3.5 text-xs font-bold text-white shadow-lg shadow-[#FF5A1F]/25 transition hover:brightness-110"
                >
                  <Zap className="h-4 w-4" />
                  Buy Now · ₹{finalPrice}
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

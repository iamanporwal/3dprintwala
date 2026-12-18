import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ShoppingBag,
  Sparkles,
  Star,
  Truck,
  ShieldCheck,
  Gift,
  ArrowRight,
  RotateCw,
} from 'lucide-react';
import { D2C_COLORS, D2C_PRODUCTS, D2CProduct } from '../data/catalog';
import { D2CProduct3DPreview } from './D2CProduct3DPreview';

interface D2CHeroProps {
  onQuickBuy: (product: D2CProduct, color: { name: string; hex: string }) => void;
  onSwitchToB2B: () => void;
}

export function D2CHero({ onQuickBuy, onSwitchToB2B }: D2CHeroProps) {
  const featured = D2C_PRODUCTS[0]; // Aurora Spiral Ambient Lamp
  const [heroColor, setHeroColor] = useState(D2C_COLORS[0]);

  return (
    <section id="top" className="relative overflow-hidden bg-d2c-mesh pt-28 pb-16 sm:pt-32 sm:pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* Left: High-Converting D2C Copy */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[#FF5A1F]/25 bg-white/80 px-3.5 py-1.5 text-xs font-semibold text-[#D93800] shadow-sm backdrop-blur">
              <Sparkles className="h-3.5 w-3.5 text-[#FF5A1F]" />
              <span>Made-to-Order 3D Decor &amp; Custom Gifts</span>
            </div>

            <h1 className="mt-5 font-display text-4xl font-bold leading-[1.08] tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
              Unique 3D Prints,{' '}
              <span className="bg-gradient-to-r from-[#FF5A1F] via-[#F97316] to-[#6366F1] bg-clip-text text-transparent">
                Crafted for Your Space.
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Discover tactile ambient lamps, architectural planters, sleek desk setups, and
              personalized 3D gifts — freshly printed in your favorite color and delivered to your
              doorstep in 48 hours.
            </p>

            {/* Consumer CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#shop"
                className="group inline-flex items-center gap-2.5 rounded-2xl bg-gradient-to-r from-[#FF5A1F] to-[#FF3D00] px-7 py-4 text-sm font-bold text-white shadow-xl shadow-[#FF5A1F]/25 transition hover:brightness-110"
              >
                <ShoppingBag className="h-4 w-4" />
                <span>Shop Bestsellers</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>

              <a
                href="#gifts"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector('#shop')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-6 py-4 text-sm font-bold text-slate-800 shadow-sm transition hover:border-[#6366F1]/40 hover:text-[#6366F1]"
              >
                <Gift className="h-4 w-4 text-[#6366F1]" />
                <span>Personalize a Gift</span>
              </a>
            </div>

            {/* Consumer Trust Badges */}
            <div className="mt-9 grid grid-cols-3 gap-4 border-t border-slate-200/80 pt-6">
              <div className="flex items-start gap-2.5">
                <Truck className="mt-0.5 h-4 w-4 shrink-0 text-[#FF5A1F]" />
                <div>
                  <div className="text-xs font-bold text-slate-900">Free Shipping</div>
                  <div className="text-[11px] text-slate-500">Orders above ₹999</div>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Star className="mt-0.5 h-4 w-4 shrink-0 fill-amber-400 text-amber-400" />
                <div>
                  <div className="text-xs font-bold text-slate-900">4.9 / 5 Rated</div>
                  <div className="text-[11px] text-slate-500">2,400+ happy homes</div>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                <div>
                  <div className="text-xs font-bold text-slate-900">Eco Plant PLA</div>
                  <div className="text-[11px] text-slate-500">Safe &amp; durable finish</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Interactive Spotlight 3D Product Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div className="relative overflow-hidden rounded-[2rem] border border-white bg-gradient-to-br from-[#FFF6F1] via-white to-[#F3F4FF] p-5 shadow-2xl shadow-slate-200/80 sm:p-6">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FF5A1F]/10 px-3 py-1 text-xs font-bold text-[#D93800]">
                  🔥 #1 Bestseller This Week
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1 text-[11px] font-semibold text-slate-600 shadow-sm">
                  <RotateCw className="h-3 w-3 text-[#6366F1]" />
                  Spin 360°
                </span>
              </div>

              <D2CProduct3DPreview shape={featured.shape} colorHex={heroColor.hex} />

              {/* Instant Hero Color Switcher + Direct Buy */}
              <div className="rounded-2xl border border-slate-100 bg-white/95 p-4 shadow-sm backdrop-blur">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="font-display text-lg font-bold text-slate-900">
                      {featured.name}
                    </h2>
                    <div className="mt-0.5 flex items-center gap-2 text-xs text-slate-500">
                      <span>Color:</span>
                      <strong className="text-slate-800">{heroColor.name}</strong>
                      <span>·</span>
                      <span className="font-semibold text-emerald-600">{featured.shipsIn}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-baseline gap-2">
                      <span className="font-display text-2xl font-bold text-slate-900">
                        ₹{featured.priceInr}
                      </span>
                      <span className="text-xs text-slate-400 line-through">
                        ₹{featured.mrpInr}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3.5">
                  <div className="flex items-center gap-2">
                    {D2C_COLORS.map((c) => {
                      const active = c.name === heroColor.name;
                      return (
                        <button
                          key={c.name}
                          type="button"
                          title={c.name}
                          onClick={() => setHeroColor(c)}
                          className={`h-7 w-7 rounded-full border-2 transition-transform ${
                            active
                              ? 'scale-110 border-slate-900 ring-2 ring-[#FF5A1F]/40'
                              : 'border-slate-200 hover:scale-105'
                          }`}
                          style={{ backgroundColor: c.hex }}
                        />
                      );
                    })}
                  </div>

                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.96 }}
                    onClick={() => onQuickBuy(featured, heroColor)}
                    className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-2.5 text-xs font-bold text-white transition hover:bg-[#FF5A1F]"
                  >
                    <ShoppingBag className="h-3.5 w-3.5" />
                    Buy Now · ₹{featured.priceInr}
                  </motion.button>
                </div>
              </div>
            </div>

            {/* Subtle B2B Nudge */}
            <div className="mt-3 text-center">
              <button
                type="button"
                onClick={onSwitchToB2B}
                className="text-xs font-medium text-slate-500 transition hover:text-[#6366F1]"
              >
                Need custom STL printing or 50+ bulk corporate units?{' '}
                <span className="font-semibold underline decoration-[#6366F1]/40 underline-offset-4">
                  Open B2B &amp; Bulk Studio →
                </span>
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

import { motion, useScroll, useSpring } from 'framer-motion';
import { ShoppingBag, Store, Factory, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { BrandLogo } from './BrandLogo';

export type SiteSegment = 'd2c' | 'b2b';

interface NavbarProps {
  segment: SiteSegment;
  onSegmentChange: (segment: SiteSegment) => void;
  cartCount: number;
  onOpenCart: () => void;
}

export function Navbar({
  segment,
  onSegmentChange,
  cartCount,
  onOpenCart,
}: NavbarProps) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });
  const [mobileOpen, setMobileOpen] = useState(false);

  const isD2C = segment === 'd2c';

  const d2cLinks = [
    { label: 'Shop All', href: '#shop' },
    { label: 'Why 3D Printwala', href: '#promise' },
    { label: 'Reviews', href: '#reviews' },
  ];

  const b2bLinks = [
    { label: 'Instant STL Quote', href: '#quote' },
    { label: 'Industrial Parts', href: '#catalog' },
    { label: 'Bulk RFQ (50+)', href: '#bulk' },
    { label: 'Processes & Materials', href: '#processes' },
  ];

  const navLinks = isD2C ? d2cLinks : b2bLinks;

  const switchSegment = (target: SiteSegment) => {
    onSegmentChange(target);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b backdrop-blur-xl transition-colors duration-300 ${
        isD2C
          ? 'border-slate-200/80 bg-[#FAF9F6]/85 text-slate-900'
          : 'border-white/[0.08] bg-[#07090E]/85 text-white'
      }`}
    >
      {/* Top Announcement Strip */}
      <div
        className={`flex items-center justify-center px-3 py-1.5 text-center text-[11px] font-medium ${
          isD2C
            ? 'bg-gradient-to-r from-[#FF5A1F] via-[#F97316] to-[#6366F1] text-white'
            : 'bg-[#0D1320] text-slate-300 border-b border-white/5'
        }`}
      >
        {isD2C ? (
          <span>
            ✨ Free Pan-India Delivery above ₹999 · Made fresh in 48 hrs ·{' '}
            <button
              type="button"
              onClick={() => switchSegment('b2b')}
              className="font-bold underline underline-offset-2 hover:text-white/90"
            >
              Looking for Bulk / Custom STL? Switch to B2B →
            </button>
          </span>
        ) : (
          <span>
            🏭 B2B &amp; Custom Additive Studio (1 to 5,000+ units) ·{' '}
            <button
              type="button"
              onClick={() => switchSegment('d2c')}
              className="font-semibold text-[#00E5FF] underline underline-offset-2 hover:text-white"
            >
              Back to Consumer Storefront →
            </button>
          </span>
        )}
      </div>

      {/* Scroll Progress Accent */}
      <motion.div
        className="h-[2px] w-full origin-left bg-gradient-to-r from-[#FF5A1F] via-[#F97316] to-[#6366F1]"
        style={{ scaleX }}
      />

      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <BrandLogo size="md" showTagline theme={isD2C ? 'light' : 'dark'} />

        <nav className="hidden items-center gap-7 lg:flex">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`whitespace-nowrap text-sm font-semibold transition-colors ${
                isD2C
                  ? 'text-slate-600 hover:text-[#FF5A1F]'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2.5 sm:gap-3">
          {/* Segment Switcher: Consumer Store (D2C) vs Bulk & B2B Studio */}
          <div
            className={`hidden shrink-0 items-center rounded-full border p-1 md:flex ${
              isD2C
                ? 'border-slate-200 bg-white shadow-sm'
                : 'border-white/10 bg-[#0E131D]'
            }`}
          >
            <button
              type="button"
              onClick={() => switchSegment('d2c')}
              className={`relative flex items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors ${
                isD2C ? 'text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              {isD2C && (
                <motion.span
                  layoutId="segmentPill"
                  transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                  className="absolute inset-0 rounded-full bg-gradient-to-r from-[#FF5A1F] to-[#FF3D00]"
                />
              )}
              <Store className="relative z-10 h-3.5 w-3.5 shrink-0" />
              <span className="relative z-10">Shop Store</span>
            </button>

            <button
              type="button"
              onClick={() => switchSegment('b2b')}
              className={`relative flex items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors ${
                !isD2C ? 'text-slate-950' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {!isD2C && (
                <motion.span
                  layoutId="segmentPill"
                  transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                  className="absolute inset-0 rounded-full bg-[#00E5FF]"
                />
              )}
              <Factory className="relative z-10 h-3.5 w-3.5 shrink-0" />
              <span className="relative z-10">B2B &amp; Bulk</span>
            </button>
          </div>

          {/* Bag / Cart Button */}
          <motion.button
            type="button"
            whileTap={{ scale: 0.94 }}
            onClick={onOpenCart}
            className={`relative flex h-10 items-center gap-2 rounded-full border px-3.5 text-sm font-bold transition ${
              isD2C
                ? 'border-slate-200 bg-white text-slate-900 shadow-sm hover:border-[#FF5A1F]'
                : 'border-white/15 bg-white/[0.04] text-white hover:border-[#FF5A1F]/60'
            }`}
          >
            <ShoppingBag className="h-4 w-4 text-[#FF5A1F]" />
            <span className="hidden sm:inline">{isD2C ? 'Bag' : 'Cart'}</span>
            {cartCount > 0 && (
              <motion.span
                key={cartCount}
                initial={{ scale: 0.5 }}
                animate={{ scale: 1 }}
                className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[#FF5A1F] px-1.5 font-mono text-[11px] font-bold text-white"
              >
                {cartCount}
              </motion.span>
            )}
          </motion.button>

          <button
            type="button"
            aria-label="Toggle Menu"
            onClick={() => setMobileOpen((prev) => !prev)}
            className={`flex h-10 w-10 items-center justify-center rounded-xl border lg:hidden ${
              isD2C
                ? 'border-slate-200 bg-white text-slate-800'
                : 'border-white/10 bg-white/[0.04] text-slate-200'
            }`}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className={`border-t px-4 py-4 lg:hidden ${
            isD2C
              ? 'border-slate-200 bg-white text-slate-800'
              : 'border-white/10 bg-[#0B0F17] text-slate-200'
          }`}
        >
          <div className="flex flex-col gap-2.5">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-semibold hover:bg-black/5"
              >
                {item.label}
              </a>
            ))}
            <div className="mt-2 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => switchSegment('d2c')}
                className={`rounded-xl py-2.5 text-xs font-bold ${
                  isD2C ? 'bg-[#FF5A1F] text-white' : 'bg-white/10 text-slate-300'
                }`}
              >
                Shop Store (D2C)
              </button>
              <button
                type="button"
                onClick={() => switchSegment('b2b')}
                className={`rounded-xl py-2.5 text-xs font-bold ${
                  !isD2C ? 'bg-[#00E5FF] text-slate-950' : 'bg-slate-100 text-slate-800'
                }`}
              >
                B2B &amp; Bulk
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </header>
  );
}

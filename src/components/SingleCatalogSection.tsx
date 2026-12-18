import { useState } from 'react';
import { motion } from 'framer-motion';
import { ShoppingBag, Star, Eye, Factory, Clock, Check } from 'lucide-react';
import { READY_PRODUCTS, ReadyProduct } from '../data/catalog';
import { CartItem } from './InstantQuoteSection';

interface SingleCatalogSectionProps {
  onAddToCart: (item: CartItem) => void;
  onInspectInViewer: (presetGeometry: string) => void;
  onBulkInquireProduct: (productSummary: string) => void;
}

const CATEGORIES = ['All', 'Mechanical', 'Desk & Decor', 'Enclosures', 'Custom Gifts'] as const;

const QUICK_COLORS = [
  { name: 'Obsidian Black', hex: '#1e2430' },
  { name: 'Printwala Orange', hex: '#FF5A1F' },
  { name: 'Arctic White', hex: '#E8EDF5' },
  { name: 'Cyan Tech', hex: '#06B6D4' },
];

export function SingleCatalogSection({
  onAddToCart,
  onInspectInViewer,
  onBulkInquireProduct,
}: SingleCatalogSectionProps) {
  const [activeCategory, setActiveCategory] = useState<(typeof CATEGORIES)[number]>('All');
  const [selectedColors, setSelectedColors] = useState<Record<string, { name: string; hex: string }>>({});
  const [addedId, setAddedId] = useState<string | null>(null);

  const filtered =
    activeCategory === 'All'
      ? READY_PRODUCTS
      : READY_PRODUCTS.filter((p) => p.category === activeCategory);

  const getProductColor = (productId: string) =>
    selectedColors[productId] || QUICK_COLORS[1];

  const handleOrderSingle = (product: ReadyProduct) => {
    const chosenColor = getProductColor(product.id);
    onAddToCart({
      id: `${product.id}-${chosenColor.name}`,
      name: product.name,
      type: 'Ready Product',
      tech: product.tech,
      material: product.defaultMaterial,
      colorName: chosenColor.name,
      colorHex: chosenColor.hex,
      specs: `${product.dimensions} · Ready in ${product.leadDays}d`,
      unitPriceInr: product.basePriceInr,
      quantity: 1,
    });
    setAddedId(product.id);
    setTimeout(() => setAddedId(null), 1800);
  };

  return (
    <section id="catalog" className="relative border-t border-white/[0.06] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#00E5FF]">
              Ready-to-Order Catalog
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Order Single Engineered Products
            </h2>
            <p className="mt-2 max-w-xl text-sm text-slate-400">
              Don&apos;t have a CAD file yet? Pick any studio-tested product below, choose your
              filament finish, and order 1 unit today — or request bulk manufacturing for your brand.
            </p>
          </div>

          {/* Animated Category Filter Pills */}
          <div className="flex flex-wrap gap-1.5 rounded-2xl border border-white/10 bg-[#0B101A] p-1.5">
            {CATEGORIES.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`relative rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors ${
                    active ? 'text-white' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="catalogCatPill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-xl bg-[#FF5A1F]"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((product, idx) => {
            const chosenColor = getProductColor(product.id);
            const justAdded = addedId === product.id;

            return (
              <motion.article
                key={product.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
                whileHover={{ y: -4 }}
                className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-[#0B101A] p-5 transition-colors hover:border-white/20"
              >
                <div>
                  <div className="relative flex h-44 items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-[#070A11]">
                    <div className="pointer-events-none absolute inset-0 bg-print-grid opacity-60" />
                    <div
                      className="pointer-events-none absolute h-28 w-28 rounded-full blur-2xl transition-transform duration-500 group-hover:scale-125"
                      style={{ backgroundColor: `${product.accentColor}30` }}
                    />

                    <motion.div
                      animate={{ rotateY: [0, 12, 0, -12, 0] }}
                      transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                      className="relative z-10 flex flex-col items-center"
                    >
                      <div
                        className="flex h-20 w-20 items-center justify-center rounded-2xl border border-white/20 shadow-2xl transition-transform duration-300 group-hover:scale-110"
                        style={{
                          background: `linear-gradient(135deg, ${chosenColor.hex}, #0B101A)`,
                        }}
                      >
                        <span className="font-mono text-xs font-bold tracking-widest text-white/90">
                          {product.tech}
                        </span>
                      </div>
                    </motion.div>

                    <div className="absolute left-3 top-3 flex items-center gap-1.5">
                      {product.badge && (
                        <span className="rounded-full bg-[#FF5A1F]/90 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-white">
                          {product.badge}
                        </span>
                      )}
                      <span className="rounded-full border border-white/10 bg-black/50 px-2 py-0.5 font-mono text-[10px] text-slate-300">
                        {product.dimensions}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        onInspectInViewer(product.presetGeometry);
                        document.querySelector('#quote')?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-lg border border-white/15 bg-black/70 px-2.5 py-1 text-[11px] font-medium text-slate-200 backdrop-blur transition hover:border-[#00E5FF] hover:text-[#00E5FF]"
                    >
                      <Eye className="h-3 w-3" />
                      3D View
                    </button>
                  </div>

                  <div className="mt-4 flex items-start justify-between gap-3">
                    <div>
                      <span className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                        {product.category} · {product.defaultMaterial}
                      </span>
                      <h3 className="mt-1 font-display text-lg font-bold text-white">
                        {product.name}
                      </h3>
                    </div>
                    <div className="text-right">
                      <div className="font-display text-xl font-bold text-white">
                        ₹{product.basePriceInr}
                      </div>
                      <div className="flex items-center justify-end gap-1 text-[11px] text-amber-400">
                        <Star className="h-3 w-3 fill-amber-400" />
                        <span>{product.rating}</span>
                      </div>
                    </div>
                  </div>

                  <p className="mt-2 text-xs leading-relaxed text-slate-400">
                    {product.description}
                  </p>
                </div>

                <div className="mt-5 border-t border-white/10 pt-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      {QUICK_COLORS.map((c) => {
                        const isSelected = chosenColor.name === c.name;
                        return (
                          <button
                            key={c.name}
                            type="button"
                            title={c.name}
                            onClick={() =>
                              setSelectedColors((prev) => ({ ...prev, [product.id]: c }))
                            }
                            className={`h-5 w-5 rounded-full border transition ${
                              isSelected ? 'scale-110 border-white ring-2 ring-[#FF5A1F]/50' : 'border-white/25'
                            }`}
                            style={{ backgroundColor: c.hex }}
                          />
                        );
                      })}
                      <span className="ml-1.5 text-[11px] text-slate-400">{chosenColor.name}</span>
                    </div>

                    <span className="inline-flex items-center gap-1 font-mono text-[11px] text-emerald-400">
                      <Clock className="h-3 w-3" />
                      {product.leadDays}d ship
                    </span>
                  </div>

                  <div className="mt-4 grid grid-cols-5 gap-2">
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.97 }}
                      onClick={() => handleOrderSingle(product)}
                      className="col-span-3 flex items-center justify-center gap-1.5 rounded-xl bg-[#FF5A1F] py-2.5 text-xs font-semibold text-white transition hover:bg-[#ff6d38]"
                    >
                      {justAdded ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          Added!
                        </>
                      ) : (
                        <>
                          <ShoppingBag className="h-3.5 w-3.5" />
                          Order 1 Unit
                        </>
                      )}
                    </motion.button>

                    <button
                      type="button"
                      onClick={() => {
                        onBulkInquireProduct(
                          `${product.name} (${product.tech}, ${product.defaultMaterial})`
                        );
                        document.querySelector('#bulk')?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="col-span-2 flex items-center justify-center gap-1 rounded-xl border border-[#00E5FF]/30 bg-[#00E5FF]/10 py-2.5 text-xs font-semibold text-[#67E8F9] transition hover:bg-[#00E5FF]/20"
                    >
                      <Factory className="h-3.5 w-3.5" />
                      Bulk 50+
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

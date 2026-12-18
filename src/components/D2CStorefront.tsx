import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Search,
  Star,
  ShoppingBag,
  Zap,
  Eye,
  Sparkles,
  Leaf,
  Truck,
  RefreshCw,
  Factory,
  Check,
  ArrowRight,
} from 'lucide-react';
import {
  D2C_COLORS,
  D2C_PRODUCTS,
  D2C_REVIEWS,
  D2CCategory,
  D2CModelShape,
  D2CProduct,
} from '../data/catalog';

interface D2CStorefrontProps {
  onAddToCart: (
    product: D2CProduct,
    color: { name: string; hex: string },
    sizeIdx: number,
    customText: string,
    openCheckout: boolean
  ) => void;
  onOpenQuickView: (product: D2CProduct, color: { name: string; hex: string }) => void;
  onSwitchToB2B: () => void;
}

const CATEGORIES: D2CCategory[] = [
  'All',
  'Ambient Lamps',
  'Desk & Tech',
  'Planters & Home',
  'Personalized Gifts',
  'Collectibles',
];

/** Clean, colorful consumer SVG artwork reactive to the user's selected product color */
function ProductIllustration({ shape, colorHex }: { shape: D2CModelShape; colorHex: string }) {
  return (
    <svg viewBox="0 0 140 140" className="h-28 w-28 drop-shadow-md transition-transform duration-300 group-hover:scale-110">
      <defs>
        <linearGradient id={`grad-${shape}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={colorHex} stopOpacity="1" />
          <stop offset="100%" stopColor={colorHex} stopOpacity="0.65" />
        </linearGradient>
      </defs>

      {shape === 'spiral-lamp' && (
        <g>
          <ellipse cx="70" cy="116" rx="34" ry="8" fill="#1e293b" fillOpacity="0.14" />
          <path
            d="M42 104 C36 74, 46 38, 70 24 C94 38, 104 74, 98 104 Z"
            fill={`url(#grad-${shape})`}
          />
          <path
            d="M45 86 Q70 94 95 86 M47 68 Q70 76 93 68 M53 50 Q70 57 87 50"
            stroke="#ffffff"
            strokeOpacity="0.55"
            strokeWidth="2.5"
            fill="none"
          />
          <rect x="52" y="104" width="36" height="8" rx="4" fill="#334155" />
        </g>
      )}

      {shape === 'wave-vase' && (
        <g>
          <ellipse cx="70" cy="118" rx="30" ry="7" fill="#1e293b" fillOpacity="0.14" />
          <path
            d="M52 28 C44 48, 36 68, 42 94 C46 108, 54 114, 70 114 C86 114, 94 108, 98 94 C104 68, 96 48, 88 28 Z"
            fill={`url(#grad-${shape})`}
          />
          <ellipse cx="70" cy="28" rx="18" ry="5" fill="#ffffff" fillOpacity="0.45" />
          <path d="M54 34 L50 106 M64 34 L63 110 M76 34 L77 110 M86 34 L90 106" stroke="#ffffff" strokeOpacity="0.35" strokeWidth="2" />
        </g>
      )}

      {shape === 'ribbed-planter' && (
        <g>
          <ellipse cx="70" cy="114" rx="34" ry="8" fill="#1e293b" fillOpacity="0.14" />
          <path d="M58 48 C58 30, 72 22, 72 22 C72 22, 82 32, 78 48" fill="#10B981" />
          <path d="M46 48 C40 34, 54 26, 62 48" fill="#34D399" />
          <polygon points="36,52 104,52 94,106 46,106" fill={`url(#grad-${shape})`} />
          <line x1="56" y1="52" x2="60" y2="106" stroke="#ffffff" strokeOpacity="0.4" strokeWidth="2" />
          <line x1="84" y1="52" x2="80" y2="106" stroke="#ffffff" strokeOpacity="0.4" strokeWidth="2" />
        </g>
      )}

      {shape === 'desk-caddy' && (
        <g>
          <ellipse cx="70" cy="112" rx="44" ry="8" fill="#1e293b" fillOpacity="0.14" />
          <rect x="24" y="64" width="92" height="38" rx="10" fill={`url(#grad-${shape})`} />
          <rect x="34" y="42" width="32" height="44" rx="6" fill="#1E293B" />
          <rect x="38" y="46" width="24" height="32" rx="3" fill="#38BDF8" fillOpacity="0.7" />
          <rect x="76" y="54" width="10" height="24" rx="3" fill="#ffffff" fillOpacity="0.65" />
          <rect x="92" y="50" width="12" height="28" rx="4" fill="#ffffff" fillOpacity="0.45" />
        </g>
      )}

      {shape === 'crystal-dragon' && (
        <g>
          <ellipse cx="70" cy="112" rx="40" ry="8" fill="#1e293b" fillOpacity="0.14" />
          <path
            d="M32 88 C32 62, 54 44, 72 48 C90 52, 108 42, 106 28"
            fill="none"
            stroke={colorHex}
            strokeWidth="16"
            strokeLinecap="round"
            strokeDasharray="6 6"
          />
          <circle cx="104" cy="28" r="11" fill={colorHex} />
          <circle cx="107" cy="25" r="2.2" fill="#ffffff" />
        </g>
      )}

      {shape === 'moon-lamp' && (
        <g>
          <ellipse cx="70" cy="118" rx="30" ry="7" fill="#1e293b" fillOpacity="0.14" />
          <path d="M52 114 L58 98 L82 98 L88 114 Z" fill="#78350F" />
          <circle cx="70" cy="64" r="36" fill={`url(#grad-${shape})`} />
          <circle cx="56" cy="54" r="7" fill="#ffffff" fillOpacity="0.28" />
          <circle cx="82" cy="70" r="9" fill="#1e293b" fillOpacity="0.12" />
          <circle cx="66" cy="80" r="5" fill="#1e293b" fillOpacity="0.1" />
        </g>
      )}

      {shape === 'name-sign' && (
        <g>
          <ellipse cx="70" cy="114" rx="46" ry="8" fill="#1e293b" fillOpacity="0.14" />
          <rect x="20" y="84" width="100" height="22" rx="6" fill="#1E293B" />
          <rect x="26" y="48" width="88" height="38" rx="8" fill={`url(#grad-${shape})`} />
          <text
            x="70"
            y="73"
            textAnchor="middle"
            fill="#ffffff"
            fontSize="16"
            fontWeight="800"
            fontFamily="sans-serif"
          >
            STUDIO
          </text>
        </g>
      )}

      {shape === 'headphone-stand' && (
        <g>
          <ellipse cx="70" cy="116" rx="34" ry="7" fill="#1e293b" fillOpacity="0.14" />
          <rect x="44" y="102" width="52" height="10" rx="5" fill={`url(#grad-${shape})`} />
          <path
            d="M70 102 L70 38 C70 28, 92 28, 92 38"
            fill="none"
            stroke={colorHex}
            strokeWidth="10"
            strokeLinecap="round"
          />
          <path
            d="M46 66 C46 42, 94 42, 94 66"
            fill="none"
            stroke="#1e293b"
            strokeWidth="6"
            strokeLinecap="round"
          />
          <rect x="40" y="64" width="12" height="20" rx="5" fill="#334155" />
          <rect x="88" y="64" width="12" height="20" rx="5" fill="#334155" />
        </g>
      )}
    </svg>
  );
}

export function D2CStorefront({
  onAddToCart,
  onOpenQuickView,
  onSwitchToB2B,
}: D2CStorefrontProps) {
  const [category, setCategory] = useState<D2CCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedColors, setSelectedColors] = useState<Record<string, { name: string; hex: string }>>({});
  const [addedId, setAddedId] = useState<string | null>(null);

  const getColor = (id: string) => selectedColors[id] || D2C_COLORS[0];

  const filteredProducts = D2C_PRODUCTS.filter((p) => {
    const matchesCat = category === 'All' || p.category === category;
    const q = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.shortDesc.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });

  const handleDirectAction = (product: D2CProduct, openCheckout: boolean) => {
    const color = getColor(product.id);
    onAddToCart(product, color, 0, '', openCheckout);
    if (!openCheckout) {
      setAddedId(product.id);
      setTimeout(() => setAddedId(null), 1600);
    }
  };

  return (
    <>
      {/* Main Shoppable D2C Catalog */}
      <section id="shop" className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FF5A1F]/10 px-3 py-1 text-xs font-bold text-[#D93800]">
                <Sparkles className="h-3.5 w-3.5" />
                Curated Consumer Collection
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                Shop Single 3D Printed Products
              </h2>
              <p className="mt-1.5 text-sm text-slate-600">
                Pick your product, tap any color shade, and order 1 piece straight to your door.
              </p>
            </div>

            {/* Consumer Search Input */}
            <div className="relative w-full md:w-72">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                placeholder="Search lamps, gifts, planters..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-2xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-900 placeholder-slate-400 shadow-sm focus:border-[#FF5A1F] focus:outline-none"
              />
            </div>
          </div>

          {/* Animated Category Tabs */}
          <div className="mt-8 flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`relative rounded-full px-4 py-2 text-xs font-bold transition-colors ${
                    active
                      ? 'text-white'
                      : 'border border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="d2cCatPill"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-slate-900"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>

          {/* Product Grid */}
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {filteredProducts.map((product, idx) => {
              const chosenColor = getColor(product.id);
              const discountPct = Math.round(
                ((product.mrpInr - product.priceInr) / product.mrpInr) * 100
              );
              const isAdded = addedId === product.id;

              return (
                <motion.article
                  key={product.id}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: idx * 0.04 }}
                  whileHover={{ y: -5 }}
                  className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-4 shadow-sm transition-shadow hover:shadow-xl hover:shadow-slate-200/70"
                >
                  <div>
                    {/* Visual Thumbnail Box */}
                    <div
                      onClick={() => onOpenQuickView(product, chosenColor)}
                      className="relative flex h-48 cursor-pointer items-center justify-center overflow-hidden rounded-2xl"
                      style={{
                        background: `linear-gradient(135deg, ${product.gradientFrom}, ${product.gradientTo})`,
                      }}
                    >
                      <ProductIllustration shape={product.shape} colorHex={chosenColor.hex} />

                      {product.badge && (
                        <span
                          className="absolute left-3 top-3 rounded-full px-2.5 py-1 text-[10px] font-bold text-white shadow-sm"
                          style={{ backgroundColor: product.badgeColor || '#FF5A1F' }}
                        >
                          {product.badge}
                        </span>
                      )}

                      <span className="absolute right-3 top-3 rounded-full bg-white/90 px-2 py-0.5 text-[10px] font-bold text-emerald-700 shadow-sm">
                        {discountPct}% OFF
                      </span>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onOpenQuickView(product, chosenColor);
                        }}
                        className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full bg-white/95 px-3 py-1.5 text-[11px] font-bold text-slate-800 shadow-sm backdrop-blur transition hover:bg-slate-900 hover:text-white"
                      >
                        <Eye className="h-3 w-3" />
                        3D Quick View
                      </button>
                    </div>

                    {/* Info */}
                    <div className="mt-4">
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="font-semibold text-slate-500">{product.category}</span>
                        <span className="inline-flex items-center gap-1 font-bold text-slate-700">
                          <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                          {product.rating} ({product.reviewsCount})
                        </span>
                      </div>

                      <h3
                        onClick={() => onOpenQuickView(product, chosenColor)}
                        className="mt-1 cursor-pointer font-display text-base font-bold text-slate-900 transition-colors group-hover:text-[#FF5A1F]"
                      >
                        {product.name}
                      </h3>

                      <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-500">
                        {product.shortDesc}
                      </p>
                    </div>
                  </div>

                  {/* Color Swatches & Direct Buy */}
                  <div className="mt-4 border-t border-slate-100 pt-3.5">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1.5">
                        {D2C_COLORS.slice(0, 5).map((c) => {
                          const selected = chosenColor.name === c.name;
                          return (
                            <button
                              key={c.name}
                              type="button"
                              title={c.name}
                              onClick={() =>
                                setSelectedColors((prev) => ({ ...prev, [product.id]: c }))
                              }
                              className={`h-5 w-5 rounded-full border transition ${
                                selected
                                  ? 'scale-110 border-slate-900 ring-2 ring-[#FF5A1F]/40'
                                  : 'border-slate-300'
                              }`}
                              style={{ backgroundColor: c.hex }}
                            />
                          );
                        })}
                      </div>

                      <div className="text-right">
                        <span className="font-display text-lg font-bold text-slate-900">
                          ₹{product.priceInr}
                        </span>{' '}
                        <span className="text-[11px] text-slate-400 line-through">
                          ₹{product.mrpInr}
                        </span>
                      </div>
                    </div>

                    <div className="mt-3.5 grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => handleDirectAction(product, false)}
                        className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 py-2.5 text-xs font-bold text-slate-800 transition hover:border-slate-300 hover:bg-slate-100"
                      >
                        {isAdded ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-emerald-600" />
                            Added!
                          </>
                        ) : (
                          <>
                            <ShoppingBag className="h-3.5 w-3.5" />
                            Add to Bag
                          </>
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDirectAction(product, true)}
                        className="flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#FF5A1F] to-[#FF3D00] py-2.5 text-xs font-bold text-white shadow-sm transition hover:brightness-110"
                      >
                        <Zap className="h-3.5 w-3.5" />
                        Buy Now
                      </button>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Consumer Promise Strip */}
      <section id="promise" className="border-y border-slate-200/80 bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="font-display text-2xl font-bold text-slate-900 sm:text-3xl">
              Why Thousands Love Ordering From 3D Printwala
            </h2>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              {
                icon: Leaf,
                title: 'Eco-Safe Plant Bio-Polymers',
                desc: 'Crafted from non-toxic, corn-starch-derived matte filaments safe for bedrooms, kids, and indoor plants.',
                bg: 'bg-emerald-50 text-emerald-600',
              },
              {
                icon: Truck,
                title: 'Printed Fresh & Shipped in 48h',
                desc: 'Every single order is freshly crafted on demand in our studio — never sitting dusty in a warehouse.',
                bg: 'bg-orange-50 text-[#FF5A1F]',
              },
              {
                icon: RefreshCw,
                title: 'Damage-Free Delivery Guarantee',
                desc: 'Double-cushioned eco packaging with instant free replacement if anything arrives imperfect.',
                bg: 'bg-indigo-50 text-[#6366F1]',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-3xl border border-slate-100 bg-[#FAF9F6] p-6"
                >
                  <div className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl ${item.bg}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Happy Customer Reviews */}
      <section id="reviews" className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-[#6366F1]">
              Verified Buyers
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold text-slate-900">
              Loved Across India
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {D2C_REVIEWS.map((rev) => (
              <div
                key={rev.name}
                className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm"
              >
                <div className="flex gap-1 text-amber-400">
                  {Array.from({ length: rev.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-amber-400" />
                  ))}
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-700">
                  &ldquo;{rev.quote}&rdquo;
                </p>
                <div className="mt-4 border-t border-slate-100 pt-3">
                  <div className="text-sm font-bold text-slate-900">
                    {rev.name} · <span className="font-normal text-slate-500">{rev.city}</span>
                  </div>
                  <div className="text-xs font-medium text-[#FF5A1F]">{rev.product}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Dedicated Gateway Banner to B2B / Bulk Segment */}
          <div className="mt-16 overflow-hidden rounded-[2rem] bg-gradient-to-r from-[#0B101A] via-[#131B2E] to-[#1E1B4B] p-8 text-white shadow-xl sm:p-10">
            <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-2 rounded-full bg-[#00E5FF]/15 px-3 py-1 font-mono text-xs font-semibold text-[#67E8F9]">
                  <Factory className="h-3.5 w-3.5" />
                  B2B &amp; Bulk Manufacturing Segment
                </span>
                <h3 className="mt-3 font-display text-2xl font-bold sm:text-3xl">
                  Have a Custom STL File or Need 50–5,000+ Bulk Units?
                </h3>
                <p className="mt-2 text-sm text-slate-300">
                  Visit the <strong>3D Printwala B2B Studio</strong> for instant STL CAD quoting,
                  industrial FDM / 8K SLA / SLS nylon comparisons, and factory-direct bulk pricing.
                </p>
              </div>
              <button
                type="button"
                onClick={onSwitchToB2B}
                className="inline-flex shrink-0 items-center gap-2 rounded-2xl bg-[#00E5FF] px-6 py-3.5 text-sm font-bold text-slate-950 transition hover:brightness-110"
              >
                <span>Open B2B &amp; Bulk Studio</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

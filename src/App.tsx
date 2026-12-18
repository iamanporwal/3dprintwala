import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { UploadCloud, SearchCheck, Layers, Truck } from 'lucide-react';
import { Navbar, SiteSegment } from './components/Navbar';
import { D2CHero } from './components/D2CHero';
import { D2CStorefront } from './components/D2CStorefront';
import { ProductQuickViewModal } from './components/ProductQuickViewModal';
import { HeroSection } from './components/HeroSection';
import { InstantQuoteSection, CartItem } from './components/InstantQuoteSection';
import { SingleCatalogSection } from './components/SingleCatalogSection';
import { BulkInquirySection } from './components/BulkInquirySection';
import { ProcessesAndMaterials } from './components/ProcessesAndMaterials';
import { CartDrawer } from './components/CartDrawer';
import { Footer } from './components/Footer';
import { D2CProduct } from './data/catalog';

const B2B_WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Upload CAD or Pick Part',
    desc: 'Drop an .STL for instant 3D quoting or attach .STEP/.ZIP assemblies for bulk production.',
    icon: UploadCloud,
    color: '#FF5A1F',
  },
  {
    step: '02',
    title: 'Automated DFM Check',
    desc: 'Wall thickness, manifold integrity, and support orientation verified before extrusion.',
    icon: SearchCheck,
    color: '#00E5FF',
  },
  {
    step: '03',
    title: 'Precision Farm Printing',
    desc: 'Calibrated industrial FDM, 8K SLA resin, and SLS nylon machines print your parts 24/7.',
    icon: Layers,
    color: '#A855F7',
  },
  {
    step: '04',
    title: 'QC & Express Dispatch',
    desc: 'Caliper-checked tolerances, protective packaging, and tracked PAN-India delivery.',
    icon: Truck,
    color: '#10B981',
  },
];

export function App() {
  const [segment, setSegment] = useState<SiteSegment>(() =>
    typeof window !== 'undefined' && window.location.hash.includes('b2b') ? 'b2b' : 'd2c'
  );
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [cartInitialStep, setCartInitialStep] = useState<'cart' | 'checkout'>('cart');

  const [quickViewData, setQuickViewData] = useState<{
    product: D2CProduct;
    color: { name: string; hex: string };
  } | null>(null);

  const [selectedPresetExternal, setSelectedPresetExternal] = useState<string | null>(null);
  const [bulkPrefillNotes, setBulkPrefillNotes] = useState<string>('');

  useEffect(() => {
    if (segment === 'b2b') {
      window.history.replaceState(null, '', '#b2b');
    } else if (window.location.hash === '#b2b') {
      window.history.replaceState(null, '', '#top');
    }
  }, [segment]);

  const handleAddItem = (newItem: CartItem) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === newItem.id);
      if (existing) {
        return prev.map((i) =>
          i.id === newItem.id ? { ...i, quantity: i.quantity + newItem.quantity } : i
        );
      }
      return [...prev, newItem];
    });
  };

  const handleAddD2CProduct = (
    product: D2CProduct,
    color: { name: string; hex: string },
    sizeIdx: number,
    customText: string,
    openCheckout: boolean
  ) => {
    const size = product.sizes[sizeIdx] || product.sizes[0];
    const unitPriceInr = product.priceInr + size.extraInr;
    const customLabel = customText.trim() ? ` · Custom: "${customText.trim()}"` : '';

    handleAddItem({
      id: `${product.id}-${color.name}-${size.label}-${customText.trim()}`,
      name: product.name,
      type: 'Ready Product',
      tech: 'Studio Print',
      material: 'Eco Bio-Polymer',
      colorName: color.name,
      colorHex: color.hex,
      specs: `${size.label}${customLabel}`,
      unitPriceInr,
      quantity: 1,
    });

    if (openCheckout) {
      setCartInitialStep('checkout');
      setCartOpen(true);
    }
  };

  const handleUpdateQty = (id: string, qty: number) => {
    setCart((prev) => prev.map((item) => (item.id === id ? { ...item, quantity: qty } : item)));
  };

  const handleRemoveItem = (id: string) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const handleJumpToBulk = (summary: string) => {
    setSegment('b2b');
    setBulkPrefillNotes(summary);
    setTimeout(() => {
      document.querySelector('#bulk')?.scrollIntoView({ behavior: 'smooth' });
    }, 120);
  };

  const totalCartItems = cart.reduce((acc, item) => acc + item.quantity, 0);
  const isD2C = segment === 'd2c';

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        isD2C ? 'bg-[#FAF9F6] text-slate-900' : 'bg-[#07090E] text-slate-100'
      }`}
    >
      <Navbar
        segment={segment}
        onSegmentChange={setSegment}
        cartCount={totalCartItems}
        onOpenCart={() => {
          setCartInitialStep('cart');
          setCartOpen(true);
        }}
      />

      <AnimatePresence mode="wait">
        {isD2C ? (
          <motion.main
            key="d2c-main"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="pt-7"
          >
            <D2CHero
              onQuickBuy={(product, color) => handleAddD2CProduct(product, color, 0, '', true)}
              onSwitchToB2B={() => {
                setSegment('b2b');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />

            <D2CStorefront
              onAddToCart={handleAddD2CProduct}
              onOpenQuickView={(product, color) => setQuickViewData({ product, color })}
              onSwitchToB2B={() => {
                setSegment('b2b');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
          </motion.main>
        ) : (
          <motion.main
            key="b2b-main"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="pt-7"
          >
            <HeroSection onSelectMode={() => {}} />

            {/* B2B 4-Step Pipeline */}
            <section className="border-y border-white/[0.06] bg-[#090C13] py-12">
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                  {B2B_WORKFLOW_STEPS.map((item, idx) => {
                    const Icon = item.icon;
                    return (
                      <motion.div
                        key={item.step}
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 0.45, delay: idx * 0.08 }}
                        className="relative rounded-2xl border border-white/10 bg-[#0B101A] p-5"
                      >
                        <div className="flex items-center justify-between">
                          <div
                            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03]"
                            style={{ color: item.color }}
                          >
                            <Icon className="h-5 w-5" />
                          </div>
                          <span className="font-mono text-xs font-bold text-slate-600">
                            STEP {item.step}
                          </span>
                        </div>
                        <h3 className="mt-4 font-display text-base font-bold text-white">
                          {item.title}
                        </h3>
                        <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                          {item.desc}
                        </p>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            </section>

            <InstantQuoteSection
              onAddToCart={handleAddItem}
              onJumpToBulk={handleJumpToBulk}
              selectedPresetExternal={selectedPresetExternal}
            />

            <SingleCatalogSection
              onAddToCart={handleAddItem}
              onInspectInViewer={(preset) => setSelectedPresetExternal(preset)}
              onBulkInquireProduct={handleJumpToBulk}
            />

            <BulkInquirySection prefillNotes={bulkPrefillNotes} />

            <ProcessesAndMaterials />
          </motion.main>
        )}
      </AnimatePresence>

      <Footer segment={segment} onSwitchSegment={setSegment} />

      <ProductQuickViewModal
        product={quickViewData?.product || null}
        initialColor={quickViewData?.color}
        onClose={() => setQuickViewData(null)}
        onAddToCart={handleAddD2CProduct}
      />

      <CartDrawer
        isOpen={cartOpen}
        initialStep={cartInitialStep}
        theme={isD2C ? 'light' : 'dark'}
        onClose={() => setCartOpen(false)}
        items={cart}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={() => setCart([])}
      />
    </div>
  );
}

export default App;

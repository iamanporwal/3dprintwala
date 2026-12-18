import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cpu, Layers, Flame, Shield, Sparkles, ArrowUpRight } from 'lucide-react';
import { MATERIALS, PrintTech } from '../data/catalog';

const PROCESS_DETAILS: Record<
  PrintTech,
  {
    title: string;
    subtitle: string;
    layerRange: string;
    maxBuild: string;
    idealFor: string;
    accent: string;
    highlights: string[];
  }
> = {
  FDM: {
    title: 'Industrial FDM (Fused Deposition)',
    subtitle: 'High-speed heated-chamber thermoplastic extrusion for strong functional parts & batch runs.',
    layerRange: '0.10 – 0.28 mm',
    maxBuild: '400 × 400 × 450 mm',
    idealFor: 'Enclosures, jigs, brackets, desk organizers & cost-effective bulk parts',
    accent: '#FF5A1F',
    highlights: [
      'PLA+, PETG, ABS, TPU & Carbon-Fiber PA12',
      'Lowest unit cost for 1 to 5,000+ units',
      'Multi-color & reinforced infill engineering',
    ],
  },
  SLA: {
    title: '8K Laser SLA (Photopolymer Resin)',
    subtitle: 'UV-cured micron precision producing glassy, injection-mold-grade surfaces.',
    layerRange: '0.025 – 0.05 mm',
    maxBuild: '220 × 125 × 250 mm',
    idealFor: 'Jewelry masters, dental/medical, miniature figurines & smooth trophies',
    accent: '#00E5FF',
    highlights: [
      'Razor-sharp 22µm XY resolution',
      'Standard, Tough ABS-Like & Optical Clear resins',
      'Zero visible layer lines out of the vat',
    ],
  },
  SLS: {
    title: 'SLS Powder-Bed Nylon (PA12)',
    subtitle: 'CO₂ laser sintered polyamide powder — zero support marks and isotropic strength.',
    layerRange: '0.10 mm isotropic',
    maxBuild: '300 × 300 × 350 mm',
    idealFor: 'Snap-fits, living hinges, aerospace brackets & complex nested geometries',
    accent: '#A855F7',
    highlights: [
      'No support structures needed inside cavities',
      'High thermal & chemical resistance',
      'Dense 3D nesting ideal for batch production',
    ],
  },
};

export function ProcessesAndMaterials() {
  const [activeTech, setActiveTech] = useState<PrintTech>('FDM');
  const [selectedMatId, setSelectedMatId] = useState(MATERIALS[0].id);

  const techInfo = PROCESS_DETAILS[activeTech];
  const activeMaterial = MATERIALS.find((m) => m.id === selectedMatId) || MATERIALS[0];

  return (
    <>
      {/* Interactive Process Selector */}
      <section id="processes" className="relative border-t border-white/[0.06] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#FF5A1F]">
              Additive Technologies
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Three Industrial Processes Under One Roof
            </h2>
          </div>

          {/* Animated Process Tabs */}
          <div className="mx-auto mt-8 flex max-w-md justify-center rounded-2xl border border-white/10 bg-[#0B101A] p-1.5">
            {(['FDM', 'SLA', 'SLS'] as PrintTech[]).map((tech) => {
              const active = activeTech === tech;
              return (
                <button
                  key={tech}
                  type="button"
                  onClick={() => setActiveTech(tech)}
                  className={`relative flex-1 rounded-xl py-2.5 font-mono text-xs font-bold transition-colors ${
                    active ? 'text-white' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="techTabPill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#FF5A1F] to-[#FF3D00]"
                    />
                  )}
                  <span className="relative z-10">{tech}</span>
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTech}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="mt-8 grid items-center gap-8 rounded-3xl border border-white/10 bg-[#0B101A] p-6 sm:p-10 lg:grid-cols-12"
            >
              {/* Animated Schematic Box */}
              <div className="relative flex h-64 items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-[#070A11] lg:col-span-5">
                <div className="pointer-events-none absolute inset-0 bg-print-grid opacity-70" />
                {/* Animated Laser / Extruder Scanline */}
                <div
                  className="animate-scanline pointer-events-none absolute inset-x-0 h-10 opacity-40 blur-md"
                  style={{
                    background: `linear-gradient(to bottom, transparent, ${techInfo.accent}, transparent)`,
                  }}
                />
                <div className="relative z-10 text-center">
                  <motion.div
                    animate={{ y: [-4, 4, -4] }}
                    transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                    className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl border border-white/15 bg-white/[0.03]"
                    style={{ boxShadow: `0 0 40px ${techInfo.accent}33` }}
                  >
                    <Cpu className="h-9 w-9" style={{ color: techInfo.accent }} />
                  </motion.div>
                  <div className="mt-4 font-mono text-xs font-bold tracking-widest text-white">
                    {activeTech} CORE ENGINE
                  </div>
                  <div className="mt-1 font-mono text-[11px] text-slate-400">
                    Layer: {techInfo.layerRange}
                  </div>
                </div>
              </div>

              {/* Specs & Highlights */}
              <div className="lg:col-span-7">
                <h3 className="font-display text-2xl font-bold text-white">{techInfo.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">{techInfo.subtitle}</p>

                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-xl border border-white/10 bg-[#070A11] p-3.5">
                    <span className="font-mono text-[10px] uppercase text-slate-500">
                      Max Build Envelope
                    </span>
                    <div className="mt-1 font-mono text-sm font-semibold text-white">
                      {techInfo.maxBuild}
                    </div>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-[#070A11] p-3.5">
                    <span className="font-mono text-[10px] uppercase text-slate-500">
                      Best Applications
                    </span>
                    <div className="mt-1 text-xs font-medium text-slate-200">{techInfo.idealFor}</div>
                  </div>
                </div>

                <ul className="mt-5 space-y-2">
                  {techInfo.highlights.map((h) => (
                    <li key={h} className="flex items-center gap-2.5 text-sm text-slate-300">
                      <Sparkles className="h-4 w-4 shrink-0 text-[#00E5FF]" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Interactive Material Lab */}
      <section id="materials" className="relative border-t border-white/[0.06] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#00E5FF]">
                Material Engineering Lab
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Compare Filaments, Resins &amp; Composites
              </h2>
            </div>
            <a
              href="#quote"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#FF8B5E] hover:text-white"
            >
              Test in Instant Quote Viewer
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-12">
            {/* Material Cards List */}
            <div className="grid gap-3 lg:col-span-5">
              {MATERIALS.map((mat) => {
                const active = mat.id === activeMaterial.id;
                return (
                  <button
                    key={mat.id}
                    type="button"
                    onClick={() => setSelectedMatId(mat.id)}
                    className={`flex items-center justify-between rounded-2xl border p-4 text-left transition ${
                      active
                        ? 'border-[#FF5A1F] bg-[#FF5A1F]/10'
                        : 'border-white/10 bg-[#0B101A] hover:border-white/20'
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-display text-base font-bold text-white">
                          {mat.name}
                        </span>
                        <span className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[10px] text-[#00E5FF]">
                          {mat.tech}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-slate-400">{mat.tagline}</p>
                    </div>
                    <span className="ml-3 shrink-0 font-mono text-xs font-bold text-white">
                      ₹{mat.pricePerCm3}/cm³
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Animated Mechanical Property Bars */}
            <div className="rounded-3xl border border-white/10 bg-[#0B101A] p-6 sm:p-8 lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-5">
                <div>
                  <span className="font-mono text-xs text-[#00E5FF]">
                    {activeMaterial.tech} DATASHEET
                  </span>
                  <h3 className="mt-1 font-display text-2xl font-bold text-white">
                    {activeMaterial.name}
                  </h3>
                </div>
                <div className="flex items-center gap-1.5">
                  {activeMaterial.colors.map((c) => (
                    <span
                      key={c.name}
                      title={c.name}
                      className="h-6 w-6 rounded-full border border-white/25"
                      style={{ backgroundColor: c.hex }}
                    />
                  ))}
                </div>
              </div>

              <div className="mt-6 space-y-5">
                {[
                  { label: 'Tensile & Impact Strength', val: activeMaterial.strength, icon: Shield, color: '#FF5A1F' },
                  { label: 'Surface Finish & Fine Detail', val: activeMaterial.detail, icon: Layers, color: '#00E5FF' },
                  { label: 'Thermal Resistance (HDT)', val: activeMaterial.heatResist, icon: Flame, color: '#F59E0B' },
                  { label: 'Elongation / Flexibility', val: activeMaterial.flex, icon: Sparkles, color: '#10B981' },
                ].map((metric) => {
                  const Icon = metric.icon;
                  return (
                    <div key={metric.label}>
                      <div className="mb-2 flex items-center justify-between text-xs">
                        <span className="flex items-center gap-2 font-medium text-slate-300">
                          <Icon className="h-3.5 w-3.5" style={{ color: metric.color }} />
                          {metric.label}
                        </span>
                        <span className="font-mono font-bold text-white">{metric.val}/100</span>
                      </div>
                      <div className="h-2.5 overflow-hidden rounded-full bg-white/[0.06]">
                        <motion.div
                          key={`${activeMaterial.id}-${metric.label}`}
                          initial={{ width: 0 }}
                          animate={{ width: `${metric.val}%` }}
                          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                          className="h-full rounded-full"
                          style={{ backgroundColor: metric.color }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

import { motion } from 'framer-motion';
import { ArrowRight, Factory, Sparkles, UploadCloud, ShieldCheck, Zap, Ruler } from 'lucide-react';
import { HeroThreeCanvas } from './HeroThreeCanvas';

interface HeroSectionProps {
  onSelectMode: (mode: 'single' | 'bulk') => void;
}

export function HeroSection({ onSelectMode }: HeroSectionProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.05 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
    },
  };

  return (
    <section id="top" className="relative overflow-hidden pt-28 pb-16 sm:pt-32 sm:pb-24">
      <div className="pointer-events-none absolute inset-0 bg-print-grid opacity-80" />
      <div className="pointer-events-none absolute inset-0 bg-radial-glow" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Column: Brand Value Proposition & Dual Ordering Paths */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-6"
          >
            <motion.div
              variants={itemVariants}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#FF5A1F]/30 bg-[#FF5A1F]/10 px-3.5 py-1.5 text-xs font-semibold text-[#FF8B5E]"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#FF5A1F]" />
              <span>Industrial FDM · 8K SLA Resin · SLS Nylon Farm</span>
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="font-display text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl"
            >
              Print One Prototype.{' '}
              <span className="bg-gradient-to-r from-[#FF5A1F] via-[#FF8B5E] to-[#00E5FF] bg-clip-text text-transparent">
                Or Scale to 5,000+ Units.
              </span>
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg"
            >
              Welcome to <strong className="text-white">3D Printwala</strong> — your precision additive
              manufacturing partner. Upload a CAD/STL file for an instant single-part quote, order
              ready-made designs, or submit a bulk production inquiry with factory-direct tier pricing.
            </motion.p>

            {/* Primary Action CTAs */}
            <motion.div variants={itemVariants} className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#quote"
                onClick={() => onSelectMode('single')}
                className="group inline-flex items-center gap-2.5 rounded-2xl bg-gradient-to-r from-[#FF5A1F] to-[#FF3D00] px-6 py-3.5 text-sm font-semibold text-white shadow-xl shadow-[#FF5A1F]/25 transition hover:brightness-110"
              >
                <UploadCloud className="h-4 w-4" />
                <span>Order Single Product / Upload STL</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>

              <a
                href="#bulk"
                onClick={() => onSelectMode('bulk')}
                className="group inline-flex items-center gap-2.5 rounded-2xl border border-[#00E5FF]/35 bg-[#00E5FF]/10 px-6 py-3.5 text-sm font-semibold text-[#67E8F9] transition hover:border-[#00E5FF]/70 hover:bg-[#00E5FF]/15"
              >
                <Factory className="h-4 w-4" />
                <span>Bulk Manufacturing Inquiry</span>
              </a>
            </motion.div>

            {/* Engineering Specs Strip */}
            <motion.div
              variants={itemVariants}
              className="mt-10 grid grid-cols-3 gap-3 border-t border-white/10 pt-7 sm:gap-5"
            >
              <div className="flex items-start gap-2.5">
                <Ruler className="mt-0.5 h-4 w-4 shrink-0 text-[#00E5FF]" />
                <div>
                  <div className="font-mono text-sm font-semibold text-white">±0.05 mm</div>
                  <div className="text-xs text-slate-400">Layer Precision</div>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Zap className="mt-0.5 h-4 w-4 shrink-0 text-[#FF5A1F]" />
                <div>
                  <div className="font-mono text-sm font-semibold text-white">24–48 hrs</div>
                  <div className="text-xs text-slate-400">Rapid Dispatch</div>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                <div>
                  <div className="font-mono text-sm font-semibold text-white">1 to 5,000+</div>
                  <div className="text-xs text-slate-400">No Minimum MOQ</div>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column: Live 3D Print Simulation Viewport */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative lg:col-span-6"
          >
            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#0B101A]/90 shadow-2xl shadow-black/60 backdrop-blur-md">
              {/* Top Viewport HUD Bar */}
              <div className="flex items-center justify-between border-b border-white/10 px-5 py-3">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-[#FF5A1F]" />
                  <span className="font-mono text-xs font-medium text-slate-300">
                    LIVE_EXTRUDER_SIM // 3D PRINTWALA
                  </span>
                </div>
                <span className="rounded-md bg-white/5 px-2.5 py-1 font-mono text-[11px] text-[#00E5FF]">
                  Drag to Orbit 360°
                </span>
              </div>

              {/* Three.js Canvas */}
              <HeroThreeCanvas />

              {/* Bottom Telemetry Strip */}
              <div className="grid grid-cols-3 divide-x divide-white/10 border-t border-white/10 bg-[#080B12]/90 px-4 py-3 text-center font-mono text-[11px]">
                <div>
                  <span className="block text-slate-500">NOZZLE TEMP</span>
                  <span className="font-semibold text-[#FF8B5E]">245°C ACTIVE</span>
                </div>
                <div>
                  <span className="block text-slate-500">BED LEVEL</span>
                  <span className="font-semibold text-emerald-400">AUTO-MESH OK</span>
                </div>
                <div>
                  <span className="block text-slate-500">LAYER HEIGHT</span>
                  <span className="font-semibold text-[#00E5FF]">0.10 mm</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

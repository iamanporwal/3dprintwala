import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Factory,
  CheckCircle2,
  Paperclip,
  Send,
  Sparkles,
  Download,
  Building2,
  PackageCheck,
} from 'lucide-react';
import { BULK_TIERS } from '../data/catalog';

interface BulkInquirySectionProps {
  prefillNotes?: string;
}

const POST_PROCESSING_OPTIONS = [
  'Vapor Smoothing (Glossy Finish)',
  'Brass Heat-Set Inserts',
  'Matte Primer + Spray Paint',
  'Custom Branded Packaging',
  'Batch Dimensional QC Report',
];

export function BulkInquirySection({ prefillNotes }: BulkInquirySectionProps) {
  const [companyName, setCompanyName] = useState('');
  const [contactName, setContactName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [projectType, setProjectType] = useState('Batch Manufacturing');
  const [process, setProcess] = useState('FDM Production Farm');
  const [quantity, setQuantity] = useState(250);
  const [timeline, setTimeline] = useState('7–10 Business Days');
  const [finishes, setFinishes] = useState<string[]>(['Batch Dimensional QC Report']);
  const [attachedFiles, setAttachedFiles] = useState<string[]>([]);
  const [notes, setNotes] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (prefillNotes) {
      setNotes((prev) =>
        prev.includes(prefillNotes) ? prev : `${prefillNotes}${prev ? `\n${prev}` : ''}`
      );
    }
  }, [prefillNotes]);

  const activeTierIndex = quantity >= 1000 ? 2 : quantity >= 200 ? 1 : 0;
  const estimatedDiscount = quantity >= 1000 ? '42%–48%' : quantity >= 200 ? '32%' : '18%';

  const toggleFinish = (finish: string) => {
    setFinishes((prev) =>
      prev.includes(finish) ? prev.filter((f) => f !== finish) : [...prev, finish]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const refId = `PW-BULK-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedRef(refId);
  };

  const downloadSummary = () => {
    if (!submittedRef) return;
    const summaryText = [
      `3D Printwala — Bulk Manufacturing Inquiry`,
      `Reference ID: ${submittedRef}`,
      `Company / Brand: ${companyName || 'Individual / Startup'}`,
      `Contact: ${contactName} (${email} | ${phone})`,
      `Project Type: ${projectType}`,
      `Process: ${process}`,
      `Target Quantity: ${quantity} units (Est. Tier Savings: ${estimatedDiscount} OFF)`,
      `Target Timeline: ${timeline}`,
      `Post-Processing: ${finishes.join(', ') || 'Raw As-Printed'}`,
      `Attached Files: ${attachedFiles.join(', ') || 'To be shared on follow-up'}`,
      `Notes: ${notes || 'None'}`,
    ].join('\n');

    const blob = new Blob([summaryText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${submittedRef}_3DPrintwala_RFQ.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <section id="bulk" className="relative border-t border-white/[0.06] py-20 sm:py-24">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_50%,rgba(0,229,255,0.08),transparent_45%)]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left 5 Cols: Volume Tier Visualizer & B2B Capabilities */}
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#00E5FF]">
              <Factory className="h-3.5 w-3.5" />
              Bulk &amp; Enterprise Production
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Scale From 50 to 5,000+ Parts Without Tooling Costs.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-400">
              Skip ₹5L+ injection molds. Our 40+ industrial printer farm runs 24/7 for startups,
              D2C brands, hardware teams, and corporate gifting batches with dedicated DFM support.
            </p>

            {/* Interactive Volume Tier Cards */}
            <div className="mt-8 space-y-3">
              {BULK_TIERS.map((tier, idx) => {
                const isActive = idx === activeTierIndex;
                return (
                  <motion.div
                    key={tier.qty}
                    animate={{ scale: isActive ? 1.015 : 1 }}
                    className={`rounded-2xl border p-4 transition-colors ${
                      isActive
                        ? 'border-[#00E5FF]/60 bg-[#00E5FF]/10 shadow-lg shadow-[#00E5FF]/10'
                        : 'border-white/10 bg-[#0B101A]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-display text-base font-bold text-white">
                        {tier.qty}
                      </span>
                      <span className="rounded-full bg-[#00E5FF]/20 px-2.5 py-0.5 font-mono text-xs font-bold text-[#67E8F9]">
                        {tier.discount}
                      </span>
                    </div>
                    <div className="mt-1 font-mono text-[11px] text-slate-400">
                      Turnaround: {tier.leadTime}
                    </div>
                    <p className="mt-2 text-xs text-slate-300">{tier.perk}</p>
                  </motion.div>
                );
              })}
            </div>

            {/* Trust Highlights */}
            <div className="mt-8 grid grid-cols-2 gap-3">
              <div className="rounded-2xl border border-white/10 bg-[#0B101A] p-4">
                <Building2 className="h-5 w-5 text-[#FF5A1F]" />
                <div className="mt-2 font-display text-sm font-bold text-white">
                  NDA &amp; IP Protection
                </div>
                <p className="mt-1 text-xs text-slate-400">
                  Signed mutual NDA before CAD review for proprietary assemblies.
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-[#0B101A] p-4">
                <PackageCheck className="h-5 w-5 text-[#00E5FF]" />
                <div className="mt-2 font-display text-sm font-bold text-white">
                  GST Invoice &amp; PAN-India
                </div>
                <p className="mt-1 text-xs text-slate-400">
                  18% GST tax invoices &amp; insured express bulk logistics nationwide.
                </p>
              </div>
            </div>
          </div>

          {/* Right 7 Cols: Structured Bulk Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-white/10 bg-[#0B101A] p-6 shadow-2xl sm:p-8">
              {submittedRef ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-8 text-center"
                >
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400 ring-1 ring-emerald-500/40">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <span className="mt-5 inline-block rounded-full bg-white/5 px-3 py-1 font-mono text-xs text-[#00E5FF]">
                    RFQ ID: {submittedRef}
                  </span>
                  <h3 className="mt-3 font-display text-2xl font-bold text-white">
                    Bulk Manufacturing Inquiry Received!
                  </h3>
                  <p className="mx-auto mt-2 max-w-md text-sm text-slate-400">
                    Our additive engineering team will review your specs for{' '}
                    <strong className="text-white">{quantity} units</strong> ({process}) and send
                    a formal DFM &amp; tier quote to <strong className="text-white">{email}</strong>{' '}
                    within 4 business hours.
                  </p>

                  <div className="mt-7 flex flex-wrap justify-center gap-3">
                    <button
                      type="button"
                      onClick={downloadSummary}
                      className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-2.5 text-xs font-semibold text-white hover:bg-white/10"
                    >
                      <Download className="h-4 w-4 text-[#00E5FF]" />
                      Download RFQ Summary
                    </button>
                    <button
                      type="button"
                      onClick={() => setSubmittedRef(null)}
                      className="inline-flex items-center gap-2 rounded-xl bg-[#FF5A1F] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#ff6d38]"
                    >
                      Submit Another Inquiry
                    </button>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
                    <div>
                      <h3 className="font-display text-xl font-bold text-white">
                        Request Bulk Quote (50 – 5,000+ Units)
                      </h3>
                      <p className="text-xs text-slate-400">
                        Accepts .STL, .STEP, .OBJ, .3MF, .ZIP or reference briefs
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#00E5FF]/15 px-3 py-1 font-mono text-xs font-semibold text-[#67E8F9]">
                      <Sparkles className="h-3.5 w-3.5" />
                      Est. {estimatedDiscount} Bulk Savings
                    </span>
                  </div>

                  {/* Interactive Quantity Slider */}
                  <div className="rounded-2xl border border-white/10 bg-[#070A11] p-4">
                    <div className="flex items-center justify-between">
                      <label className="font-mono text-xs uppercase tracking-wider text-slate-400">
                        Target Production Volume
                      </label>
                      <div className="flex items-center gap-2">
                        <input
                          type="number"
                          min={25}
                          max={10000}
                          value={quantity}
                          onChange={(e) => setQuantity(Math.max(25, Number(e.target.value) || 25))}
                          className="w-28 rounded-lg border border-white/15 bg-[#0B101A] px-3 py-1 text-center font-mono text-sm font-bold text-[#00E5FF] focus:border-[#00E5FF] focus:outline-none"
                        />
                        <span className="text-xs text-slate-400">units</span>
                      </div>
                    </div>
                    <input
                      type="range"
                      min={50}
                      max={2500}
                      step={25}
                      value={Math.min(2500, quantity)}
                      onChange={(e) => setQuantity(Number(e.target.value))}
                      className="mt-3 w-full accent-[#00E5FF]"
                    />
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs font-medium text-slate-300">
                        Full Name *
                      </label>
                      <input
                        required
                        type="text"
                        placeholder="Aarav Sharma"
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        className="w-full rounded-xl border border-white/10 bg-[#070A11] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-[#00E5FF] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-medium text-slate-300">
                        Company / Brand Name
                      </label>
                      <input
                        type="text"
                        placeholder="Printwala Robotics Pvt Ltd"
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                        className="w-full rounded-xl border border-white/10 bg-[#070A11] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-[#00E5FF] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-medium text-slate-300">
                        Work Email *
                      </label>
                      <input
                        required
                        type="email"
                        placeholder="procurement@company.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full rounded-xl border border-white/10 bg-[#070A11] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-[#00E5FF] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-medium text-slate-300">
                        Phone / WhatsApp *
                      </label>
                      <input
                        required
                        type="tel"
                        placeholder="+91 98XXX XXXXX"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full rounded-xl border border-white/10 bg-[#070A11] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-[#00E5FF] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-3">
                    <div>
                      <label className="mb-1.5 block text-xs font-medium text-slate-300">
                        Use Case
                      </label>
                      <select
                        value={projectType}
                        onChange={(e) => setProjectType(e.target.value)}
                        className="w-full rounded-xl border border-white/10 bg-[#070A11] px-3 py-2.5 text-xs text-white focus:border-[#00E5FF] focus:outline-none"
                      >
                        <option>Batch Manufacturing</option>
                        <option>Corporate Gifting / Merchandise</option>
                        <option>Hardware Enclosures</option>
                        <option>Architectural Models</option>
                      </select>
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-medium text-slate-300">
                        Preferred Process
                      </label>
                      <select
                        value={process}
                        onChange={(e) => setProcess(e.target.value)}
                        className="w-full rounded-xl border border-white/10 bg-[#070A11] px-3 py-2.5 text-xs text-white focus:border-[#00E5FF] focus:outline-none"
                      >
                        <option>FDM Production Farm</option>
                        <option>8K SLA Resin Array</option>
                        <option>SLS PA12 Sintered Nylon</option>
                        <option>Recommend Best Process</option>
                      </select>
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-medium text-slate-300">
                        Target Delivery
                      </label>
                      <select
                        value={timeline}
                        onChange={(e) => setTimeline(e.target.value)}
                        className="w-full rounded-xl border border-white/10 bg-[#070A11] px-3 py-2.5 text-xs text-white focus:border-[#00E5FF] focus:outline-none"
                      >
                        <option>Express (3–5 Days)</option>
                        <option>7–10 Business Days</option>
                        <option>2–3 Weeks Flexible</option>
                      </select>
                    </div>
                  </div>

                  {/* Post-Processing Chips */}
                  <div>
                    <label className="mb-2 block text-xs font-medium text-slate-300">
                      Optional Finishing &amp; Value-Add Services
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {POST_PROCESSING_OPTIONS.map((item) => {
                        const selected = finishes.includes(item);
                        return (
                          <button
                            key={item}
                            type="button"
                            onClick={() => toggleFinish(item)}
                            className={`rounded-full border px-3 py-1.5 text-xs font-medium transition ${
                              selected
                                ? 'border-[#00E5FF] bg-[#00E5FF]/15 text-[#67E8F9]'
                                : 'border-white/10 bg-[#070A11] text-slate-400 hover:text-white'
                            }`}
                          >
                            {selected ? '✓ ' : '+ '}
                            {item}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* CAD / Reference File Attachment */}
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs font-medium text-slate-300">
                        Attach CAD / Brief (.STL, .STEP, .ZIP, .PDF)
                      </label>
                      <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-dashed border-white/20 bg-[#070A11] px-3.5 py-2.5 text-xs text-slate-300 transition hover:border-[#00E5FF]">
                        <Paperclip className="h-4 w-4 text-[#00E5FF]" />
                        <span className="truncate">
                          {attachedFiles.length > 0
                            ? attachedFiles.join(', ')
                            : 'Choose files to attach...'}
                        </span>
                        <input
                          type="file"
                          multiple
                          accept=".stl,.step,.stp,.obj,.3mf,.zip,.pdf"
                          className="hidden"
                          onChange={(e) => {
                            const files = Array.from(e.target.files || []).map((f) => f.name);
                            setAttachedFiles(files);
                          }}
                        />
                      </label>
                    </div>

                    <div>
                      <label className="mb-1.5 block text-xs font-medium text-slate-300">
                        Part Specifications / Notes
                      </label>
                      <input
                        type="text"
                        placeholder="Color pantone, tolerances, assembly notes..."
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        className="w-full rounded-xl border border-white/10 bg-[#070A11] px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:border-[#00E5FF] focus:outline-none"
                      />
                    </div>
                  </div>

                  <motion.button
                    type="submit"
                    whileTap={{ scale: 0.98 }}
                    className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#00E5FF] to-[#0284C7] py-4 text-sm font-bold text-slate-950 shadow-xl shadow-[#00E5FF]/20 transition hover:brightness-110"
                  >
                    <Send className="h-4 w-4" />
                    Submit Bulk Manufacturing Inquiry
                  </motion.button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

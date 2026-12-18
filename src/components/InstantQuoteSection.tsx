import { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  UploadCloud,
  Check,
  Grid,
  ShoppingCart,
  Factory,
  Box,
  Sliders,
  Sparkles,
  AlertCircle,
} from 'lucide-react';
import { LAYER_HEIGHTS, MATERIALS, MaterialOption } from '../data/catalog';
import { createShowcaseGeometry, ParsedMeshStats, parseSTLBuffer } from '../utils/stlParser';
import { STLViewerCanvas } from './STLViewerCanvas';

export interface CartItem {
  id: string;
  name: string;
  type: 'Custom 3D Print' | 'Ready Product';
  tech: string;
  material: string;
  colorName: string;
  colorHex: string;
  specs: string;
  unitPriceInr: number;
  quantity: number;
}

interface InstantQuoteSectionProps {
  onAddToCart: (item: CartItem) => void;
  onJumpToBulk: (prefillSummary: string) => void;
  selectedPresetExternal?: string | null;
}

const PRESET_MODELS = [
  { id: 'helical-gear', label: 'Helical Gear' },
  { id: 'voronoi-lamp', label: 'Knot Sculpture' },
  { id: 'drone-bracket', label: 'UAV Bracket' },
  { id: 'enclosure', label: 'IoT Enclosure' },
];

export function InstantQuoteSection({
  onAddToCart,
  onJumpToBulk,
  selectedPresetExternal,
}: InstantQuoteSectionProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [meshStats, setMeshStats] = useState<ParsedMeshStats>(() =>
    createShowcaseGeometry('helical-gear')
  );
  const [activePreset, setActivePreset] = useState<string>('helical-gear');
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [isDraggingFile, setIsDraggingFile] = useState(false);

  const [selectedMaterial, setSelectedMaterial] = useState<MaterialOption>(MATERIALS[0]);
  const [selectedColor, setSelectedColor] = useState(MATERIALS[0].colors[1]);
  const [layerHeightId, setLayerHeightId] = useState('0.16');
  const [infillPct, setInfillPct] = useState(25);
  const [scalePct, setScalePct] = useState(100);
  const [quantity, setQuantity] = useState(1);
  const [wireframe, setWireframe] = useState(false);
  const [addedToast, setAddedToast] = useState(false);

  useEffect(() => {
    if (selectedPresetExternal) {
      setActivePreset(selectedPresetExternal);
      setMeshStats(createShowcaseGeometry(selectedPresetExternal));
      setUploadError(null);
    }
  }, [selectedPresetExternal]);

  const handleMaterialChange = (mat: MaterialOption) => {
    setSelectedMaterial(mat);
    setSelectedColor(mat.colors[0]);
  };

  const handlePresetLoad = (presetId: string) => {
    setActivePreset(presetId);
    setMeshStats(createShowcaseGeometry(presetId));
    setUploadError(null);
  };

  const handleFile = async (file: File) => {
    const ext = file.name.split('.').pop()?.toLowerCase();
    if (ext !== 'stl') {
      setUploadError(
        `Instant browser preview supports .STL files (received .${ext || 'unknown'}). For .STEP, .OBJ, or .3MF, use Bulk Inquiry below for manual DFM quoting!`
      );
      return;
    }

    try {
      const buffer = await file.arrayBuffer();
      const parsed = parseSTLBuffer(buffer, file.name);
      if (parsed.triangleCount === 0) {
        setUploadError('Could not detect mesh triangles inside this STL file.');
        return;
      }
      setActivePreset('custom');
      setMeshStats(parsed);
      setUploadError(null);
    } catch {
      setUploadError('Unable to parse STL file. Please verify the file is valid.');
    }
  };

  const pricing = useMemo(() => {
    const scaleFactor = scalePct / 100;
    const scaledVolume = meshStats.volumeCm3 * Math.pow(scaleFactor, 3);
    const layer = LAYER_HEIGHTS.find((l) => l.id === layerHeightId) || LAYER_HEIGHTS[1];
    const infillFactor = selectedMaterial.tech === 'FDM' ? 0.65 + (infillPct / 100) * 0.55 : 1.0;

    const rawUnit =
      selectedMaterial.baseSetupFee +
      scaledVolume * selectedMaterial.pricePerCm3 * layer.multiplier * infillFactor;

    const smallBatchDiscount = quantity >= 10 ? 0.1 : quantity >= 5 ? 0.05 : 0;
    const unitPriceInr = Math.max(199, Math.round(rawUnit * (1 - smallBatchDiscount)));
    const totalInr = unitPriceInr * quantity;
    const estGrams = Math.max(2, Math.round(scaledVolume * 1.24 * (0.4 + (infillPct / 100) * 0.6)));

    return {
      scaledVolume: scaledVolume.toFixed(1),
      unitPriceInr,
      totalInr,
      estGrams,
      smallBatchDiscount,
    };
  }, [meshStats, scalePct, layerHeightId, infillPct, selectedMaterial, quantity]);

  const handleAddCustomPrint = () => {
    onAddToCart({
      id: `custom-${Date.now()}`,
      name: `Custom Print: ${meshStats.fileName}`,
      type: 'Custom 3D Print',
      tech: selectedMaterial.tech,
      material: selectedMaterial.name,
      colorName: selectedColor.name,
      colorHex: selectedColor.hex,
      specs: `${layerHeightId}mm · ${infillPct}% infill · ${scalePct}% scale (${pricing.estGrams}g)`,
      unitPriceInr: pricing.unitPriceInr,
      quantity,
    });
    setAddedToast(true);
    setTimeout(() => setAddedToast(false), 2200);
  };

  return (
    <section id="quote" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#FF5A1F]">
              <Sliders className="h-3.5 w-3.5" />
              Single Order &amp; Instant 3D Quote
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Upload Your STL. Inspect in 3D. Order Instantly.
            </h2>
          </div>
          <p className="max-w-md text-sm text-slate-400">
            Drop a binary or ASCII <code className="text-[#00E5FF]">.stl</code> file or test with our
            sample parts to calculate live volume, material cost, and 24–48h dispatch pricing.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left 7 Cols: Interactive 3D STL Viewer & Dropzone */}
          <div className="lg:col-span-7">
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setIsDraggingFile(true);
              }}
              onDragLeave={() => setIsDraggingFile(false)}
              onDrop={(e) => {
                e.preventDefault();
                setIsDraggingFile(false);
                const dropped = e.dataTransfer.files?.[0];
                if (dropped) handleFile(dropped);
              }}
              className={`relative overflow-hidden rounded-3xl border transition-colors ${
                isDraggingFile
                  ? 'border-[#00E5FF] bg-[#0E1726]'
                  : 'border-white/10 bg-[#0B101A]'
              }`}
            >
              {/* Top Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-3.5">
                <div className="flex items-center gap-2.5">
                  <Box className="h-4 w-4 text-[#FF5A1F]" />
                  <span className="font-mono text-xs font-medium text-white">
                    {meshStats.fileName}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setWireframe((w) => !w)}
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-medium transition ${
                      wireframe
                        ? 'border-[#00E5FF]/60 bg-[#00E5FF]/15 text-[#67E8F9]'
                        : 'border-white/10 bg-white/5 text-slate-300 hover:bg-white/10'
                    }`}
                  >
                    <Grid className="h-3.5 w-3.5" />
                    Mesh
                  </button>

                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#FF5A1F] px-3 py-1 text-xs font-semibold text-white transition hover:bg-[#ff6d38]"
                  >
                    <UploadCloud className="h-3.5 w-3.5" />
                    Upload .STL
                  </button>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".stl"
                    className="hidden"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) handleFile(f);
                    }}
                  />
                </div>
              </div>

              {/* 3D Canvas */}
              <div className="relative">
                <STLViewerCanvas
                  geometry={meshStats.geometry}
                  colorHex={selectedColor.hex}
                  wireframe={wireframe}
                  scaleFactor={scalePct / 100}
                />

                {/* Drag overlay hint */}
                {isDraggingFile && (
                  <div className="absolute inset-0 flex items-center justify-center bg-[#07090E]/80 backdrop-blur-sm">
                    <div className="rounded-2xl border border-dashed border-[#00E5FF] px-8 py-6 text-center">
                      <UploadCloud className="mx-auto h-8 w-8 text-[#00E5FF]" />
                      <p className="mt-2 font-display text-base font-semibold text-white">
                        Drop your .STL file to slice &amp; quote
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Preset Model Switcher */}
              <div className="flex flex-wrap items-center gap-2 border-t border-white/10 bg-[#090D16] px-5 py-3">
                <span className="mr-1 font-mono text-[11px] uppercase tracking-wider text-slate-500">
                  Sample Parts:
                </span>
                {PRESET_MODELS.map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => handlePresetLoad(preset.id)}
                    className={`rounded-lg px-2.5 py-1 text-xs font-medium transition ${
                      activePreset === preset.id
                        ? 'bg-white/15 text-white ring-1 ring-white/25'
                        : 'text-slate-400 hover:bg-white/5 hover:text-slate-200'
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>

              {/* Geometry Metrics Bar */}
              <div className="grid grid-cols-2 gap-px border-t border-white/10 bg-white/10 sm:grid-cols-4">
                <div className="bg-[#0B101A] px-4 py-3">
                  <span className="block font-mono text-[10px] uppercase text-slate-500">
                    Dimensions (mm)
                  </span>
                  <span className="font-mono text-xs font-semibold text-white">
                    {Math.round((meshStats.dimensionsMm.x * scalePct) / 100)} ×{' '}
                    {Math.round((meshStats.dimensionsMm.z * scalePct) / 100)} ×{' '}
                    {Math.round((meshStats.dimensionsMm.y * scalePct) / 100)}
                  </span>
                </div>
                <div className="bg-[#0B101A] px-4 py-3">
                  <span className="block font-mono text-[10px] uppercase text-slate-500">
                    Mesh Volume
                  </span>
                  <span className="font-mono text-xs font-semibold text-[#00E5FF]">
                    {pricing.scaledVolume} cm³
                  </span>
                </div>
                <div className="bg-[#0B101A] px-4 py-3">
                  <span className="block font-mono text-[10px] uppercase text-slate-500">
                    Triangles
                  </span>
                  <span className="font-mono text-xs font-semibold text-white">
                    {meshStats.triangleCount.toLocaleString()}
                  </span>
                </div>
                <div className="bg-[#0B101A] px-4 py-3">
                  <span className="block font-mono text-[10px] uppercase text-slate-500">
                    Est. Weight
                  </span>
                  <span className="font-mono text-xs font-semibold text-[#FF8B5E]">
                    ~{pricing.estGrams} g
                  </span>
                </div>
              </div>
            </div>

            {uploadError && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-3 flex items-start gap-2.5 rounded-2xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-xs text-amber-200"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                <span>{uploadError}</span>
              </motion.div>
            )}
          </div>

          {/* Right 5 Cols: Print Parameter Customizer & Checkout */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-white/10 bg-[#0B101A] p-6 shadow-xl">
              {/* Material Selection */}
              <div>
                <label className="font-mono text-xs uppercase tracking-wider text-slate-400">
                  1. Technology &amp; Material
                </label>
                <div className="mt-2.5 grid gap-2">
                  {MATERIALS.map((mat) => {
                    const active = selectedMaterial.id === mat.id;
                    return (
                      <button
                        key={mat.id}
                        type="button"
                        onClick={() => handleMaterialChange(mat)}
                        className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-left transition ${
                          active
                            ? 'border-[#FF5A1F] bg-[#FF5A1F]/10'
                            : 'border-white/10 bg-white/[0.02] hover:border-white/20'
                        }`}
                      >
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-semibold text-white">{mat.name}</span>
                            <span className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[10px] text-[#00E5FF]">
                              {mat.tech}
                            </span>
                          </div>
                          <p className="mt-0.5 text-xs text-slate-400">{mat.tagline}</p>
                        </div>
                        <span className="ml-3 shrink-0 font-mono text-xs font-semibold text-slate-300">
                          ₹{mat.pricePerCm3}/cm³
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Color Swatch Picker */}
              <div className="mt-5">
                <div className="flex items-center justify-between">
                  <label className="font-mono text-xs uppercase tracking-wider text-slate-400">
                    2. Filament / Resin Finish
                  </label>
                  <span className="text-xs font-medium text-white">{selectedColor.name}</span>
                </div>
                <div className="mt-2.5 flex flex-wrap gap-2.5">
                  {selectedMaterial.colors.map((c) => {
                    const active = selectedColor.name === c.name;
                    return (
                      <button
                        key={c.name}
                        type="button"
                        onClick={() => setSelectedColor(c)}
                        title={c.name}
                        className={`flex h-9 w-9 items-center justify-center rounded-full border-2 transition-transform ${
                          active ? 'scale-110 border-white shadow-lg' : 'border-white/20 hover:scale-105'
                        }`}
                        style={{ backgroundColor: c.hex }}
                      >
                        {active && <Check className="h-4 w-4 text-white drop-shadow" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Layer Resolution + Sliders */}
              <div className="mt-5 space-y-4">
                <div>
                  <label className="font-mono text-xs uppercase tracking-wider text-slate-400">
                    3. Layer Resolution
                  </label>
                  <div className="mt-2 grid grid-cols-3 gap-2">
                    {LAYER_HEIGHTS.map((layer) => (
                      <button
                        key={layer.id}
                        type="button"
                        onClick={() => setLayerHeightId(layer.id)}
                        className={`rounded-xl border px-2.5 py-2 text-center transition ${
                          layerHeightId === layer.id
                            ? 'border-[#00E5FF] bg-[#00E5FF]/10 text-white'
                            : 'border-white/10 bg-white/[0.02] text-slate-400 hover:text-white'
                        }`}
                      >
                        <div className="font-mono text-xs font-semibold">{layer.id} mm</div>
                        <div className="mt-0.5 text-[10px] text-slate-400">
                          {layer.id === '0.1' ? 'Ultra' : layer.id === '0.16' ? 'Fine' : 'Fast'}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="flex justify-between text-xs">
                      <span className="text-slate-400">Infill Density</span>
                      <span className="font-mono font-semibold text-white">{infillPct}%</span>
                    </div>
                    <input
                      type="range"
                      min={15}
                      max={100}
                      step={5}
                      value={infillPct}
                      onChange={(e) => setInfillPct(Number(e.target.value))}
                      className="mt-2 w-full accent-[#FF5A1F]"
                    />
                  </div>
                  <div>
                    <div className="flex justify-between text-xs">
                      <span className="text-slate-400">Model Scale</span>
                      <span className="font-mono font-semibold text-white">{scalePct}%</span>
                    </div>
                    <input
                      type="range"
                      min={50}
                      max={200}
                      step={10}
                      value={scalePct}
                      onChange={(e) => setScalePct(Number(e.target.value))}
                      className="mt-2 w-full accent-[#00E5FF]"
                    />
                  </div>
                </div>

                {/* Quantity & Total Price Box */}
                <div className="rounded-2xl border border-white/10 bg-[#070A11] p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-xs text-slate-400">Single / Small Batch Qty</span>
                      <div className="mt-1 flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                          className="h-7 w-7 rounded-lg border border-white/15 bg-white/5 text-sm font-bold text-white hover:bg-white/10"
                        >
                          -
                        </button>
                        <span className="w-8 text-center font-mono text-sm font-bold text-white">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => setQuantity((q) => Math.min(25, q + 1))}
                          className="h-7 w-7 rounded-lg border border-white/15 bg-white/5 text-sm font-bold text-white hover:bg-white/10"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    <div className="text-right">
                      <span className="text-xs text-slate-400">
                        Instant Total{' '}
                        {pricing.smallBatchDiscount > 0 && (
                          <span className="text-emerald-400">
                            (-{Math.round(pricing.smallBatchDiscount * 100)}%)
                          </span>
                        )}
                      </span>
                      <div className="font-display text-2xl font-bold text-white">
                        ₹{pricing.totalInr.toLocaleString('en-IN')}
                      </div>
                      <span className="font-mono text-[11px] text-slate-500">
                        ₹{pricing.unitPriceInr.toLocaleString('en-IN')} / unit · Ships in 48h
                      </span>
                    </div>
                  </div>

                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.98 }}
                    onClick={handleAddCustomPrint}
                    className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#FF5A1F] to-[#FF3D00] py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#FF5A1F]/25 transition hover:brightness-110"
                  >
                    {addedToast ? (
                      <>
                        <Sparkles className="h-4 w-4" />
                        Added to Order Cart!
                      </>
                    ) : (
                      <>
                        <ShoppingCart className="h-4 w-4" />
                        Order Single Print · ₹{pricing.totalInr.toLocaleString('en-IN')}
                      </>
                    )}
                  </motion.button>

                  <button
                    type="button"
                    onClick={() =>
                      onJumpToBulk(
                        `Custom STL (${meshStats.fileName}), ${selectedMaterial.name} (${selectedColor.name}), ${pricing.scaledVolume} cm³`
                      )
                    }
                    className="mt-2.5 flex w-full items-center justify-center gap-1.5 rounded-xl border border-[#00E5FF]/25 bg-[#00E5FF]/5 py-2.5 text-xs font-medium text-[#67E8F9] transition hover:bg-[#00E5FF]/15"
                  >
                    <Factory className="h-3.5 w-3.5" />
                    Need 50+ units? Get Bulk Tier Pricing →
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

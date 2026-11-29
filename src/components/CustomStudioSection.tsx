import { useState, useRef, type ChangeEvent } from 'react';
import { Upload, Sparkles, SlidersHorizontal, ArrowUpRight, Check, Loader2, Camera } from 'lucide-react';
import {
  CATALOG_PRODUCTS,
  CUSTOMIZATION_TIERS,
  type Product,
  type YarnMaterial,
} from '../data/catalog';
import type { CartItem, CraftAnalysisResult } from '../types';
import { BotanicalSprig } from './FloralAccents';

interface CustomStudioSectionProps {
  onAddCustomToCart: (item: CartItem) => void;
  onInspectProduct: (product: Product) => void;
}

const PASTEL_SWATCHES = [
  { name: 'Blush Rose', hex: '#E3B0BC' },
  { name: 'Dusty Peony', hex: '#C67B8E' },
  { name: 'Alabaster Cream', hex: '#EFE8DC' },
  { name: 'Muted Sage', hex: '#A5B8A6' },
  { name: 'Chamomile Oat', hex: '#E8D9BE' },
  { name: 'Soft Lavender', hex: '#CFC1D6' },
];

const YARN_OPTIONS: YarnMaterial[] = [
  'Organic Cotton',
  'Merino Wool',
  'Velvet Chenille',
  'Linen-Cotton Blend',
];

export function CustomStudioSection({
  onAddCustomToCart,
  onInspectProduct,
}: CustomStudioSectionProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // AI Scanner state
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [imageBase64, setImageBase64] = useState<string | null>(null);
  const [imageMime, setImageMime] = useState<string>('image/jpeg');
  const [scanNotes, setScanNotes] = useState('');
  const [isScanning, setIsScanning] = useState(false);
  const [scanError, setScanError] = useState<string | null>(null);
  const [analysis, setAnalysis] = useState<CraftAnalysisResult | null>(null);

  // Custom Order Form state
  const [baseProductId, setBaseProductId] = useState<string>(CATALOG_PRODUCTS[0].id);
  const [tierId, setTierId] = useState<'minor' | 'tailored' | 'bespoke'>('tailored');
  const [customizationPct, setCustomizationPct] = useState<number>(55);
  const [selectedMaterial, setSelectedMaterial] = useState<YarnMaterial>('Organic Cotton');
  const [selectedColors, setSelectedColors] = useState<string[]>(['Blush Rose', 'Alabaster Cream']);
  const [customNotes, setCustomNotes] = useState('');
  const [addedBanner, setAddedBanner] = useState(false);

  const selectedBase =
    CATALOG_PRODUCTS.find((p) => p.id === baseProductId) ?? CATALOG_PRODUCTS[0];
  const selectedTier =
    CUSTOMIZATION_TIERS.find((t) => t.id === tierId) ?? CUSTOMIZATION_TIERS[1];

  // Live cost & lead time calculation aligned with server pricing
  const scaleFactor = 1 + (customizationPct / 100) * (selectedTier.multiplier - 1);
  const estimatedPrice = Math.round(selectedBase.price * scaleFactor);
  const estimatedLeadDays = selectedTier.baseLeadDays + (customizationPct >= 75 ? 3 : 0);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setScanError('Please upload a JPG, PNG, or WebP crochet photo.');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setScanError('Please choose an image smaller than 5 MB.');
      return;
    }

    setScanError(null);
    setAnalysis(null);
    setImageMime(file.type || 'image/jpeg');

    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      setPreviewUrl(result);
      setImageBase64(result);
    };
    reader.readAsDataURL(file);
  };

  const handleLoadSampleAndScan = async (sampleUrl: string) => {
    setScanError(null);
    setAnalysis(null);
    setIsScanning(true);

    try {
      const imgResp = await fetch(sampleUrl);
      const blob = await imgResp.blob();
      const reader = new FileReader();
      const base64DataUrl = await new Promise<string>((resolve, reject) => {
        reader.onload = () => resolve(String(reader.result || ''));
        reader.onerror = () => reject(new Error('Failed to read sample image'));
        reader.readAsDataURL(blob);
      });

      setPreviewUrl(base64DataUrl);
      setImageBase64(base64DataUrl);
      setImageMime(blob.type || 'image/jpeg');

      await runAiScan(base64DataUrl, blob.type || 'image/jpeg');
    } catch (err) {
      setIsScanning(false);
      setScanError(err instanceof Error ? err.message : 'Unable to scan sample photo.');
    }
  };

  const runAiScan = async (overrideBase64?: string, overrideMime?: string) => {
    const payloadImage = overrideBase64 ?? imageBase64;
    const payloadMime = overrideMime ?? imageMime;
    if (!payloadImage) {
      setScanError('Upload a reference picture first so our AI can inspect the stitch & yarn.');
      return;
    }

    setIsScanning(true);
    setScanError(null);

    try {
      const resp = await fetch('/api/analyze-craft', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          imageBase64: payloadImage,
          mimeType: payloadMime,
          notes: scanNotes || customNotes,
          customizationPct,
        }),
      });
      const data = await resp.json();
      if (!resp.ok) {
        throw new Error(data.error || 'Could not analyze image.');
      }
      setAnalysis(data as CraftAnalysisResult);
    } catch (err) {
      setScanError(err instanceof Error ? err.message : 'Scan failed. Please try again.');
    } finally {
      setIsScanning(false);
    }
  };

  const applyAiToCustomForm = () => {
    if (!analysis) return;
    setTierId(analysis.recommendedTier);
    const tierObj =
      CUSTOMIZATION_TIERS.find((t) => t.id === analysis.recommendedTier) ?? CUSTOMIZATION_TIERS[1];
    setCustomizationPct(Math.min(100, Math.max(20, tierObj.maxCustomizationPct - 10)));

    if (analysis.similarProductIds.length > 0) {
      setBaseProductId(analysis.similarProductIds[0]);
    }
    const lowerMat = analysis.detectedMaterial.toLowerCase();
    if (lowerMat.includes('merino') || lowerMat.includes('wool')) {
      setSelectedMaterial('Merino Wool');
    } else if (lowerMat.includes('chenille') || lowerMat.includes('velvet')) {
      setSelectedMaterial('Velvet Chenille');
    } else if (lowerMat.includes('linen')) {
      setSelectedMaterial('Linen-Cotton Blend');
    } else {
      setSelectedMaterial('Organic Cotton');
    }

    setCustomNotes(
      `AI Inspiration Match: ${analysis.detectedStyle} (${analysis.detectedMaterial}). Palette: ${analysis.colorPalette.join(', ')}. ${analysis.artisanNotes}`
    );
  };

  const toggleColor = (colorName: string) => {
    setSelectedColors((prev) => {
      if (prev.includes(colorName)) {
        return prev.length > 1 ? prev.filter((c) => c !== colorName) : prev;
      }
      return prev.length >= 3 ? [...prev.slice(1), colorName] : [...prev, colorName];
    });
  };

  const handleTierSelect = (id: 'minor' | 'tailored' | 'bespoke') => {
    setTierId(id);
    const tier = CUSTOMIZATION_TIERS.find((t) => t.id === id);
    if (tier) {
      setCustomizationPct(Math.max(15, tier.maxCustomizationPct - 15));
    }
  };

  const handleAddCustomCommission = () => {
    onAddCustomToCart({
      cartKey: `custom-${baseProductId}-${tierId}-${customizationPct}-${Date.now()}`,
      isCustom: true,
      baseProductId,
      title: `Custom ${selectedBase.name}`,
      category: selectedBase.category,
      unitPrice: estimatedPrice,
      quantity: 1,
      variantLabel: `${selectedTier.label} · ${customizationPct}% customized · ${selectedMaterial}`,
      tierId,
      customizationPct,
      customNotes:
        customNotes.trim() ||
        `Colors: ${selectedColors.join(', ')} · Yarn: ${selectedMaterial}`,
      imageUrl: selectedBase.imageUrl,
      illustrationVariant: selectedBase.illustrationVariant,
    });
    setAddedBanner(true);
    setTimeout(() => setAddedBanner(false), 2600);
  };

  return (
    <section id="custom-studio" className="px-5 sm:px-9 py-14">
      <div className="bg-[#FAD6DE]/35 border border-[#F0DFE3] rounded-3xl p-6 sm:p-10">
        {/* Section Heading */}
        <div className="max-w-2xl mx-auto text-center mb-10">
          <div className="flex items-center justify-center gap-2 text-xs uppercase tracking-[0.14em] text-[#7D3545] mb-2">
            <BotanicalSprig className="w-5 h-5 text-[#C4364E]" />
            <span>Bespoke Crochet Atelier</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#C4364E] text-balance">
            Scan an Inspiration Photo & Tailor Your Piece
          </h2>
          <p className="text-sm sm:text-base text-[#5C444B] mt-3 leading-relaxed">
            Upload any crochet photo to detect yarn fiber, stitch style, and cost calibrated
            against our studio catalog—then choose exactly how much customization you want.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          {/* Left Column: AI Picture Scanner (5 cols) */}
          <div className="lg:col-span-5 bg-[#FDF8F2] border border-[#F0DFE3] rounded-2xl p-6 sm:p-7 space-y-5">
            <div>
              <h3 className="font-display text-2xl font-semibold text-[#2E1F24]">
                01. AI Yarn & Stitch Scanner
              </h3>
              <p className="text-xs text-[#6C555D] mt-1">
                Analyzes stitch pattern, material weight, and catalog-matched pricing.
              </p>
            </div>

            {/* Upload Dropzone */}
            <div
              onClick={() => fileInputRef.current?.click()}
              className="border border-dashed border-[#DCAAB7] hover:border-[#C4364E] bg-[#CDE4F5]/30 rounded-2xl p-5 text-center cursor-pointer transition-colors"
            >
              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleFileChange}
                className="sr-only"
                aria-label="Upload crochet inspiration image"
              />
              {previewUrl ? (
                <div className="space-y-3">
                  <div className="aspect-[4/3] w-full rounded-xl overflow-hidden bg-[#FAD6DE]/40 border border-[#F0DFE3]">
                    <img
                      src={previewUrl}
                      alt="Uploaded crochet reference"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <span className="inline-block text-xs font-medium text-[#C4364E] underline underline-offset-4">
                    Choose a different photo
                  </span>
                </div>
              ) : (
                <div className="py-6 flex flex-col items-center">
                  <div className="w-11 h-11 rounded-full bg-white border border-[#F0DFE3] flex items-center justify-center mb-3">
                    <Upload className="w-5 h-5 text-[#C4364E]" strokeWidth={1.6} />
                  </div>
                  <p className="text-sm font-medium text-[#2E1F24]">
                    Upload inspiration photo
                  </p>
                  <p className="text-xs text-[#6C555D] mt-1">
                    JPG, PNG, or WebP up to 5 MB
                  </p>
                </div>
              )}
            </div>

            {/* Quick sample test buttons */}
            <div className="space-y-2">
              <span className="block text-xs text-[#6B585F]">
                Or try scanning a studio reference instantly:
              </span>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  disabled={isScanning}
                  onClick={() =>
                    handleLoadSampleAndScan(
                      '/assets/aistudio/WhatsApp_Image_2026-11-29_at_12.12.26_AM_8645831f.jpeg'
                    )
                  }
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#EADCE0] bg-[#FDF8F2] hover:bg-[#FAD6DE]/40 text-xs font-medium text-[#2E1F24] transition-colors whitespace-nowrap shrink-0 disabled:opacity-50"
                >
                  <Camera className="w-3.5 h-3.5 text-[#C4364E]" />
                  Scan 5" Replica
                </button>
                <button
                  type="button"
                  disabled={isScanning}
                  onClick={() =>
                    handleLoadSampleAndScan(
                      '/src/assets/images/product_rosebud_tote_1795888905624.jpg'
                    )
                  }
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#EADCE0] bg-[#FDF8F2] hover:bg-[#FAD6DE]/40 text-xs font-medium text-[#2E1F24] transition-colors whitespace-nowrap shrink-0 disabled:opacity-50"
                >
                  <Camera className="w-3.5 h-3.5 text-[#C4364E]" />
                  Scan Floral Tote
                </button>
              </div>
            </div>

            <div>
              <label htmlFor="ai-scan-notes" className="block text-xs font-medium text-[#2D2327] mb-1.5">
                Optional styling note for the scanner
              </label>
              <input
                id="ai-scan-notes"
                type="text"
                value={scanNotes}
                onChange={(e) => setScanNotes(e.target.value)}
                placeholder="e.g. Make it in soft lavender cotton with smaller daisies"
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#EADCE0] bg-[#FDFBFA] text-sm text-[#2D2327] placeholder:text-[#9A878E] focus:outline-none focus:border-[#A64D69]"
              />
            </div>

            <button
              type="button"
              disabled={isScanning || !imageBase64}
              onClick={() => runAiScan()}
              className="w-full py-2.5 px-4 rounded-lg bg-[#2D2327] hover:bg-[#43353B] disabled:bg-[#CBBDC2] text-white text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors"
            >
              {isScanning ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Inspecting stitch & fiber...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  Analyze Material & Cost Estimate
                </>
              )}
            </button>

            {scanError && (
              <div
                role="alert"
                className="p-3.5 rounded-xl bg-[#FDF2F4] border border-[#E5BCC6] text-xs text-[#8A3A53]"
              >
                {scanError}
              </div>
            )}

            {/* AI Result Card */}
            {analysis && (
              <div className="pt-4 border-t border-[#EADCE0] space-y-4">
                <div className="flex items-center justify-between text-xs text-[#6B585F]">
                  <span>Detected via {analysis.providerUsed}</span>
                  <span>Complexity: {analysis.stitchComplexity}</span>
                </div>

                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div className="p-3 rounded-xl bg-[#F9F2F4] border border-[#EADCE0]">
                    <span className="block text-[11px] uppercase tracking-wider text-[#6B585F]">
                      Stitch Style
                    </span>
                    <span className="font-medium text-[#2D2327] mt-0.5 block">
                      {analysis.detectedStyle}
                    </span>
                  </div>
                  <div className="p-3 rounded-xl bg-[#F9F2F4] border border-[#EADCE0]">
                    <span className="block text-[11px] uppercase tracking-wider text-[#6B585F]">
                      Suggested Fiber
                    </span>
                    <span className="font-medium text-[#2D2327] mt-0.5 block">
                      {analysis.detectedMaterial}
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between p-3.5 rounded-xl bg-[#FDFBFA] border border-[#EADCE0]">
                  <div>
                    <span className="block text-xs text-[#6B585F]">Estimated Custom Quote</span>
                    <span className="font-display text-2xl font-semibold text-[#2D2327] tabular-nums">
                      ₹{analysis.estimatedPriceMin} – ₹{analysis.estimatedPriceMax}
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="block text-xs text-[#6B585F]">Craft Time</span>
                    <span className="text-sm font-medium text-[#2D2327] tabular-nums">
                      ~{analysis.estimatedDays} days
                    </span>
                  </div>
                </div>

                <div className="text-xs text-[#4A3B41] leading-relaxed">
                  <span className="font-medium text-[#2D2327]">Palette: </span>
                  {analysis.colorPalette.join(' · ')}
                </div>

                <p className="text-xs text-[#4A3B41] leading-relaxed">{analysis.artisanNotes}</p>

                {/* Similar Catalog Suggestions */}
                {analysis.similarProductIds.length > 0 && (
                  <div className="space-y-2">
                    <span className="block text-xs font-medium text-[#2D2327]">
                      Closest Pink Threads Pieces
                    </span>
                    <div className="space-y-1.5">
                      {analysis.similarProductIds.map((pid) => {
                        const matched = CATALOG_PRODUCTS.find((p) => p.id === pid);
                        if (!matched) return null;
                        return (
                          <button
                            key={pid}
                            type="button"
                            onClick={() => onInspectProduct(matched)}
                            className="w-full flex items-center justify-between px-3 py-2 rounded-lg border border-[#EADCE0] hover:border-[#A64D69] bg-white text-left text-xs transition-colors"
                          >
                            <span className="font-medium text-[#2D2327]">{matched.name}</span>
                            <span className="inline-flex items-center gap-1 text-[#C4364E] tabular-nums">
                              ₹{matched.price}
                              <ArrowUpRight className="w-3.5 h-3.5" />
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                <button
                  type="button"
                  onClick={applyAiToCustomForm}
                  className="w-full py-2.5 px-4 rounded-lg border border-[#A64D69] text-[#A64D69] hover:bg-[#F9F2F4] text-xs font-semibold transition-colors"
                >
                  Apply AI Estimate to Custom Form →
                </button>
              </div>
            )}
          </div>

          {/* Right Column: Customization Degree & Order Builder (7 cols) */}
          <div className="lg:col-span-7 bg-white border border-[#EADCE0] rounded-2xl p-6 sm:p-8 space-y-6">
            <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-[#EADCE0]">
              <div>
                <h3 className="font-display text-2xl font-semibold text-[#2D2327]">
                  02. Choose Your Customization Level
                </h3>
                <p className="text-xs text-[#6B585F] mt-1">
                  Control how closely your piece follows our pattern versus a bespoke design.
                </p>
              </div>
              <div className="text-right">
                <span className="block text-xs text-[#6B585F]">Live Commission Estimate</span>
                <span className="font-display text-3xl font-semibold text-[#C4364E] tabular-nums">
                  ₹{estimatedPrice}
                </span>
              </div>
            </div>

            {/* 3 Customization Tiers */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {CUSTOMIZATION_TIERS.map((tier) => {
                const active = tierId === tier.id;
                return (
                  <button
                    key={tier.id}
                    type="button"
                    onClick={() => handleTierSelect(tier.id)}
                    className={`p-4 rounded-xl border text-left transition-all flex flex-col justify-between ${
                      active
                        ? 'border-[#A64D69] bg-[#F9F2F4]'
                        : 'border-[#EADCE0] bg-[#FDFBFA] hover:border-[#C9A6B1]'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-[#2D2327]">{tier.label}</span>
                        {active && <Check className="w-4 h-4 text-[#A64D69] shrink-0" />}
                      </div>
                      <p className="text-xs text-[#6B585F] mt-1.5 leading-relaxed">
                        {tier.summary}
                      </p>
                    </div>
                    <span className="text-[11px] font-medium text-[#A64D69] mt-3 block tabular-nums">
                      Up to {tier.maxCustomizationPct}% custom · ~{tier.baseLeadDays} days
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Granular Customization Intensity Slider */}
            <div className="p-4 rounded-xl bg-[#FDFBFA] border border-[#EADCE0] space-y-2.5">
              <div className="flex items-center justify-between text-xs">
                <span className="inline-flex items-center gap-1.5 font-medium text-[#2D2327]">
                  <SlidersHorizontal className="w-3.5 h-3.5 text-[#A64D69]" />
                  Customization Depth
                </span>
                <span className="font-semibold text-[#A64D69] tabular-nums">
                  {customizationPct}% Tailored
                </span>
              </div>
              <input
                type="range"
                min={10}
                max={100}
                step={5}
                value={customizationPct}
                onChange={(e) => setCustomizationPct(Number(e.target.value))}
                aria-label="Customization intensity percentage"
                className="w-full accent-[#A64D69] cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-[#6B585F]">
                <span>10% · Subtle colorway swap</span>
                <span>50% · Sizing & floral trim</span>
                <span>100% · Original pattern</span>
              </div>
            </div>

            {/* Base Silhouette & Yarn Fiber */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="base-silhouette"
                  className="block text-xs font-medium text-[#2D2327] mb-1.5"
                >
                  Base Silhouette
                </label>
                <select
                  id="base-silhouette"
                  value={baseProductId}
                  onChange={(e) => setBaseProductId(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#EADCE0] bg-[#FDFBFA] text-sm text-[#2D2327] focus:outline-none focus:border-[#A64D69]"
                >
                  {CATALOG_PRODUCTS.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name} (Base ₹{p.price})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="custom-yarn"
                  className="block text-xs font-medium text-[#2D2327] mb-1.5"
                >
                  Preferred Yarn Fiber
                </label>
                <select
                  id="custom-yarn"
                  value={selectedMaterial}
                  onChange={(e) => setSelectedMaterial(e.target.value as YarnMaterial)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#EADCE0] bg-[#FDFBFA] text-sm text-[#2D2327] focus:outline-none focus:border-[#A64D69]"
                >
                  {YARN_OPTIONS.map((y) => (
                    <option key={y} value={y}>
                      {y}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Pastel Palette Picker */}
            <div>
              <div className="flex items-center justify-between text-xs mb-2">
                <span className="font-medium text-[#2D2327]">
                  Pastel Thread Palette (Select up to 3)
                </span>
                <span className="text-[#6B585F]">{selectedColors.join(', ')}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {PASTEL_SWATCHES.map((swatch) => {
                  const active = selectedColors.includes(swatch.name);
                  return (
                    <button
                      key={swatch.name}
                      type="button"
                      onClick={() => toggleColor(swatch.name)}
                      className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                        active
                          ? 'border-[#A64D69] bg-[#F9F2F4] text-[#2D2327]'
                          : 'border-[#EADCE0] bg-white text-[#6B585F] hover:border-[#C9A6B1]'
                      }`}
                    >
                      <span
                        className="w-3 h-3 rounded-full border border-black/10"
                        style={{ backgroundColor: swatch.hex }}
                      />
                      {swatch.name}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Custom Dimensions & Floral Notes */}
            <div>
              <label
                htmlFor="custom-notes-box"
                className="block text-xs font-medium text-[#2D2327] mb-1.5"
              >
                Dimensions, Floral Motifs & Personalization Notes
              </label>
              <textarea
                id="custom-notes-box"
                rows={3}
                value={customNotes}
                onChange={(e) => setCustomNotes(e.target.value)}
                placeholder="Describe desired strap length, cushion diameter, initials embroidery, or daisy/peony appliqué placement..."
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#EADCE0] bg-[#FDFBFA] text-sm text-[#2D2327] placeholder:text-[#9A878E] focus:outline-none focus:border-[#A64D69]"
              />
            </div>

            {/* Submit Custom Commission */}
            <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="text-xs text-[#6C555D]">
                Estimated crafting time:{' '}
                <strong className="text-[#2E1F24] font-medium tabular-nums">
                  {estimatedLeadDays}–{estimatedLeadDays + 2} business days
                </strong>
              </div>

              <button
                type="button"
                onClick={handleAddCustomCommission}
                className="py-3 px-6 rounded-full bg-[#C4364E] hover:bg-[#A6293F] text-white text-sm font-medium transition-colors whitespace-nowrap shrink-0"
              >
                {addedBanner
                  ? 'Added Custom Piece to Bag'
                  : `Add Custom Piece to Bag — ₹${estimatedPrice}`}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Sparkles } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface BrakingTelemetrySectionProps {
  onFilterTier?: (maxBudget: number) => void;
}

interface TierConfig {
  id: string;
  name: string;
  shortName: string;
  warehousePrice: number;
  streetPrice: number;
  kmLabel: string;
  percentWidth: number;
  costPer1k: string;
  tags: string[];
  recommended?: boolean;
}

const TIERS: TierConfig[] = [
  {
    id: 'economica',
    name: 'Gama Económica',
    shortName: 'Gama Económica',
    warehousePrice: 58,
    streetPrice: 75,
    kmLabel: '45.000 km',
    percentWidth: 56,
    costPer1k: '$1.28 / 1.000 km',
    tags: ['Uso Urbano', 'Ahorro Inicial'],
  },
  {
    id: 'touring',
    name: 'Gama Touring',
    shortName: 'Gama Touring',
    warehousePrice: 78,
    streetPrice: 102,
    kmLabel: '65.000 km',
    percentWidth: 81,
    costPer1k: '$1.20 / 1.000 km',
    tags: ['Ciudad y Autopista', 'Silencioso'],
    recommended: true,
  },
  {
    id: 'premium',
    name: 'Gama Premium',
    shortName: 'Gama Premium',
    warehousePrice: 115,
    streetPrice: 148,
    kmLabel: '75.000 km',
    percentWidth: 94,
    costPer1k: '$1.53 / 1.000 km',
    tags: ['Alto Desempeño', 'Máximo Agarre'],
  },
];

export const BrakingTelemetrySection: React.FC<BrakingTelemetrySectionProps> = ({
  onFilterTier,
}) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const lineRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [packSize, setPackSize] = useState<2 | 4>(4);
  const [selectedId, setSelectedId] = useState<string>('touring');

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (!sectionRef.current) return;

      TIERS.forEach((tier, idx) => {
        const line = lineRefs.current[idx];
        if (!line) return;
        gsap.fromTo(
          line,
          { scaleX: 0 },
          {
            scaleX: tier.percentWidth / 100,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 78%',
              end: 'bottom 55%',
              scrub: 0.5,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const selectedTier = TIERS.find((t) => t.id === selectedId) || TIERS[1];
  const selectedSavings = (selectedTier.streetPrice - selectedTier.warehousePrice) * packSize;

  return (
    <section
      ref={sectionRef}
      className="mx-auto max-w-7xl px-3 py-12 sm:px-6 lg:py-16 xl:pl-16"
    >
      <div className="rounded-3xl glass-card p-6 sm:p-8 lg:p-10">
        {/* Header + Pack Toggle */}
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#0047FF]/25 bg-[#F0F9FF] px-3 py-1 font-mono-tech text-[10px] font-bold uppercase tracking-widest text-[#0047FF]">
              RENDIMIENTO Y DURABILIDAD • PRECIO DE GALPÓN
            </span>
            <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#0F1115] sm:text-3xl">
              Tu inversión medida en kilómetros reales.
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-[#475569] sm:text-sm">
              Compara la vida útil estimada y el costo por cada 1.000 km recorridos de nuestras gamas
              disponibles en inventario.
            </p>
          </div>

          {/* 2 vs 4 Tires Pill Toggle */}
          <div className="inline-flex self-start rounded-xl border border-[#CBD5E1] bg-[#F1F5F9] p-1 lg:self-end shrink-0">
            <button
              type="button"
              onClick={() => setPackSize(2)}
              className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                packSize === 2
                  ? 'bg-white text-[#0F1115] shadow-xs'
                  : 'text-[#475569] hover:text-[#0F1115]'
              }`}
            >
              Juego de 2 cauchos
            </button>
            <button
              type="button"
              onClick={() => setPackSize(4)}
              className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                packSize === 4
                  ? 'bg-[#0047FF] text-white shadow-xs'
                  : 'text-[#475569] hover:text-[#0F1115]'
              }`}
            >
              Juego de 4 cauchos (Ahorro Máximo)
            </button>
          </div>
        </div>

        {/* 3 Interactive Vertical Glassmorphism Cards */}
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
          {TIERS.map((tier, idx) => {
            const isSelected = selectedId === tier.id;
            const totalWarehouse = tier.warehousePrice * packSize;
            const savings = (tier.streetPrice - tier.warehousePrice) * packSize;

            return (
              <div
                key={tier.id}
                onClick={() => setSelectedId(tier.id)}
                className={`relative flex flex-col justify-between rounded-2xl p-6 transition-all duration-200 cursor-pointer ${
                  isSelected
                    ? 'border-2 border-[#0047FF] bg-white/90 shadow-[0_16px_36px_-12px_rgba(0,71,255,0.18)]'
                    : tier.recommended
                    ? 'border border-[#0047FF]/40 bg-white/75 hover:bg-white/90'
                    : 'border border-white/90 bg-white/65 hover:bg-white/85'
                }`}
              >
                <div>
                  {/* Top Recommended Badge */}
                  <div className="mb-3 min-h-[22px]">
                    {tier.recommended ? (
                      <span className="inline-block rounded-md bg-[#0047FF]/10 px-2.5 py-0.5 font-mono-tech text-[10px] font-bold uppercase tracking-wider text-[#0047FF]">
                        MEJOR RELACIÓN PRECIO / KM
                      </span>
                    ) : (
                      <span className="inline-block font-mono-tech text-[10px] font-semibold uppercase tracking-wider text-[#475569]">
                        OPCIÓN DE INVENTARIO
                      </span>
                    )}
                  </div>

                  {/* Clean Header */}
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-display text-lg font-bold text-[#0F1115]">{tier.name}</h3>
                    <span className="shrink-0 rounded-md border border-[#CBD5E1] bg-[#F1F5F9] px-2 py-0.5 font-mono-tech text-[10px] font-semibold text-[#1E293B]">
                      {tier.costPer1k}
                    </span>
                  </div>

                  {/* Hero Price */}
                  <div className="mt-5">
                    <div className="flex items-baseline gap-2.5">
                      <span className="font-mono-tech text-4xl font-bold tracking-tight text-[#0F1115]">
                        ${tier.warehousePrice}
                      </span>
                      <span className="font-mono-tech text-sm text-[#475569] line-through">
                        ${tier.streetPrice}
                      </span>
                      <span className="text-xs font-medium text-[#475569]">c/u</span>
                    </div>
                    <p className="mt-1.5 font-mono-tech text-xs font-semibold text-[#059669] transition-all">
                      Total {packSize} cauchos: ${totalWarehouse} • Ahorras ${savings}
                    </p>
                  </div>
                </div>

                {/* Fine Telemetry Life-Expectancy Line */}
                <div className="mt-6 space-y-3 border-t border-slate-900/10 pt-4">
                  <div className="flex items-center justify-between font-mono-tech text-[11px]">
                    <span className="text-[#475569]">Vida útil estimada</span>
                    <span className="font-bold text-[#0F1115]">{tier.kmLabel}</span>
                  </div>

                  <div className="relative h-1.5 w-full overflow-hidden rounded-full bg-slate-900/10">
                    <div
                      ref={(el) => {
                        lineRefs.current[idx] = el;
                      }}
                      className={`h-full w-full origin-left rounded-full ${
                        tier.recommended || isSelected ? 'bg-[#0047FF]' : 'bg-[#1E293B]'
                      }`}
                    />
                  </div>

                  {/* 2 Short Ideal-Use Tags */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {tier.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md bg-[#F1F5F9] px-2 py-0.5 font-mono-tech text-[10px] font-medium text-[#475569]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Direct Action Strip */}
        <div className="mt-7 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#CBD5E1] bg-white/75 p-4 backdrop-blur-md sm:flex-row sm:items-center sm:px-6">
          <div className="flex items-center gap-2.5 text-sm font-medium text-[#1E293B]">
            <Sparkles className="h-4 w-4 shrink-0 text-[#0047FF]" />
            <span>
              Con la <strong className="text-[#0F1115]">{selectedTier.shortName}</strong> ahorras{' '}
              <strong className="font-mono-tech text-[#0047FF]">${selectedSavings}</strong> frente
              al precio promedio en calle
            </span>
          </div>

          <button
            type="button"
            onClick={() => {
              const budgetMap: Record<string, number> = {
                economica: 75,
                touring: 105,
                premium: 200,
              };
              onFilterTier?.(budgetMap[selectedTier.id] ?? 190);
            }}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-[#0047FF] px-4 py-2.5 text-xs font-bold text-white shadow-sm transition-colors hover:bg-[#003ce0] cursor-pointer"
          >
            Filtrar esta gama en el buscador
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </section>
  );
};

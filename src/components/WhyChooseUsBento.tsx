import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CalendarCheck2, BadgeDollarSign, MessageCircle, Check, X } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export const WhyChooseUsBento: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const [mode, setMode] = useState<'galpon' | 'tradicional'>('galpon');

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (headingRef.current) {
        gsap.fromTo(
          headingRef.current,
          { yPercent: 100 },
          {
            yPercent: 0,
            duration: 0.75,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: headingRef.current,
              start: 'top 88%',
              once: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const comparisonRows = [
    {
      label: 'Precio por caucho',
      tradicional: 'Intermediarios (+25% recargo)',
      galpon: 'Precio Directo de Importador',
    },
    {
      label: 'Disponibilidad',
      tradicional: '"Te lo traigo mañana"',
      galpon: 'Stock Físico Verificado en Galpón',
    },
    {
      label: 'Instalación',
      tradicional: 'Obligado a ir a un solo local',
      galpon: 'Retiro Directo o Despacho en 45 min a 12 Talleres Aliados',
    },
  ];

  const pillars = [
    {
      icon: CalendarCheck2,
      title: 'Fecha de Fabricación (DOT) Reciente',
      desc: 'Solo comercializamos lotes frescos certificados de fábrica, nunca cauchos vencidos de almacén.',
    },
    {
      icon: BadgeDollarSign,
      title: 'Precios Cerrados y Transparentes',
      desc: 'Sabes exactamente cuánto cuesta el caucho solo o con válvula, montaje y balanceo incluido antes de salir de tu casa.',
    },
    {
      icon: MessageCircle,
      title: 'Atención Directa por WhatsApp en Minutos',
      desc: 'Asesoría técnica real para confirmar la medida exacta de tu vehículo y apartar tu juego sin esperar en cola.',
    },
  ];

  return (
    <section
      id="por-que-elegirnos"
      ref={sectionRef}
      className="mx-auto max-w-7xl px-3 py-14 sm:px-6 lg:py-16 xl:pl-16"
    >
      <div className="mb-10 max-w-2xl">
        <span className="inline-flex items-center gap-2 rounded-full glass-pill px-3 py-1 font-mono-tech text-[11px] font-semibold uppercase tracking-widest text-[#0047FF]">
          POR QUÉ ELEGIRNOS
        </span>
        <div className="mt-3 overflow-hidden">
          <h2
            ref={headingRef}
            className="font-display text-3xl font-bold tracking-tight text-[#0F1115] sm:text-4xl"
          >
            La diferencia entre comprar a ciegas o directo al importador
          </h2>
        </div>
      </div>

      {/* 2 Asymmetric Blocks */}
      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
        {/* Left Block: Interactive Comparison Toggle */}
        <div className="rounded-2xl glass-card p-6 lg:col-span-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <h3 className="font-display text-lg font-bold text-[#0F1115]">
              Comparativa Real de Compra
            </h3>

            {/* Interactive Toggle */}
            <div className="inline-flex rounded-xl border border-[#CBD5E1] bg-[#F1F5F9] p-1">
              <button
                type="button"
                onClick={() => setMode('tradicional')}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  mode === 'tradicional'
                    ? 'bg-white text-[#1E293B] shadow-xs'
                    : 'text-[#475569] hover:text-[#1E293B]'
                }`}
              >
                Cauchera Tradicional
              </button>
              <button
                type="button"
                onClick={() => setMode('galpon')}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  mode === 'galpon'
                    ? 'bg-[#0047FF] text-white shadow-xs'
                    : 'text-[#475569] hover:text-[#1E293B]'
                }`}
              >
                Nuestro Galpón Directo
              </button>
            </div>
          </div>

          <div className="mt-6 space-y-3">
            {comparisonRows.map((row) => {
              const isGalpon = mode === 'galpon';
              return (
                <div
                  key={row.label}
                  className={`rounded-xl border p-4 transition-all duration-300 ${
                    isGalpon
                      ? 'border-[#0047FF]/25 bg-[#F0F9FF]/70'
                      : 'border-slate-900/10 bg-white/60'
                  }`}
                >
                  <span className="font-mono-tech text-[10px] font-semibold uppercase tracking-wider text-[#475569]">
                    {row.label}
                  </span>
                  <div className="mt-1.5 flex items-start gap-2.5">
                    {isGalpon ? (
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#059669]" />
                    ) : (
                      <X className="mt-0.5 h-4 w-4 shrink-0 text-rose-500" />
                    )}
                    <p
                      className={`text-sm font-semibold ${
                        isGalpon ? 'text-[#0F1115]' : 'text-[#475569]'
                      }`}
                    >
                      {isGalpon ? row.galpon : row.tradicional}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Block: 3 Pillars of Real Guarantee (Clean Editorial List) */}
        <div className="lg:col-span-6">
          <div className="divide-y divide-slate-900/10 border-t border-b border-slate-900/10">
            {pillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="group flex items-start gap-4 py-6 transition-colors hover:bg-white/40 px-3 -mx-3 rounded-xl"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#CBD5E1] bg-white/80 text-[#0047FF] transition-colors group-hover:border-[#0047FF]/40 group-hover:bg-[#F0F9FF]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-base font-bold text-[#0F1115] sm:text-lg">
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                      {pillar.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

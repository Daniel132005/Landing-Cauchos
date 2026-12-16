import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { TireType } from '../data/tiresData';

gsap.registerPlugin(ScrollTrigger);

interface HorizontalTireShowcaseProps {
  onSelectCategory: (category: TireType) => void;
}

const GAMAS: {
  num: string;
  title: string;
  category: TireType;
  desc: string;
  specs: string[];
  treadType: 'urbano' | '4x4' | 'sport' | 'carga';
}[] = [
  {
    num: '01',
    title: 'Urbano / Touring',
    category: 'Urbano',
    desc: 'Enfoque en silencio de rodadura, ahorro de combustible y durabilidad superior para ciudad y autopista.',
    specs: ['60.000+ km', 'Bajo ruido 68 dB', 'R15 – R17'],
    treadType: 'urbano',
  },
  {
    num: '02',
    title: 'All-Terrain 4×4',
    category: 'All-Terrain 4x4',
    desc: 'Bloques reforzados para barro, ripio y autopista sin perder confort ni estabilidad direccional.',
    specs: ['Flanco 3-Ply', 'Tracción Mixta', 'R16 – R20'],
    treadType: '4x4',
  },
  {
    num: '03',
    title: 'Deportivo / UHP',
    category: 'Deportivo / Pista',
    desc: 'Compuesto de alto agarre en curva, respuesta milimétrica de dirección y evacuación rápida de agua.',
    specs: ['Índice Y (300 km/h)', 'Asimétrico UHP', 'R17 – R20'],
    treadType: 'sport',
  },
  {
    num: '04',
    title: 'Carga Pesada / Transporte',
    category: 'Carga Pesada',
    desc: 'Carcasa multicapa de alta resistencia diseñada para trabajo continuo, flotas y máximo kilometraje.',
    specs: ['10–14 Lonas', 'Alta Carga 126M', 'R16 – R17.5'],
    treadType: 'carga',
  },
];

const TreadPatternSVG: React.FC<{ type: 'urbano' | '4x4' | 'sport' | 'carga' }> = ({ type }) => {
  return (
    <svg
      width="88"
      height="56"
      viewBox="0 0 88 56"
      fill="none"
      className="shrink-0 opacity-80"
      aria-hidden="true"
    >
      <rect x="1" y="1" width="86" height="54" rx="10" stroke="#CBD5E1" strokeWidth="1.2" fill="#F8FAFC" />
      {type === 'urbano' && (
        <>
          <line x1="24" y1="8" x2="24" y2="48" stroke="#0047FF" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="44" y1="8" x2="44" y2="48" stroke="#0F1115" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="64" y1="8" x2="64" y2="48" stroke="#0047FF" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M12 16 L24 22 M12 32 L24 38 M76 16 L64 22 M76 32 L64 38" stroke="#94A3B8" strokeWidth="1.8" strokeLinecap="round" />
        </>
      )}
      {type === '4x4' && (
        <>
          <rect x="14" y="10" width="14" height="10" rx="2" fill="#0F1115" />
          <rect x="14" y="26" width="14" height="10" rx="2" fill="#0047FF" />
          <rect x="37" y="16" width="14" height="10" rx="2" fill="#0047FF" />
          <rect x="37" y="34" width="14" height="10" rx="2" fill="#0F1115" />
          <rect x="60" y="10" width="14" height="10" rx="2" fill="#0F1115" />
          <rect x="60" y="26" width="14" height="10" rx="2" fill="#0047FF" />
        </>
      )}
      {type === 'sport' && (
        <>
          <path d="M14 12 L44 28 L74 12" stroke="#0047FF" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M14 26 L44 42 L74 26" stroke="#0F1115" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="44" y1="8" x2="44" y2="48" stroke="#0047FF" strokeWidth="1.5" strokeDasharray="3 3" />
        </>
      )}
      {type === 'carga' && (
        <>
          <line x1="20" y1="8" x2="20" y2="48" stroke="#0F1115" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="36" y1="8" x2="36" y2="48" stroke="#0047FF" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="52" y1="8" x2="52" y2="48" stroke="#0047FF" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="68" y1="8" x2="68" y2="48" stroke="#0F1115" strokeWidth="3.5" strokeLinecap="round" />
        </>
      )}
    </svg>
  );
};

export const HorizontalTireShowcase: React.FC<HorizontalTireShowcaseProps> = ({
  onSelectCategory,
}) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const slideTrack = (direction: 'left' | 'right') => {
    if (!trackRef.current) return;
    if (window.innerWidth < 768) {
      trackRef.current.scrollBy({
        left: direction === 'left' ? -300 : 300,
        behavior: 'smooth',
      });
      return;
    }
    gsap.to(trackRef.current, {
      xPercent: direction === 'left' ? 0 : -18,
      x: 0,
      duration: 0.45,
      ease: 'power2.out',
      overwrite: 'auto',
    });
  };

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(min-width: 768px)', () => {
      if (!sectionRef.current || !trackRef.current) return;
      gsap.fromTo(
        trackRef.current,
        { xPercent: 0 },
        {
          xPercent: -14,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
            end: 'bottom 25%',
            scrub: 1,
          },
        }
      );
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative mx-auto max-w-7xl overflow-hidden px-3 py-12 sm:px-6 lg:py-14 xl:pl-16"
    >
      <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full glass-pill px-3 py-1 font-mono-tech text-[11px] font-semibold uppercase tracking-widest text-[#0047FF]">
            ESCAPARATE DE GAMAS
          </span>
          <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#0F1115] sm:text-3xl">
            Ingeniería específica para cada tipo de ruta
          </h2>
        </div>
        <div className="flex items-center gap-3">
          <span className="hidden font-mono-tech text-xs text-[#475569] sm:inline">
            Desliza o usa las flechas
          </span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => slideTrack('left')}
              aria-label="Desplazar a la izquierda"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#CBD5E1] bg-white/85 text-[#1E293B] shadow-xs transition-colors hover:border-[#0047FF] hover:text-[#0047FF] cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => slideTrack('right')}
              aria-label="Desplazar a la derecha"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#CBD5E1] bg-white/85 text-[#1E293B] shadow-xs transition-colors hover:border-[#0047FF] hover:text-[#0047FF] cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Inner clip container so cards never overlap the left TelemetryRuler */}
      <div className="overflow-hidden">
        {/* Desktop: GSAP Scrubbing Horizontal Track | Mobile: Touch Snap Carousel */}
        <div
          ref={trackRef}
          className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 md:w-max md:overflow-visible md:pb-0 gpu-accelerated"
        >
        {GAMAS.map((gama) => (
          <div
            key={gama.num}
            className="w-[85vw] shrink-0 snap-center rounded-2xl glass-card p-6 transition-colors hover:border-[#0047FF]/35 md:w-[340px] lg:w-[360px]"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="font-mono-tech text-xs font-bold text-[#0047FF]">
                  {gama.num}
                </span>
                <h3 className="mt-1 font-display text-xl font-bold text-[#0F1115]">
                  {gama.title}
                </h3>
              </div>
              <TreadPatternSVG type={gama.treadType} />
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[#475569]">{gama.desc}</p>

            <div className="mt-5 flex flex-wrap gap-2">
              {gama.specs.map((spec) => (
                <span
                  key={spec}
                  className="rounded-md border border-[#CBD5E1] bg-[#F1F5F9] px-2.5 py-1 font-mono-tech text-[11px] font-semibold text-[#1E293B]"
                >
                  {spec}
                </span>
              ))}
            </div>

            <button
              type="button"
              onClick={() => onSelectCategory(gama.category)}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0047FF] px-4 py-2.5 text-xs font-bold text-white shadow-sm transition-colors hover:bg-[#003ce0] cursor-pointer"
            >
              Filtrar esta gama
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>
        ))}
        </div>
      </div>
    </section>
  );
};

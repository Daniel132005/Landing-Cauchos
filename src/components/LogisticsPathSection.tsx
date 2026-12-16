import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const NODES = [
  {
    num: '01',
    title: 'IMPORTACIÓN DIRECTA',
    desc: 'Lotes frescos con fecha DOT reciente sin intermediarios.',
  },
  {
    num: '02',
    title: 'GALPÓN CENTRAL',
    desc: 'Almacenamiento climatizado e inventario verificado en tiempo real.',
  },
  {
    num: '03',
    title: 'ASIGNACIÓN GPS',
    desc: 'Seleccionas retiro directo o el taller aliado más cercano a tu ruta.',
  },
  {
    num: '04',
    title: 'ENTREGA EN 45 MIN',
    desc: 'Despacho express y montaje garantizado.',
  },
];

export const LogisticsPathSection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGLineElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (pathRef.current && sectionRef.current) {
        const length = pathRef.current.getTotalLength();
        gsap.set(pathRef.current, {
          strokeDasharray: length,
          strokeDashoffset: length,
        });
        gsap.to(pathRef.current, {
          strokeDashoffset: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
            end: 'bottom 55%',
            scrub: 0.6,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="mx-auto max-w-7xl px-3 py-12 sm:px-6 lg:py-14 xl:pl-16"
    >
      <div className="mb-8">
        <span className="inline-flex items-center gap-2 rounded-full glass-pill px-3 py-1 font-mono-tech text-[11px] font-semibold uppercase tracking-widest text-[#0047FF]">
          TRAZADO LOGÍSTICO DIRECTO
        </span>
        <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#0F1115] sm:text-3xl">
          Del contenedor a tu vehículo en 4 pasos
        </h2>
      </div>

      <div className="relative">
        {/* Continuous SVG Path Drawing on Desktop */}
        <svg
          className="pointer-events-none absolute left-0 top-6 hidden h-4 w-full lg:block"
          viewBox="0 0 1000 16"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <line
            x1="40"
            y1="8"
            x2="960"
            y2="8"
            stroke="#CBD5E1"
            strokeWidth="2"
            strokeDasharray="6 6"
          />
          <line
            ref={pathRef}
            x1="40"
            y1="8"
            x2="960"
            y2="8"
            stroke="#0047FF"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {NODES.map((node) => (
            <div key={node.num} className="relative rounded-2xl glass-card p-5">
              <div className="relative z-10 mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-[#0047FF] font-mono-tech text-xs font-bold text-white shadow-sm">
                {node.num}
              </div>
              <h3 className="font-mono-tech text-xs font-bold tracking-wider text-[#0F1115]">
                {node.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#475569] sm:text-sm">
                {node.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

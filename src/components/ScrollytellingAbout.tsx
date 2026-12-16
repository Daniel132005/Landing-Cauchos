import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Radar, GitCompare, Navigation2 } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface CounterProps {
  target: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  triggered: boolean;
}

const AnimatedCounter: React.FC<CounterProps> = ({
  target,
  prefix = '',
  suffix = '',
  decimals = 0,
  triggered,
}) => {
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!triggered) return;
    const obj = { current: 0 };
    const tween = gsap.to(obj, {
      current: target,
      duration: 1.4,
      ease: 'power3.out',
      onUpdate: () => setVal(obj.current),
    });
    return () => {
      tween.kill();
    };
  }, [triggered, target]);

  return (
    <div className="overflow-hidden">
      <span
        className={`block font-mono-tech text-3xl font-bold text-white transition-transform duration-700 ease-out sm:text-4xl ${
          triggered ? 'translate-y-0' : 'translate-y-full'
        }`}
      >
        {prefix}
        {decimals > 0 ? val.toFixed(decimals) : Math.round(val)}
        {suffix}
      </span>
    </div>
  );
};

export const ScrollytellingAbout: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const tireRef = useRef<HTMLDivElement>(null);
  const treadLayerRef = useRef<SVGGElement>(null);
  const sidewallLayerRef = useRef<SVGGElement>(null);
  const rimLayerRef = useRef<SVGGElement>(null);
  const metricsRef = useRef<HTMLDivElement>(null);
  const marqueeRef = useRef<HTMLDivElement>(null);
  const [metricsTriggered, setMetricsTriggered] = useState(false);
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Clip-path / overflow-hidden typographic reveal for heading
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

      // Tire descent, rotation, and exploded-view layer separation
      if (sectionRef.current && tireRef.current) {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            end: 'bottom 65%',
            scrub: 0.7,
            onUpdate: (self) => {
              const p = self.progress;
              if (p < 0.33) setActiveStep(0);
              else if (p < 0.66) setActiveStep(1);
              else setActiveStep(2);
            },
          },
        });

        tl.fromTo(
          tireRef.current,
          { y: -24, rotate: -20, scale: 0.94 },
          { y: 40, rotate: 160, scale: 1, ease: 'none' },
          0
        );

        // Subtle concentric radial pulse on dimension ring while rotating cleanly
        if (treadLayerRef.current && sidewallLayerRef.current && rimLayerRef.current) {
          tl.to(
            treadLayerRef.current,
            { scale: 1.03, transformOrigin: '150px 150px', duration: 0.45, ease: 'power1.inOut' },
            0.1
          ).to(
            treadLayerRef.current,
            { scale: 1, transformOrigin: '150px 150px', duration: 0.45, ease: 'power1.inOut' },
            0.55
          );
        }
      }

      if (metricsRef.current) {
        ScrollTrigger.create({
          trigger: metricsRef.current,
          start: 'top 85%',
          once: true,
          onEnter: () => setMetricsTriggered(true),
        });
      }

      if (marqueeRef.current) {
        gsap.fromTo(
          marqueeRef.current,
          { xPercent: 0 },
          {
            xPercent: -25,
            ease: 'none',
            scrollTrigger: {
              trigger: marqueeRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.6,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const steps = [
    {
      num: '01',
      icon: Radar,
      title: 'Detectamos tu ubicación y medida exacta',
      desc: 'Geolocalización GPS de precisión y selector técnico por Ancho / Perfil / Rin.',
    },
    {
      num: '02',
      icon: GitCompare,
      title: 'Comparamos precio real, distancia y montaje',
      desc: 'Algoritmo de costo total: caucho + válvula + montaje + distancia en km.',
    },
    {
      num: '03',
      icon: Navigation2,
      title: 'Apartas sin sobreprecios y vas directo',
      desc: 'Confirmación inmediata por WhatsApp y ruta GPS directa al galpón o taller.',
    },
  ];

  return (
    <section
      id="quienes-somos"
      ref={sectionRef}
      className="relative mx-auto mt-24 max-w-7xl border-t border-slate-900/10 px-3 pt-12 pb-12 sm:px-6 lg:pb-16 xl:pl-16"
    >
      {/* Asymmetric 2-Column Layout */}
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
        {/* Left Column: Narrative + 3 Sequential Steps */}
        <div className="space-y-8 lg:col-span-6">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full glass-pill px-3 py-1 font-mono-tech text-[11px] font-semibold uppercase tracking-widest text-[#0047FF]">
              TELEMETRÍA AUTOMOTRIZ
            </span>
            <div className="mt-4 overflow-hidden">
              <h2
                ref={headingRef}
                className="font-display text-3xl font-bold tracking-tight text-[#0F1115] sm:text-4xl"
              >
                ¿Quiénes Somos y Qué Hacemos?
              </h2>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[#475569] sm:text-base">
              Importamos y almacenamos directamente en nuestros galpones en Caracas, eliminando
              intermediarios para ofrecerte precio de mayorista con retiro inmediato o despacho
              express a más de 12 puntos de montaje en toda la ciudad.
            </p>
          </div>

          <div id="como-funciona" className="space-y-4">
            {steps.map((step, idx) => {
              const Icon = step.icon;
              const isActive = activeStep === idx;
              return (
                <div
                  key={step.num}
                  className={`flex items-start gap-4 rounded-2xl glass-card p-4 transition-all duration-300 ${
                    isActive
                      ? 'border-[#0047FF]/50 ring-2 ring-[#0047FF]/15'
                      : 'opacity-80 hover:opacity-100'
                  }`}
                >
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-colors ${
                      isActive
                        ? 'border-[#0047FF] bg-[#0047FF] text-white'
                        : 'border-[#0047FF]/25 bg-[#0047FF]/10 text-[#0047FF]'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono-tech text-xs font-bold text-[#0047FF]">
                        {step.num}
                      </span>
                      <h3 className="font-display text-sm font-bold text-[#0F1115] sm:text-base">
                        {step.title}
                      </h3>
                    </div>
                    <p className="mt-1 text-xs text-[#475569] sm:text-sm">{step.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Exploded-View Engineering Catalog SVG Tire */}
        <div className="relative flex min-h-[380px] items-center justify-center lg:col-span-6">
          <div className="pointer-events-none absolute h-72 w-72 rounded-full bg-[#0047FF]/10 blur-[90px]" />

          {/* Telemetry Callout Lines */}
          <div className="pointer-events-none absolute left-2 top-8 z-20 rounded-xl glass-pill px-3 py-1.5 sm:left-6">
            <span className="block font-mono-tech text-[9px] font-semibold text-[#475569]">
              PROFUNDIDAD BANDA
            </span>
            <span className="font-mono-tech text-xs font-bold text-[#0047FF]">
              8.2 mm • ÓPTIMA
            </span>
          </div>

          <div className="pointer-events-none absolute right-2 top-1/3 z-20 rounded-xl glass-pill px-3 py-1.5 sm:right-4">
            <span className="block font-mono-tech text-[9px] font-semibold text-[#475569]">
              ÍNDICE DE CARGA
            </span>
            <span className="font-mono-tech text-xs font-bold text-[#0F1115]">91V (615 kg)</span>
          </div>

          <div className="pointer-events-none absolute left-4 bottom-10 z-20 rounded-xl glass-pill px-3 py-1.5 sm:left-10">
            <span className="block font-mono-tech text-[9px] font-semibold text-[#475569]">
              TEMP. COMPUESTO
            </span>
            <span className="font-mono-tech text-xs font-bold text-[#059669]">
              42°C • ESTABLE
            </span>
          </div>

          {/* Animated Technical Tire SVG with Exploded Layers */}
          <div ref={tireRef} className="relative z-10 gpu-accelerated">
            <svg
              width="290"
              height="290"
              viewBox="0 0 300 300"
              fill="none"
              className="drop-shadow-[0_24px_40px_rgba(15,23,42,0.22)] sm:h-[330px] sm:w-[330px]"
            >
              {/* Layer 1: Outer Tread & Dimension Ring */}
              <g ref={treadLayerRef}>
                <circle
                  cx="150"
                  cy="150"
                  r="146"
                  stroke="#0047FF"
                  strokeWidth="1.5"
                  strokeDasharray="10 8"
                  opacity="0.85"
                />
                <circle cx="150" cy="150" r="132" stroke="#1E2229" strokeWidth="28" />
                <circle
                  cx="150"
                  cy="150"
                  r="132"
                  stroke="#333945"
                  strokeWidth="22"
                  strokeDasharray="14 6"
                />
              </g>

              {/* Layer 2: Sidewall */}
              <g ref={sidewallLayerRef}>
                <circle cx="150" cy="150" r="110" stroke="#14181F" strokeWidth="14" />
              </g>

              {/* Layer 3: Brushed Metallic Rim + Caliper */}
              <g ref={rimLayerRef}>
                <circle cx="150" cy="150" r="88" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="4" />
                <circle cx="150" cy="150" r="82" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" />
                {[0, 72, 144, 216, 288].map((angle) => (
                  <g key={angle} transform={`rotate(${angle} 150 150)`}>
                    <path
                      d="M144 150 L138 66 L146 66 L150 140 L154 66 L162 66 L156 150 Z"
                      fill="#94A3B8"
                      stroke="#64748B"
                      strokeWidth="1"
                    />
                  </g>
                ))}
                <path
                  d="M195 110 A 58 58 0 0 1 205 165"
                  stroke="#0047FF"
                  strokeWidth="10"
                  strokeLinecap="round"
                />
                <circle cx="150" cy="150" r="22" fill="#0F1115" stroke="#94A3B8" strokeWidth="2.5" />
                <circle cx="150" cy="150" r="7" fill="#0047FF" />
              </g>
            </svg>
          </div>
        </div>
      </div>

      {/* High-Contrast Carbon Black Metrics Strip */}
      <div
        ref={metricsRef}
        className="mt-16 grid grid-cols-2 gap-4 rounded-2xl bg-[#0F1115] p-6 text-white shadow-[0_20px_40px_-15px_rgba(15,23,42,0.28)] lg:grid-cols-4 lg:gap-6"
      >
        <div className="space-y-1 border-white/10 lg:border-r lg:pr-4">
          <AnimatedCounter target={140} prefix="+" triggered={metricsTriggered} />
          <p className="text-xs font-medium text-[#94A3B8]">Caucheras Verificadas</p>
        </div>

        <div className="space-y-1 border-white/10 lg:border-r lg:pr-4">
          <AnimatedCounter target={15} suffix=" min" triggered={metricsTriggered} />
          <p className="text-xs font-medium text-[#94A3B8]">Actualización de Stock</p>
        </div>

        <div className="space-y-1 border-white/10 lg:border-r lg:pr-4">
          <AnimatedCounter target={22} suffix="%" triggered={metricsTriggered} />
          <p className="text-xs font-medium text-[#94A3B8]">Ahorro Promedio</p>
        </div>

        <div className="space-y-1">
          <AnimatedCounter
            target={3.5}
            prefix="< "
            suffix=" km"
            decimals={1}
            triggered={metricsTriggered}
          />
          <p className="text-xs font-medium text-[#94A3B8]">Distancia Media</p>
        </div>
      </div>

      {/* High-Contrast Typographic Marquee */}
      <div className="mt-12 overflow-hidden border-y border-[#0F1115]/15 py-4">
        <div
          ref={marqueeRef}
          className="flex w-max items-center gap-8 whitespace-nowrap font-display text-2xl font-bold uppercase tracking-[0.12em] text-[#0F1115]/[0.14] sm:text-4xl gpu-accelerated"
        >
          <span>TELEMETRÍA EN VIVO</span>
          <span className="text-[#0047FF]/60">•</span>
          <span>INVENTARIO VERIFICADO</span>
          <span className="text-[#0047FF]/60">•</span>
          <span>PRECIO REAL SIN SOBRECOSTOS</span>
          <span className="text-[#0047FF]/60">•</span>
          <span>CARACAS GPS</span>
          <span className="text-[#0047FF]/60">•</span>
          <span>TELEMETRÍA EN VIVO</span>
          <span className="text-[#0047FF]/60">•</span>
          <span>INVENTARIO VERIFICADO</span>
          <span className="text-[#0047FF]/60">•</span>
          <span>PRECIO REAL SIN SOBRECOSTOS</span>
        </div>
      </div>
    </section>
  );
};

import React from 'react';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { MagneticButton } from './MagneticButton';
import { WHATSAPP_NUMBER } from '../data/tiresData';

interface FinalCtaAndFooterProps {
  onScrollToSearch: () => void;
}

export const FinalCtaAndFooter: React.FC<FinalCtaAndFooterProps> = ({
  onScrollToSearch,
}) => {
  return (
    <>
      {/* Final CTA Banner */}
      <section className="mx-auto mt-16 mb-16 max-w-7xl px-3 sm:px-6 xl:pl-16">
        <div className="relative overflow-hidden rounded-3xl glass-card border-[#0047FF]/30 p-8 sm:p-12">
          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#0047FF]/10 blur-[90px]" />

          <div className="relative z-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <span className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[#0047FF]">
                LISTO PARA RODAR
              </span>
              <h2 className="mt-2 font-display text-2xl font-bold text-[#0F1115] sm:text-4xl">
                Consulta tu medida ahora mismo o afilia tu cauchera
              </h2>
              <p className="mt-3 text-sm text-[#475569] sm:text-base">
                Conecta con inventario real en Caracas en segundos y ahorra hasta un 22% en tu
                próximo cambio de cauchos.
              </p>
            </div>

            <div className="flex flex-row items-center gap-4 shrink-0">
              <MagneticButton
                onClick={onScrollToSearch}
                className="inline-flex items-center gap-2 rounded-xl bg-[#0047FF] px-6 py-3.5 text-sm font-bold text-white shadow-[0_8px_24px_rgba(0,71,255,0.3)] hover:bg-[#003ce0]"
              >
                Consultar mi medida
                <ArrowUpRight className="h-4 w-4" />
              </MagneticButton>

              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                  'Hola TIRETRACK, quiero cotizar cauchos directo de galpón.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#10B981] px-5 py-3.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#059669]"
              >
                <MessageCircle className="h-4 w-4" />
                Cotizar por WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Technical Minimalist Footer */}
      <footer className="border-t border-[#0F1115]/10 bg-white/60 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 py-8 md:flex-row xl:pl-16">
          <div className="flex shrink-0 items-center gap-2.5 whitespace-nowrap">
            <span className="font-display text-sm font-bold tracking-tight">
              <span className="text-[#0F1115]">TIRE</span>
              <span className="text-[#0047FF]">TRACK</span>
            </span>
            <span className="font-mono-tech text-xs text-[#64748B]">
              • © {new Date().getFullYear()}
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 text-sm font-medium text-[#475569]">
            <a href="#buscador" className="whitespace-nowrap transition-colors hover:text-[#0F1115]">
              Buscador en Vivo
            </a>
            <a href="#como-funciona" className="whitespace-nowrap transition-colors hover:text-[#0F1115]">
              Cómo Funciona
            </a>
            <a href="#quienes-somos" className="whitespace-nowrap transition-colors hover:text-[#0F1115]">
              Quiénes Somos
            </a>
            <a href="#por-que-elegirnos" className="whitespace-nowrap transition-colors hover:text-[#0F1115]">
              Por Qué Elegirnos
            </a>
          </div>

          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full glass-pill px-3.5 py-1.5 font-mono-tech text-[11px] font-semibold text-[#1E293B] transition-colors hover:border-[#10B981]/50 hover:text-[#059669]"
          >
            <MessageCircle className="h-3.5 w-3.5 shrink-0 text-[#10B981]" />
            Lun – Sáb: 8:00 AM – 6:00 PM • Caracas
          </a>
        </div>
      </footer>
    </>
  );
};

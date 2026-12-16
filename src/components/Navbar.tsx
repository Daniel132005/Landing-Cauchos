import React, { useEffect, useRef, useState } from 'react';
import { Menu, X, MessageCircle } from 'lucide-react';
import { WHATSAPP_NUMBER } from '../data/tiresData';

interface NavbarProps {
  onNavigate: (id: string) => void;
  gpsStatus: 'default' | 'active' | 'denied';
  onRequestGps: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onNavigate,
  gpsStatus,
  onRequestGps,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const currentY = window.scrollY;
      if (currentY > 120 && currentY > lastScrollY.current) {
        setHidden(true);
      } else if (currentY < lastScrollY.current || currentY <= 120) {
        setHidden(false);
      }
      lastScrollY.current = currentY;
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { label: 'Buscador en Vivo', id: 'buscador' },
    { label: 'Cómo Funciona', id: 'como-funciona' },
    { label: 'Quiénes Somos', id: 'quienes-somos' },
    { label: 'Por Qué Elegirnos', id: 'por-que-elegirnos' },
  ];

  const handleNav = (id: string) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full px-3 pt-3 transition-all duration-300 sm:px-6 ${
        hidden ? '-translate-y-full opacity-0 pointer-events-none' : 'translate-y-0 opacity-100'
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between rounded-2xl glass-card px-4 py-2.5 sm:px-5">
        {/* Minimalist Geometric TIRETRACK Logo (No black box) */}
        <a
          href="#buscador"
          onClick={(e) => {
            e.preventDefault();
            handleNav('buscador');
          }}
          className="flex items-center gap-3 group"
        >
          <svg
            width="34"
            height="34"
            viewBox="0 0 36 36"
            fill="none"
            className="shrink-0"
            aria-hidden="true"
          >
            <path
              d="M27.5 10.5 A 13 13 0 1 0 30.8 19.5"
              stroke="#0F1115"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <line x1="12" y1="14" x2="17" y2="11" stroke="#0F1115" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="11" y1="20" x2="18" y2="16" stroke="#0F1115" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="14" y1="25" x2="21" y2="21" stroke="#0F1115" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="28" cy="8" r="3.5" fill="#0047FF" />
            <circle cx="28" cy="8" r="6" stroke="#0047FF" strokeWidth="1.2" opacity="0.35" />
          </svg>
          <div className="flex flex-col">
            <span className="font-display text-base font-bold tracking-tight">
              <span className="text-[#0F1115]">TIRE</span>
              <span className="text-[#0047FF]">TRACK</span>
            </span>
            <span className="font-mono-tech text-[9px] tracking-[0.14em] text-[#64748B]">
              IMPORTACIÓN Y TELEMETRÍA DE CAUCHOS
            </span>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <div className="hidden items-center gap-6 lg:flex">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleNav(link.id)}
              className="text-xs font-semibold text-[#475569] transition-colors hover:text-[#0F1115] cursor-pointer"
            >
              {link.label}
            </button>
          ))}
        </div>

        {/* Right Controls */}
        <div className="flex items-center gap-2.5">
          {/* GPS Status Pill (Interactive) */}
          <button
            onClick={onRequestGps}
            title="Activar geolocalización GPS real"
            className="hidden items-center gap-2 rounded-full glass-pill px-3.5 py-1.5 transition-colors hover:border-[#0047FF]/40 sm:flex cursor-pointer"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#059669] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#059669]" />
            </span>
            <span className="font-mono-tech text-[11px] font-medium text-[#1E293B]">
              {gpsStatus === 'active' ? (
                <>
                  GPS Real <span className="text-[#475569]">•</span>{' '}
                  <span className="font-semibold text-[#059669]">Conectado</span>
                </>
              ) : (
                <>
                  Ubicación: Caracas <span className="text-[#475569]">•</span>{' '}
                  <span className="font-semibold text-[#0047FF]">Activar GPS</span>
                </>
              )}
            </span>
          </button>

          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
              'Hola TIRETRACK, quiero cotizar cauchos directo de galpón.'
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1.5 rounded-xl bg-[#10B981] px-3.5 py-2 text-xs font-bold text-white shadow-xs transition-colors hover:bg-[#059669] md:inline-flex"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            Cotizar por WhatsApp
          </a>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#0F1115]/10 bg-white/80 text-[#0F1115] lg:hidden"
            aria-label="Abrir menú"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="mx-auto mt-2 max-w-7xl rounded-2xl glass-card p-4 lg:hidden">
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2 rounded-full glass-pill px-3 py-1.5 self-start sm:hidden">
              <span className="h-2 w-2 rounded-full bg-[#059669]" />
              <span className="font-mono-tech text-[11px] font-medium text-[#0F1115]">
                Caracas • GPS Activo
              </span>
            </div>
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNav(link.id)}
                className="rounded-lg px-3 py-2 text-left text-sm font-semibold text-[#0F1115] hover:bg-[#0F1115]/5"
              >
                {link.label}
              </button>
            ))}
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                'Hola CAUCHOTRACK, quiero cotizar cauchos directo de galpón.'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="mt-1 flex items-center justify-center gap-2 rounded-xl bg-[#10B981] px-4 py-2.5 text-xs font-bold text-white"
            >
              <MessageCircle className="h-4 w-4" />
              Cotizar por WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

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
          className="flex items-center gap-2.5 group"
        >
          <svg
            viewBox="0 0 64 46"
            fill="none"
            className="h-8 w-auto shrink-0"
            aria-hidden="true"
          >
            {/* Left T (#0F1115) with tire-tread cutouts */}
            <path
              d="M6 4H34L31 12H22L13 42H5L14 12H3L6 4Z"
              fill="#0F1115"
            />
            <path d="M10 4L14 10M19 4L23 10M28 4L31 9" stroke="#FFFFFF" strokeWidth="2.2" />
            <path d="M9 22L15 24M6 31L12 33" stroke="#FFFFFF" strokeWidth="2.2" />

            {/* Right T (#0047FF) with speed-stripe cutouts */}
            <path
              d="M37 4H61L58 12H49L40 42H32L41 12H34L37 4Z"
              fill="#0047FF"
            />
            <path d="M44 4L36 42" stroke="#FFFFFF" strokeWidth="2" />
            <path d="M35 12H59" stroke="#FFFFFF" strokeWidth="1.6" />
          </svg>
          <div className="flex flex-col">
            <span className="font-display text-[18px] font-extrabold leading-none tracking-tight">
              <span className="text-[#0F1115]">TIRE</span>
              <span className="text-[#0047FF]">TRACK</span>
            </span>
            <span className="mt-1 font-mono-tech text-[8px] leading-none tracking-[0.16em] text-[#64748B]">
              PRECIO DE GALPÓN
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
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#10B981] px-3 py-2 text-xs font-bold text-white shadow-xs transition-colors hover:bg-[#059669] lg:px-3.5"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            <span className="lg:hidden">Cotizar</span>
            <span className="hidden lg:inline">Cotizar por WhatsApp</span>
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
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onRequestGps();
              }}
              className="flex items-center gap-2 rounded-full glass-pill px-3 py-1.5 self-start sm:hidden cursor-pointer"
            >
              <span className="h-2 w-2 rounded-full bg-[#059669]" />
              <span className="font-mono-tech text-[11px] font-medium text-[#0F1115]">
                {gpsStatus === 'active' ? 'GPS Real • Conectado' : 'Caracas • Activar GPS'}
              </span>
            </button>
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

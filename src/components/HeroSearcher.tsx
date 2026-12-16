import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Search,
  SlidersHorizontal,
  Map as MapIcon,
  List,
  CheckCircle2,
  MessageCircle,
  HelpCircle,
  Car,
} from 'lucide-react';
import {
  TIRE_OFFERS,
  TIRE_WIDTHS,
  TIRE_PROFILES,
  TIRE_RIMS,
  TIRE_TYPES,
  CATEGORY_DEFAULT_SIZES,
  WHATSAPP_NUMBER,
  haversineKm,
  TireOffer,
  TireType,
  SortMode,
} from '../data/tiresData';
import {
  VEHICLE_BRANDS,
  VEHICLES_CATALOG,
  VehicleBrand,
} from '../data/vehiclesData';
import { SpotlightCard } from './SpotlightCard';
import { MagneticButton } from './MagneticButton';
import { RadarMap } from './RadarMap';
import { TireMeasureGuideModal } from './TacticalModals';
import { CustomSelect } from './CustomSelect';

interface HeroSearcherProps {
  userLocation: [number, number];
  gpsStatus: 'default' | 'active' | 'denied';
  gpsTriggerCount?: number;
  onRequestGps: () => void;
  onOpenReserveModal: (offer: TireOffer) => void;
  activeCategory: TireType;
  onCategoryChange: (type: TireType) => void;
  maxBudget: number;
  onMaxBudgetChange: (val: number) => void;
}

const TireThumbSVG: React.FC = () => (
  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#E6E9EF] border border-[#0F1115]/10">
    <svg width="32" height="32" viewBox="0 0 36 36" fill="none" aria-hidden="true">
      <circle cx="18" cy="18" r="14" stroke="#1E2229" strokeWidth="6" />
      <circle cx="18" cy="18" r="14" stroke="#94A3B8" strokeWidth="1" strokeDasharray="3 2" />
      <circle cx="18" cy="18" r="8" stroke="#0F1115" strokeWidth="1.2" />
      <circle cx="18" cy="18" r="2.5" fill="#0047FF" />
    </svg>
  </div>
);

export const HeroSearcher: React.FC<HeroSearcherProps> = ({
  userLocation,
  gpsTriggerCount = 0,
  onRequestGps,
  onOpenReserveModal,
  activeCategory,
  onCategoryChange,
  maxBudget,
  onMaxBudgetChange,
}) => {
  const [width, setWidth] = useState('205');
  const [profile, setProfile] = useState('55');
  const [rim, setRim] = useState('R16');
  const tireType = activeCategory;
  const [sortMode, setSortMode] = useState<SortMode>('optimo');
  const [onlyMount, setOnlyMount] = useState(false);
  const [mobileView, setMobileView] = useState<'lista' | 'mapa'>('lista');
  const [selectedId, setSelectedId] = useState<string>('urbano-boleita-galpon');
  const [searchMode, setSearchMode] = useState<'medida' | 'vehiculo'>('medida');
  const [brand, setBrand] = useState<VehicleBrand>('Chevrolet');
  const [model, setModel] = useState<string>('Aveo');
  const [year, setYear] = useState<string>('2006');
  const [vehicleDetectedText, setVehicleDetectedText] = useState<string | null>(null);
  const [guideOpen, setGuideOpen] = useState(false);
  const [showAllOffers, setShowAllOffers] = useState(false);
  const cardRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const isFirstRender = useRef(true);

  const currentBrandModels = VEHICLES_CATALOG[brand];
  const currentModelSpec =
    currentBrandModels.find((m) => m.model === model) || currentBrandModels[0];

  const handleBrandChange = (newBrand: VehicleBrand) => {
    setBrand(newBrand);
    const firstSpec = VEHICLES_CATALOG[newBrand][0];
    setModel(firstSpec.model);
    if (!firstSpec.years.includes(year)) {
      setYear(firstSpec.years[0]);
    }
    setWidth(firstSpec.width);
    setProfile(firstSpec.profile);
    setRim(firstSpec.rim);
    onCategoryChange(firstSpec.category);
    setVehicleDetectedText(
      `Medida OEM verificada para ${newBrand} ${firstSpec.model} ${year}: ${firstSpec.width}/${firstSpec.profile} ${firstSpec.rim}`
    );
  };

  const handleModelChange = (newModel: string) => {
    setModel(newModel);
    const spec = currentBrandModels.find((m) => m.model === newModel);
    if (spec) {
      setWidth(spec.width);
      setProfile(spec.profile);
      setRim(spec.rim);
      onCategoryChange(spec.category);
      setVehicleDetectedText(
        `Medida OEM verificada para ${brand} ${newModel} ${year}: ${spec.width}/${spec.profile} ${spec.rim}`
      );
    }
  };

  const applyVehicleSearch = () => {
    if (currentModelSpec) {
      setWidth(currentModelSpec.width);
      setProfile(currentModelSpec.profile);
      setRim(currentModelSpec.rim);
      onCategoryChange(currentModelSpec.category);
      setVehicleDetectedText(
        `Medida OEM verificada para ${brand} ${model} ${year}: ${currentModelSpec.width}/${currentModelSpec.profile} ${currentModelSpec.rim}`
      );
    }
  };

  useEffect(() => {
    const defaults = CATEGORY_DEFAULT_SIZES[activeCategory];
    setWidth(defaults.width);
    setProfile(defaults.profile);
    setRim(defaults.rim);
  }, [activeCategory]);

  const handleCategoryChange = (type: TireType) => {
    onCategoryChange(type);
  };

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    const el = cardRefs.current[selectedId];
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [selectedId]);

  const filteredOffers = useMemo(() => {
    const withLiveDistance = TIRE_OFFERS.map((o) => {
      const km = haversineKm(userLocation[0], userLocation[1], o.lat, o.lng);
      const mins = Math.max(2, Math.round(km * 3.2));
      return { ...o, distanceKm: km, driveMinutes: mins };
    });

    const list = withLiveDistance.filter((o) => {
      if (o.category !== tireType) return false;
      if (o.price > maxBudget) return false;
      if (onlyMount && !o.includesInstallation) return false;
      return true;
    });

    return [...list].sort((a, b) => {
      if (sortMode === 'barato') return a.price - b.price;
      if (sortMode === 'cercano') return a.distanceKm - b.distanceKm;
      const scoreA = a.price * 0.65 + a.distanceKm * 12;
      const scoreB = b.price * 0.65 + b.distanceKm * 12;
      return scoreA - scoreB;
    });
  }, [tireType, sortMode, onlyMount, maxBudget, userLocation]);

  const selectedOffer =
    filteredOffers.find((o) => o.id === selectedId) || filteredOffers[0] || null;

  return (
    <section
      id="buscador"
      className="relative z-10 w-full pt-4"
    >
      {/* Main Searcher Header Card (z-30 so CustomSelect dropdowns float above results & map) */}
      <div className="relative z-30 rounded-2xl glass-card p-5 sm:p-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <span className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-[#0047FF]/25 bg-[#F0F9FF] px-3 py-1 font-mono-tech text-[10px] font-bold uppercase tracking-wider text-[#0047FF]">
              IMPORTADORES DIRECTOS • PRECIO DE GALPÓN EN CARACAS
            </span>
            <h1 className="font-display text-2xl font-bold tracking-tight text-[#0F1115] sm:text-3xl">
              Encuentra el caucho exacto al mejor precio cerca de ti
            </h1>
            <p className="mt-1 text-xs text-[#475569] sm:text-sm">
              Precios directos de importador en nuestro galpón central o con despacho inmediato a tu taller aliado más cercano
            </p>
          </div>

          {/* Tire Type 2x2 Matrix removed for clean Hero header */}
        </div>

        {/* Search Mode Toggle + Help Link */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex rounded-xl border border-[#CBD5E1] bg-[#F1F5F9] p-1">
            <button
              type="button"
              onClick={() => {
                setSearchMode('medida');
                setVehicleDetectedText(null);
              }}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                searchMode === 'medida'
                  ? 'bg-[#0047FF] text-white shadow-xs'
                  : 'text-[#475569] hover:text-[#1E293B]'
              }`}
            >
              Por Medida Exacta
            </button>
            <button
              type="button"
              onClick={() => setSearchMode('vehiculo')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                searchMode === 'vehiculo'
                  ? 'bg-[#0047FF] text-white shadow-xs'
                  : 'text-[#475569] hover:text-[#1E293B]'
              }`}
            >
              <Car className="h-3.5 w-3.5" />
              Por mi Vehículo
            </button>
          </div>

          <button
            type="button"
            onClick={() => setGuideOpen(true)}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#475569] transition-colors hover:text-[#0047FF] cursor-pointer"
          >
            <HelpCircle className="h-3.5 w-3.5 text-[#0047FF]" />
            ¿No sabes qué medida usa tu carro?
          </button>
        </div>

        {/* Selectors (By Size OR By Vehicle) + Primary CTA */}
        {searchMode === 'medida' ? (
          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3 lg:grid-cols-12">
            <div className="lg:col-span-3">
              <CustomSelect
                label="1. ANCHO"
                value={width}
                options={TIRE_WIDTHS}
                onChange={setWidth}
                searchPlaceholder="Buscar ancho..."
              />
            </div>

            <div className="lg:col-span-3">
              <CustomSelect
                label="2. PERFIL"
                value={profile}
                options={TIRE_PROFILES}
                onChange={setProfile}
                searchPlaceholder="Buscar perfil..."
              />
            </div>

            <div className="lg:col-span-3">
              <CustomSelect
                label="3. RIN"
                value={rim}
                options={TIRE_RIMS}
                onChange={setRim}
                searchPlaceholder="Buscar rin..."
              />
            </div>

            <div className="sm:col-span-3 lg:col-span-3 flex">
              <MagneticButton
                onClick={() => {
                  if (filteredOffers[0]) setSelectedId(filteredOffers[0].id);
                }}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#0047FF] px-5 py-3.5 text-sm font-bold text-white shadow-[0_8px_24px_rgba(0,71,255,0.3)] transition-colors hover:bg-[#003ce0]"
              >
                <Search className="h-4 w-4" />
                Buscar más cercano y barato
              </MagneticButton>
            </div>
          </div>
        ) : (
          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3 lg:grid-cols-12">
            <div className="lg:col-span-3">
              <CustomSelect
                label="1. MARCA"
                value={brand}
                options={VEHICLE_BRANDS}
                onChange={(val) => handleBrandChange(val as VehicleBrand)}
                searchPlaceholder="Escribir marca..."
                mono={false}
              />
            </div>

            <div className="lg:col-span-3">
              <CustomSelect
                label="2. MODELO"
                value={model}
                options={currentBrandModels.map((m) => m.model)}
                onChange={handleModelChange}
                searchPlaceholder="Buscar modelo..."
                mono={false}
              />
            </div>

            <div className="lg:col-span-3">
              <CustomSelect
                label="3. AÑO"
                value={year}
                options={currentModelSpec.years}
                onChange={(y) => {
                  setYear(y);
                  setVehicleDetectedText(
                    `Medida OEM verificada para ${brand} ${model} ${y}: ${currentModelSpec.width}/${currentModelSpec.profile} ${currentModelSpec.rim}`
                  );
                }}
                searchPlaceholder="Buscar año..."
              />
            </div>

            <div className="sm:col-span-3 lg:col-span-3 flex">
              <MagneticButton
                onClick={applyVehicleSearch}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#0047FF] px-5 py-3.5 text-sm font-bold text-white shadow-[0_8px_24px_rgba(0,71,255,0.3)] transition-colors hover:bg-[#003ce0]"
              >
                <Search className="h-4 w-4" />
                Buscar para mi vehículo
              </MagneticButton>
            </div>
          </div>
        )}

        {vehicleDetectedText && (
          <div className="mt-3 inline-flex items-center gap-2 rounded-lg border border-[#059669]/25 bg-[#ECFDF5] px-3 py-1.5 font-mono-tech text-xs font-semibold text-[#059669]">
            <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
            {vehicleDetectedText}
          </div>
        )}
      </div>

      {/* Mobile View Switcher */}
      <div className="mt-4 flex items-center justify-between lg:hidden">
        <span className="font-mono-tech text-xs text-[#475569]">
          {filteredOffers.length} caucheras • {width}/{profile} {rim}
        </span>
        <div className="flex rounded-xl glass-pill p-1">
          <button
            onClick={() => setMobileView('lista')}
            className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${mobileView === 'lista' ? 'bg-[#0047FF] text-white' : 'text-[#475569]'
              }`}
          >
            <List className="h-3.5 w-3.5" />
            Lista
          </button>
          <button
            onClick={() => setMobileView('mapa')}
            className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${mobileView === 'mapa' ? 'bg-[#0047FF] text-white' : 'text-[#475569]'
              }`}
          >
            <MapIcon className="h-3.5 w-3.5" />
            Mapa Radar
          </button>
        </div>
      </div>

      {/* Results & Radar Map Split */}
      <div className="relative z-10 mt-5 grid h-auto min-w-0 grid-cols-1 gap-5 overflow-visible lg:h-[620px] lg:grid-cols-12 lg:items-stretch lg:overflow-hidden">
        {/* Left Column: Filters + Result Cards */}
        <div
          className={`flex min-w-0 flex-col gap-3.5 lg:col-span-5 lg:h-full lg:overflow-hidden ${mobileView === 'mapa' ? 'hidden lg:flex' : 'flex'
            }`}
        >
          {/* Sort & Budget Filter Card (Compact & Symmetric) */}
          <div className="shrink-0 rounded-2xl glass-card p-3.5 space-y-3">
            {/* Row 1: 3-Column Segmented Sort Control */}
            <div className="grid w-full grid-cols-3 gap-1 rounded-xl bg-slate-100 p-1">
              <button
                onClick={() => setSortMode('optimo')}
                className={`w-full rounded-lg py-1.5 text-center text-xs font-semibold transition-colors cursor-pointer ${
                  sortMode === 'optimo'
                    ? 'bg-[#0F1115] text-white shadow-xs'
                    : 'text-[#475569] hover:text-[#1E293B]'
                }`}
              >
                Recomendado
              </button>
              <button
                onClick={() => setSortMode('barato')}
                className={`w-full rounded-lg py-1.5 text-center text-xs font-semibold transition-colors cursor-pointer ${
                  sortMode === 'barato'
                    ? 'bg-[#0F1115] text-white shadow-xs'
                    : 'text-[#475569] hover:text-[#1E293B]'
                }`}
              >
                Menor Precio
              </button>
              <button
                onClick={() => setSortMode('cercano')}
                className={`w-full rounded-lg py-1.5 text-center text-xs font-semibold transition-colors cursor-pointer ${
                  sortMode === 'cercano'
                    ? 'bg-[#0F1115] text-white shadow-xs'
                    : 'text-[#475569] hover:text-[#1E293B]'
                }`}
              >
                Más Cercano
              </button>
            </div>

            {/* Row 2: Budget Slider + Mount Toggle Switch (stacks on < sm) */}
            <div className="flex flex-col items-stretch justify-between gap-3 border-t border-slate-200/70 pt-3 sm:flex-row sm:items-center sm:gap-4">
              <div className="flex-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="flex items-center gap-1.5 font-medium text-[#475569]">
                    <SlidersHorizontal className="h-3.5 w-3.5 text-[#0047FF]" />
                    Presupuesto
                  </span>
                  <span className="font-mono-tech font-bold text-[#0F1115]">
                    Máx: ${maxBudget}
                  </span>
                </div>
                <input
                  type="range"
                  min={70}
                  max={200}
                  step={5}
                  value={maxBudget}
                  onChange={(e) => onMaxBudgetChange(Number(e.target.value))}
                  className="telemetry-slider mt-2 w-full"
                />
              </div>

              <button
                type="button"
                role="switch"
                aria-checked={onlyMount}
                onClick={() => setOnlyMount(!onlyMount)}
                className="flex shrink-0 items-center gap-2 cursor-pointer"
              >
                <span className="text-xs font-semibold text-[#1E293B]">Montaje incluido</span>
                <span
                  className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${
                    onlyMount ? 'bg-[#0047FF]' : 'bg-slate-300'
                  }`}
                >
                  <span
                    className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white shadow-xs transition-transform ${
                      onlyMount ? 'translate-x-4.5' : 'translate-x-1'
                    }`}
                  />
                </span>
              </button>
            </div>
          </div>

          {/* Results Count */}
          <div className="hidden shrink-0 items-center justify-between px-1 font-mono-tech text-xs text-[#475569] lg:flex">
            <span>
              {filteredOffers.length} puntos disponibles para{' '}
              <strong className="text-[#0F1115]">
                {width}/{profile} {rim}
              </strong>
            </span>
            <span>RADIO 5 KM</span>
          </div>

          {/* Result Cards with internal scroll synced to map */}
          <div className="min-h-0 flex-1 space-y-2.5 overflow-y-auto pr-1.5">
            {filteredOffers.length === 0 ? (
              <div className="rounded-2xl glass-card p-6 text-center space-y-3">
                <p className="text-sm text-[#475569]">
                  No hay cauchos dentro de ese presupuesto o medida exacta en pantalla.
                </p>
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                    `Hola TIRETRACK, quiero consultar disponibilidad exacta para la medida ${width}/${profile} ${rim} (${tireType}).`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#10B981] px-4 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-[#059669]"
                >
                  <MessageCircle className="h-4 w-4" />
                  Consultar disponibilidad exacta por WhatsApp
                </a>
              </div>
            ) : (
              <>
                {(showAllOffers ? filteredOffers : filteredOffers.slice(0, 3)).map((offer) => {
                const isSelected = selectedOffer?.id === offer.id;
                const isGalpon = offer.pointType === 'galpon';
                return (
                  <div
                    key={offer.id}
                    ref={(el) => {
                      cardRefs.current[offer.id] = el;
                    }}
                  >
                    <SpotlightCard
                      active={isSelected}
                      onClick={() => setSelectedId(offer.id)}
                      className="cursor-pointer p-3"
                    >
                      <div className="flex items-start justify-between gap-2 sm:gap-3">
                        <div className="flex min-w-0 flex-1 items-start gap-2.5 sm:gap-3">
                          <TireThumbSVG />
                          <div className="min-w-0 flex-1">
                            {isGalpon ? (
                              <span className="mb-1 inline-flex max-w-full items-center gap-1.5 truncate rounded-md border border-blue-500/20 bg-blue-500/10 px-2 py-0.5 font-mono-tech text-[9px] font-medium uppercase tracking-wide text-blue-700 sm:px-2.5 sm:text-[10px]">
                                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" />
                                <span className="truncate">GALPÓN CENTRAL • RETIRO DIRECTO</span>
                              </span>
                            ) : (
                              <span className="mb-1 inline-flex max-w-full items-center gap-1.5 truncate rounded-md border border-slate-900/15 bg-slate-900/5 px-2 py-0.5 font-mono-tech text-[9px] font-medium uppercase tracking-wide text-slate-700 sm:px-2.5 sm:text-[10px]">
                                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#059669]" />
                                <span className="truncate">TALLER ALIADO • DESPACHO 45 MIN</span>
                              </span>
                            )}
                            <h3 className="font-display text-sm font-bold text-[#0F1115] sm:text-base">
                              {offer.model}
                            </h3>
                            <p className="font-mono-tech text-xs text-[#475569]">
                              {offer.width}/{offer.profile} {offer.rim} {offer.loadIndex}
                            </p>
                            <p className="mt-1.5 text-xs text-[#475569]">
                              {offer.shopName} • {offer.distanceKm} km • {offer.driveMinutes} min
                            </p>
                          </div>

                          <div className="text-right shrink-0">
                            <span className="block font-mono-tech text-lg font-bold text-[#0F1115] sm:text-xl">
                              ${offer.price.toFixed(2)}
                            </span>
                            <span className="mt-2 inline-block font-mono-tech text-[11px] font-semibold text-[#059669]">
                              {offer.stock} disponibles
                            </span>
                          </div>
                        </div>
                      </div>
                    </SpotlightCard>
                  </div>
                );
              })}
              </>
            )}
          </div>

          {filteredOffers.length > 3 && (
            <button
              type="button"
              onClick={() => setShowAllOffers(!showAllOffers)}
              className="shrink-0 w-full rounded-xl border border-[#CBD5E1] bg-white/90 py-2.5 text-center font-mono-tech text-xs font-bold text-[#0047FF] shadow-xs transition-colors hover:bg-white cursor-pointer"
            >
              {showAllOffers
                ? 'Mostrar solo las 3 principales ↑'
                : `Ver ${filteredOffers.length - 3} opciones más ↓`}
            </button>
          )}
        </div>

        {/* Right Column: Interactive Light Radar Map */}
        <div
          className={`h-full lg:col-span-7 ${mobileView === 'lista' ? 'hidden lg:block' : 'block'
            }`}
        >
          <RadarMap
            offers={filteredOffers}
            selectedOffer={selectedOffer}
            userLocation={userLocation}
            gpsTriggerCount={gpsTriggerCount}
            onRequestGps={onRequestGps}
            onSelectOffer={(offer) => setSelectedId(offer.id)}
            onOpenReserveModal={onOpenReserveModal}
          />
        </div>
      </div>
      <TireMeasureGuideModal open={guideOpen} onClose={() => setGuideOpen(false)} />
    </section>
  );
};

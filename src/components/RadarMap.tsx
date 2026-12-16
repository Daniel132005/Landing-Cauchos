import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Circle, Marker, useMap } from 'react-leaflet';
import L from 'leaflet';
import { Crosshair, MessageCircle, Star, Clock, MapPin } from 'lucide-react';
import { TireOffer } from '../data/tiresData';
import { MagneticButton } from './MagneticButton';

interface RadarMapProps {
  offers: TireOffer[];
  selectedOffer: TireOffer | null;
  userLocation: [number, number];
  gpsTriggerCount?: number;
  onRequestGps: () => void;
  onSelectOffer: (offer: TireOffer) => void;
  onOpenReserveModal: (offer: TireOffer) => void;
}

const MapFlyController: React.FC<{
  selectedOffer: TireOffer | null;
  userLocation: [number, number];
  gpsTriggerCount: number;
}> = ({ selectedOffer, userLocation, gpsTriggerCount }) => {
  const map = useMap();

  useEffect(() => {
    const container = map.getContainer();
    const observer = new ResizeObserver(() => {
      map.invalidateSize();
    });
    observer.observe(container);

    const timer = setTimeout(() => {
      map.invalidateSize();
    }, 250);

    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }, [map]);

  const prevSelectedIdRef = React.useRef<string | null>(selectedOffer?.id ?? null);

  useEffect(() => {
    const container = map.getContainer();
    if (!container || container.clientWidth === 0 || container.clientHeight === 0) return;

    if (gpsTriggerCount > 0 && Number.isFinite(userLocation[0]) && Number.isFinite(userLocation[1])) {
      map.flyTo(userLocation, 14, { duration: 0.85, easeLinearity: 0.25 });
    }
  }, [gpsTriggerCount, map]);

  useEffect(() => {
    const nextId = selectedOffer?.id ?? null;
    if (nextId === prevSelectedIdRef.current) return;
    prevSelectedIdRef.current = nextId;

    const container = map.getContainer();
    if (!container || container.clientWidth === 0 || container.clientHeight === 0) return;

    if (selectedOffer && Number.isFinite(selectedOffer.lat) && Number.isFinite(selectedOffer.lng)) {
      map.flyTo([selectedOffer.lat, selectedOffer.lng], 14, {
        duration: 0.85,
        easeLinearity: 0.25,
      });
    }
  }, [selectedOffer, map]);

  return null;
};

const createPriceIcon = (price: number, isSelected: boolean) =>
  L.divIcon({
    className: 'cauchotrack-price-pin',
    html: `<div style="
      display:inline-flex;
      align-items:center;
      justify-content:center;
      padding:4px 11px;
      border-radius:9999px;
      font-family:'JetBrains Mono',monospace;
      font-size:12px;
      font-weight:700;
      color:${isSelected ? '#ffffff' : '#1E293B'};
      background:${isSelected ? '#0047FF' : 'rgba(255,255,255,0.92)'};
      border:${isSelected ? '1px solid #0047FF' : '1px solid #CBD5E1'};
      box-shadow:${isSelected ? '0 8px 20px rgba(0,71,255,0.45), 0 0 0 4px rgba(0,71,255,0.2)' : '0 4px 12px rgba(15,23,42,0.14)'};
      transform:translate(-50%,-50%) scale(${isSelected ? 1.12 : 1});
      transition:all 0.25s ease;
      white-space:nowrap;
      cursor:pointer;
    ">$${price}</div>`,
    iconSize: [0, 0],
    iconAnchor: [0, 0],
  });

const userGpsIcon = L.divIcon({
  className: 'cauchotrack-gps-pin',
  html: `<div style="
    width:16px;
    height:16px;
    border-radius:9999px;
    background:#0047FF;
    border:3px solid #ffffff;
    animation:gps-pulse 2s infinite ease-in-out;
    transform:translate(-50%,-50%);
  "></div>`,
  iconSize: [0, 0],
  iconAnchor: [0, 0],
});

export const RadarMap: React.FC<RadarMapProps> = ({
  offers,
  selectedOffer,
  userLocation,
  gpsTriggerCount = 0,
  onRequestGps,
  onSelectOffer,
  onOpenReserveModal,
}) => {
  return (
    <div className="relative flex h-[420px] w-full flex-col justify-between overflow-hidden rounded-2xl border border-white/90 bg-[#F4F6F9] shadow-[0_12px_32px_-8px_rgba(15,23,42,0.08)] lg:h-full">
      {/* Real Interactive Leaflet Map */}
      <MapContainer
        center={[10.4880, -66.8550]}
        zoom={13}
        minZoom={5}
        zoomControl={false}
        attributionControl={true}
        className="absolute inset-0 z-0 h-full w-full"
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution="&copy; OpenStreetMap"
        />

        <MapFlyController
          selectedOffer={selectedOffer}
          userLocation={userLocation}
          gpsTriggerCount={gpsTriggerCount}
        />

        {/* Real GPS Radius Rings (1km, 3km, 5km) */}
        <Circle
          center={userLocation}
          radius={1000}
          pathOptions={{
            color: '#0047FF',
            weight: 1.5,
            opacity: 0.45,
            fillColor: '#0047FF',
            fillOpacity: 0.04,
            dashArray: '5 5',
          }}
        />
        <Circle
          center={userLocation}
          radius={3000}
          pathOptions={{
            color: '#0047FF',
            weight: 1.2,
            opacity: 0.3,
            fillOpacity: 0,
            dashArray: '5 5',
          }}
        />
        <Circle
          center={userLocation}
          radius={5000}
          pathOptions={{
            color: '#0047FF',
            weight: 1,
            opacity: 0.2,
            fillOpacity: 0,
            dashArray: '4 6',
          }}
        />

        {/* User GPS Center Marker */}
        <Marker position={userLocation} icon={userGpsIcon} />

        {/* Tire Shop Price Pins */}
        {offers.map((offer) => {
          const isSelected = selectedOffer?.id === offer.id;
          return (
            <Marker
              key={offer.id}
              position={[offer.lat, offer.lng]}
              icon={createPriceIcon(offer.price, isSelected)}
              zIndexOffset={isSelected ? 1000 : 100}
              eventHandlers={{
                click: () => onSelectOffer(offer),
              }}
            />
          );
        })}
      </MapContainer>

      {/* Top HUD Badges */}
      <div className="pointer-events-none relative z-20 flex items-center justify-between p-4">
        <div className="pointer-events-auto inline-flex items-center gap-2 rounded-full glass-pill px-3 py-1.5">
          <span className="h-2 w-2 rounded-full bg-[#059669] shadow-[0_0_8px_rgba(5,150,105,0.6)]" />
          <span className="font-mono-tech text-[11px] font-semibold tracking-wider text-[#0F1115]">
            CARACAS • RADIO 1–5 KM
          </span>
        </div>

        <button
          type="button"
          onClick={onRequestGps}
          title="Centrar en mi ubicación GPS real"
          className="pointer-events-auto inline-flex items-center gap-1.5 rounded-full glass-pill px-3 py-1.5 font-mono-tech text-[11px] font-semibold text-[#0F1115] transition-colors hover:border-[#0047FF]/40 hover:text-[#0047FF] cursor-pointer"
        >
          <Crosshair className="h-3.5 w-3.5 text-[#0047FF]" />
          Mi ubicación
        </button>
      </div>

      {/* Bottom Floating Telemetry HUD */}
      {selectedOffer && (
        <div className="absolute bottom-3 inset-x-3 z-20">
          <div className="rounded-2xl glass-card p-3.5 sm:p-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="space-y-1">
                <div className="flex items-center gap-2.5">
                  <h4 className="font-display text-sm font-bold text-[#0F1115] sm:text-base">
                    {selectedOffer.shopName}
                  </h4>
                  <span className="inline-flex items-center gap-1 rounded-md bg-[#0F1115]/5 px-1.5 py-0.5 font-mono-tech text-[11px] font-semibold text-[#0F1115]">
                    <Star className="h-3 w-3 fill-[#0047FF] text-[#0047FF]" />
                    {selectedOffer.rating.toFixed(1)}
                  </span>
                </div>
                <p className="flex items-center gap-1.5 text-xs text-[#475569]">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-[#0047FF]" />
                  {selectedOffer.address}
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-0.5 font-mono-tech text-[11px]">
                  <span className="flex items-center gap-1 font-semibold text-[#059669]">
                    <Clock className="h-3 w-3" />
                    Abierto hasta {selectedOffer.openUntil}
                  </span>
                  <span className="text-[#475569]">•</span>
                  <span className="font-medium text-[#0F1115]">
                    {selectedOffer.distanceKm} km • {selectedOffer.driveMinutes} min
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between gap-4 border-t border-[#0F1115]/10 pt-3 sm:border-t-0 sm:pt-0">
                <div>
                  <span className="block text-[10px] font-semibold uppercase tracking-wider text-[#475569]">
                    Precio unitario
                  </span>
                  <span className="font-mono-tech text-xl font-bold text-[#0F1115]">
                    ${selectedOffer.price.toFixed(2)}
                  </span>
                </div>

                <MagneticButton
                  onClick={() => onOpenReserveModal(selectedOffer)}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#10B981] px-4 py-2.5 text-xs font-bold text-white shadow-sm transition-colors hover:bg-[#059669]"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  Pedir por WhatsApp
                </MagneticButton>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

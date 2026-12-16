import React, { useState } from 'react';
import { X, MessageCircle, MapPin, ShieldCheck } from 'lucide-react';
import { TireOffer, WHATSAPP_NUMBER } from '../data/tiresData';

interface ReserveModalProps {
  offer: TireOffer | null;
  userLocation: [number, number];
  onClose: () => void;
}

export const ReserveModal: React.FC<ReserveModalProps> = ({
  offer,
  userLocation,
  onClose,
}) => {
  const [quantity, setQuantity] = useState<1 | 2 | 4>(4);
  const [modality, setModality] = useState<'galpon' | 'aliado'>('galpon');
  const [vehicleNote, setVehicleNote] = useState('');

  if (!offer) return null;

  const total = offer.price * quantity;

  const handleSendWhatsApp = () => {
    const modalityText =
      modality === 'galpon'
        ? `Retiro directo en Galpón (${offer.shopName})`
        : `Envío e instalación en Punto Aliado (${offer.shopName})`;
    const measure = `${offer.width}/${offer.profile} ${offer.rim}`;
    const mapsLink = `https://www.google.com/maps?q=${userLocation[0]},${userLocation[1]}`;
    const vehiclePart = vehicleNote.trim() ? ` Vehículo: ${vehicleNote.trim()}.` : '';

    const message = `Hola TIRETRACK, quiero apartar: ${quantity}x ${offer.model} (${measure}) - Total: $${total.toFixed(
      2
    )}. Modalidad: ${modalityText}.${vehiclePart} Mi ubicación GPS: ${mapsLink}`;

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F1115]/40 p-4 backdrop-blur-sm">
      <div className="relative w-full max-w-md rounded-2xl glass-card p-6 shadow-2xl">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 rounded-lg p-1.5 text-[#475569] hover:bg-[#F1F5F9] hover:text-[#1E293B] cursor-pointer"
          aria-label="Cerrar"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="space-y-4">
          <span className="font-mono-tech text-[10px] font-semibold uppercase tracking-widest text-[#0047FF]">
            PEDIDO DIRECTO POR WHATSAPP
          </span>
          <div>
            <h3 className="font-display text-xl font-bold text-[#0F1115]">{offer.model}</h3>
            <p className="mt-0.5 flex items-center gap-1.5 text-xs text-[#475569]">
              <MapPin className="h-3.5 w-3.5 text-[#0047FF]" />
              {offer.shopName} • {offer.width}/{offer.profile} {offer.rim}
            </p>
          </div>

          {/* Quantity Selector */}
          <div>
            <label className="block font-mono-tech text-[10px] font-semibold uppercase tracking-wider text-[#475569]">
              Cantidad de cauchos
            </label>
            <div className="mt-1.5 grid grid-cols-3 gap-2">
              {([1, 2, 4] as const).map((qty) => (
                <button
                  key={qty}
                  type="button"
                  onClick={() => setQuantity(qty)}
                  className={`rounded-xl py-2 font-mono-tech text-xs font-bold transition-colors cursor-pointer ${
                    quantity === qty
                      ? 'bg-[#0047FF] text-white shadow-sm'
                      : 'border border-[#CBD5E1] bg-[#F1F5F9] text-[#1E293B] hover:bg-white'
                  }`}
                >
                  {qty} {qty === 1 ? 'unidad' : 'unidades'}
                </button>
              ))}
            </div>
          </div>

          {/* Modality Selector */}
          <div>
            <label className="block font-mono-tech text-[10px] font-semibold uppercase tracking-wider text-[#475569]">
              Modalidad de entrega
            </label>
            <div className="mt-1.5 grid grid-cols-1 gap-2">
              <button
                type="button"
                onClick={() => setModality('galpon')}
                className={`rounded-xl px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                  modality === 'galpon'
                    ? 'border border-[#0047FF] bg-[#F0F9FF] text-[#0047FF]'
                    : 'border border-[#CBD5E1] bg-[#F1F5F9] text-[#1E293B]'
                }`}
              >
                Retiro directo en Galpón (Precio mayorista)
              </button>
              <button
                type="button"
                onClick={() => setModality('aliado')}
                className={`rounded-xl px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                  modality === 'aliado'
                    ? 'border border-[#059669] bg-[#ECFDF5] text-[#059669]'
                    : 'border border-[#CBD5E1] bg-[#F1F5F9] text-[#1E293B]'
                }`}
              >
                Envío e instalación en Punto Aliado (Despacho 45 min)
              </button>
            </div>
          </div>

          {/* Optional Vehicle / Comment */}
          <div>
            <label className="block font-mono-tech text-[10px] font-semibold uppercase tracking-wider text-[#475569]">
              Vehículo / Comentario (opcional)
            </label>
            <input
              type="text"
              value={vehicleNote}
              onChange={(e) => setVehicleNote(e.target.value)}
              placeholder="Ej. Toyota Corolla 2018"
              className="mt-1.5 w-full rounded-xl border border-[#CBD5E1] bg-white/85 px-3.5 py-2 text-sm text-[#1E293B] placeholder-[#475569]/60 outline-none focus:border-[#0047FF]"
            />
          </div>

          {/* Total Summary */}
          <div className="flex items-center justify-between rounded-xl border border-[#CBD5E1] bg-[#F1F5F9] px-4 py-3">
            <span className="text-xs font-semibold text-[#475569]">Total estimado</span>
            <span className="font-mono-tech text-xl font-bold text-[#0047FF]">
              ${total.toFixed(2)}
            </span>
          </div>

          <button
            type="button"
            onClick={handleSendWhatsApp}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#10B981] py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#059669] cursor-pointer"
          >
            <MessageCircle className="h-4 w-4" />
            Confirmar y Enviar a WhatsApp
          </button>
        </div>
      </div>
    </div>
  );
};

interface PartnerModalProps {
  open: boolean;
  onClose: () => void;
}

export const PartnerModal: React.FC<PartnerModalProps> = ({ open, onClose }) => {
  const [submitted, setSubmitted] = useState(false);
  const [shopName, setShopName] = useState('');
  const [zone, setZone] = useState('');
  const [phone, setPhone] = useState('');

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = `Hola TIRETRACK, quiero afiliar mi cauchera como punto de instalación aliado. Taller: ${shopName.trim()} | Zona/Dirección: ${zone.trim()} | Teléfono/WhatsApp: ${phone.trim()}`;
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F1115]/40 p-4 backdrop-blur-sm">
      <div className="relative w-full max-w-md rounded-2xl glass-card p-6 shadow-2xl">
        <button
          onClick={() => {
            setSubmitted(false);
            onClose();
          }}
          className="absolute right-4 top-4 rounded-lg p-1.5 text-[#475569] hover:bg-[#F1F5F9] hover:text-[#1E293B] cursor-pointer"
          aria-label="Cerrar"
        >
          <X className="h-4 w-4" />
        </button>

        {!submitted ? (
          <form onSubmit={handleSubmit} className="space-y-4">
            <span className="font-mono-tech text-[10px] font-semibold uppercase tracking-widest text-[#0047FF]">
              RED DE ALIADOS CAUCHOTRACK
            </span>
            <h3 className="font-display text-xl font-bold text-[#0F1115]">
              Registrar Cauchera Aliada
            </h3>
            <p className="text-xs text-[#475569]">
              Conecta tu taller como punto de instalación aliado con despacho desde nuestros galpones.
            </p>

            <div className="space-y-3">
              <input
                required
                type="text"
                value={shopName}
                onChange={(e) => setShopName(e.target.value)}
                placeholder="Nombre de la cauchera"
                className="w-full rounded-xl border border-[#CBD5E1] bg-white/85 px-3.5 py-2.5 text-sm text-[#1E293B] placeholder-[#475569]/60 outline-none focus:border-[#0047FF]"
              />
              <input
                required
                type="text"
                value={zone}
                onChange={(e) => setZone(e.target.value)}
                placeholder="Zona / Dirección (Ej. Las Mercedes)"
                className="w-full rounded-xl border border-[#CBD5E1] bg-white/85 px-3.5 py-2.5 text-sm text-[#1E293B] placeholder-[#475569]/60 outline-none focus:border-[#0047FF]"
              />
              <input
                required
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Teléfono / WhatsApp de contacto"
                className="w-full rounded-xl border border-[#CBD5E1] bg-white/85 px-3.5 py-2.5 text-sm text-[#1E293B] placeholder-[#475569]/60 outline-none focus:border-[#0047FF]"
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-xl bg-[#0047FF] py-3 text-sm font-bold text-white shadow-[0_8px_20px_rgba(0,71,255,0.3)] hover:bg-[#003ce0] cursor-pointer"
            >
              Enviar Solicitud de Afiliación
            </button>
          </form>
        ) : (
          <div className="space-y-4 py-2 text-center">
            <ShieldCheck className="mx-auto h-12 w-12 text-[#059669]" />
            <h3 className="font-display text-xl font-bold text-[#0F1115]">
              ¡Solicitud Recibida!
            </h3>
            <p className="text-xs text-[#475569]">
              Nuestro equipo técnico verificará tus datos y te contactará en menos de 24 horas para
              activar tu punto aliado en el radar.
            </p>
            <button
              onClick={() => {
                setSubmitted(false);
                onClose();
              }}
              className="w-full rounded-xl border border-[#CBD5E1] bg-[#F1F5F9] py-2.5 text-xs font-semibold text-[#1E293B] hover:bg-white cursor-pointer"
            >
              Cerrar
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

interface TireMeasureGuideModalProps {
  open: boolean;
  onClose: () => void;
}

export const TireMeasureGuideModal: React.FC<TireMeasureGuideModalProps> = ({ open, onClose }) => {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F1115]/40 p-4 backdrop-blur-sm">
      <div className="relative w-full max-w-md rounded-2xl glass-card p-6 shadow-2xl">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 rounded-lg p-1.5 text-[#475569] hover:bg-[#F1F5F9] hover:text-[#1E293B] cursor-pointer"
          aria-label="Cerrar"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="space-y-4">
          <span className="font-mono-tech text-[10px] font-semibold uppercase tracking-widest text-[#0047FF]">
            MICRO-GUÍA VISUAL
          </span>
          <h3 className="font-display text-xl font-bold text-[#0F1115]">
            ¿Dónde leer la medida de tu caucho?
          </h3>
          <p className="text-xs text-[#475569]">
            Búscalo grabado en relieve en el costado lateral de goma de cualquiera de tus cauchos:
          </p>

          {/* Clean Vector Sidewall Diagram */}
          <div className="rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] p-4">
            <div className="flex items-center justify-center gap-1 font-mono-tech text-2xl font-bold tracking-tight">
              <span className="rounded-md bg-[#0047FF]/10 px-2 py-1 text-[#0047FF]">185</span>
              <span className="text-[#94A3B8]">/</span>
              <span className="rounded-md bg-[#059669]/10 px-2 py-1 text-[#059669]">60</span>
              <span className="rounded-md bg-[#0F1115]/10 px-2 py-1 text-[#0F1115] ml-1">R14</span>
            </div>

            <div className="mt-4 space-y-2 text-xs">
              <div className="flex items-center justify-between rounded-lg bg-white px-3 py-2 border border-slate-900/10">
                <span className="font-mono-tech font-bold text-[#0047FF]">185</span>
                <span className="text-[#475569]">Ancho de la banda en milímetros</span>
              </div>
              <div className="flex items-center justify-between rounded-lg bg-white px-3 py-2 border border-slate-900/10">
                <span className="font-mono-tech font-bold text-[#059669]">60</span>
                <span className="text-[#475569]">Altura del perfil (% del ancho)</span>
              </div>
              <div className="flex items-center justify-between rounded-lg bg-white px-3 py-2 border border-slate-900/10">
                <span className="font-mono-tech font-bold text-[#0F1115]">R14</span>
                <span className="text-[#475569]">Diámetro del rin en pulgadas</span>
              </div>
            </div>
          </div>

          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
              'Hola TIRETRACK, te envío una foto del costado de mi caucho para que me confirmes la medida exacta.'
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#CBD5E1] bg-[#F1F5F9] py-2.5 text-xs font-bold text-[#1E293B] transition-colors hover:bg-white"
          >
            <MessageCircle className="h-4 w-4 text-[#10B981]" />
            Enviar foto de mi caucho por WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
};

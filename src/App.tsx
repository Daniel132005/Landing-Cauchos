import { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CARACAS_CENTER, TireOffer, TireType } from './data/tiresData';
import { TelemetryRuler } from './components/TelemetryRuler';
import { Navbar } from './components/Navbar';
import { HeroSearcher } from './components/HeroSearcher';
import { ScrollytellingAbout } from './components/ScrollytellingAbout';
import { HorizontalTireShowcase } from './components/HorizontalTireShowcase';
import { BrakingTelemetrySection } from './components/BrakingTelemetrySection';
import { LogisticsPathSection } from './components/LogisticsPathSection';
import { WhyChooseUsBento } from './components/WhyChooseUsBento';
import { FinalCtaAndFooter } from './components/FinalCtaAndFooter';
import { ReserveModal, PartnerModal } from './components/TacticalModals';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const lenisRef = useRef<Lenis | null>(null);
  const [reserveOffer, setReserveOffer] = useState<TireOffer | null>(null);
  const [partnerModalOpen, setPartnerModalOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<TireType>('Urbano');
  const [maxBudget, setMaxBudget] = useState(190);
  const [userLocation, setUserLocation] = useState<[number, number]>(CARACAS_CENTER);
  const [gpsStatus, setGpsStatus] = useState<'default' | 'active' | 'denied'>('default');
  const watchIdRef = useRef<number | null>(null);

  const requestGps = () => {
    if (!('geolocation' in navigator)) {
      setGpsStatus('denied');
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setUserLocation([pos.coords.latitude, pos.coords.longitude]);
        setGpsStatus('active');
        if (watchIdRef.current === null) {
          watchIdRef.current = navigator.geolocation.watchPosition(
            (p) => setUserLocation([p.coords.latitude, p.coords.longitude]),
            () => {},
            { enableHighAccuracy: true, maximumAge: 10000 }
          );
        }
      },
      () => {
        setGpsStatus('denied');
      },
      { enableHighAccuracy: true, timeout: 8000 }
    );
  };

  useEffect(() => {
    return () => {
      if (watchIdRef.current !== null && 'geolocation' in navigator) {
        navigator.geolocation.clearWatch(watchIdRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: -80 });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative min-h-screen bg-[#E6E9EF] text-[#0F1115] bg-tech-grid">
      {/* Subtle Ambient Telemetry Glow */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-40 left-1/2 h-[420px] w-[680px] -translate-x-1/2 rounded-full bg-[#0047FF]/[0.06] blur-[140px]" />
      </div>

      {/* Left-Edge Caliper Telemetry Ruler */}
      <TelemetryRuler />

      {/* Floating Glassmorphism Navbar */}
      <Navbar
        onOpenPartnerModal={() => setPartnerModalOpen(true)}
        onNavigate={scrollToSection}
        gpsStatus={gpsStatus}
        onRequestGps={requestGps}
      />

      {/* Main Content */}
      <main className="relative z-10">
        <HeroSearcher
          userLocation={userLocation}
          gpsStatus={gpsStatus}
          onRequestGps={requestGps}
          onOpenReserveModal={(offer) => setReserveOffer(offer)}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          maxBudget={maxBudget}
          onMaxBudgetChange={setMaxBudget}
        />
        <ScrollytellingAbout />
        <HorizontalTireShowcase
          onSelectCategory={(cat) => {
            setActiveCategory(cat);
            scrollToSection('buscador');
          }}
        />
        <BrakingTelemetrySection
          onFilterTier={(budget) => {
            setMaxBudget(budget);
            scrollToSection('buscador');
          }}
        />
        <LogisticsPathSection />
        <WhyChooseUsBento />
        <FinalCtaAndFooter
          onScrollToSearch={() => scrollToSection('buscador')}
          onOpenPartnerModal={() => setPartnerModalOpen(true)}
        />
      </main>

      {/* Tactical Glassmorphism Modals */}
      <ReserveModal
        offer={reserveOffer}
        userLocation={userLocation}
        onClose={() => setReserveOffer(null)}
      />
      <PartnerModal open={partnerModalOpen} onClose={() => setPartnerModalOpen(false)} />
    </div>
  );
}

export default App;

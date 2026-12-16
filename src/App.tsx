import { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CARACAS_CENTER, TireOffer, TireType } from './data/tiresData';
import { TelemetryRuler } from './components/TelemetryRuler';
import { Navbar } from './components/Navbar';
import { HeroSearcher } from './components/HeroSearcher';
import { ScrollytellingAbout } from './components/ScrollytellingAbout';
import { BrakingTelemetrySection } from './components/BrakingTelemetrySection';
import { WhyChooseUsBento } from './components/WhyChooseUsBento';
import { FinalCtaAndFooter, Footer } from './components/FinalCtaAndFooter';
import { ReserveModal } from './components/TacticalModals';
import { TechnicalWallpaper } from './components/TechnicalWallpaper';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const lenisRef = useRef<Lenis | null>(null);
  const [reserveOffer, setReserveOffer] = useState<TireOffer | null>(null);
  const [activeCategory, setActiveCategory] = useState<TireType>('Urbano');
  const [maxBudget, setMaxBudget] = useState(190);
  const [userLocation, setUserLocation] = useState<[number, number]>(CARACAS_CENTER);
  const [gpsStatus, setGpsStatus] = useState<'default' | 'active' | 'denied'>('default');
  const [gpsTriggerCount, setGpsTriggerCount] = useState(0);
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
        setGpsTriggerCount((c) => c + 1);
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
    if ('permissions' in navigator) {
      navigator.permissions
        .query({ name: 'geolocation' })
        .then((res) => {
          if (res.state === 'granted') {
            requestGps();
          }
        })
        .catch(() => {});
    }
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
    <div className="relative min-h-screen w-full overflow-x-hidden text-[#0F1115]">
      <TechnicalWallpaper />

      {/* Left-Edge Caliper Telemetry Ruler */}
      <TelemetryRuler />

      {/* Floating Glassmorphism Navbar */}
      <Navbar
        onNavigate={scrollToSection}
        gpsStatus={gpsStatus}
        onRequestGps={requestGps}
      />

      {/* Main Content with 8px-grid uniform vertical rhythm (space-y-16 = 64px) */}
      <main className="relative z-10 mx-auto max-w-7xl space-y-16 px-4 pb-16 sm:px-6 lg:px-8 xl:pl-16">
        <HeroSearcher
          userLocation={userLocation}
          gpsStatus={gpsStatus}
          gpsTriggerCount={gpsTriggerCount}
          onRequestGps={requestGps}
          onOpenReserveModal={(offer) => setReserveOffer(offer)}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          maxBudget={maxBudget}
          onMaxBudgetChange={setMaxBudget}
        />
        <ScrollytellingAbout />
        <BrakingTelemetrySection
          onFilterTier={(budget) => {
            setMaxBudget(budget);
            scrollToSection('buscador');
          }}
        />
        <WhyChooseUsBento />
        <FinalCtaAndFooter
          onScrollToSearch={() => scrollToSection('buscador')}
        />
      </main>

      <Footer />

      {/* Tactical Glassmorphism Modal */}
      <ReserveModal
        offer={reserveOffer}
        userLocation={userLocation}
        onClose={() => setReserveOffer(null)}
      />
    </div>
  );
}

export default App;

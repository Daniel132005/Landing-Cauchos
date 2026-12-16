import React, { useEffect, useState } from 'react';

const MARKS = [
  { label: '0m', threshold: 0 },
  { label: '500m', threshold: 0.25 },
  { label: '1km', threshold: 0.5 },
  { label: '3km', threshold: 0.75 },
  { label: '5km', threshold: 0.96 },
];

export const TelemetryRuler: React.FC = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let rafId = 0;
    const updateScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      setProgress(pct);
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateScroll);
    };

    updateScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <aside
      aria-hidden="true"
      className="pointer-events-none fixed left-3 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-start gap-8 xl:flex"
    >
      <div className="relative flex h-72 flex-col justify-between py-2">
        {/* Background track */}
        <div className="absolute left-[7px] top-0 bottom-0 w-px bg-[#0F1115]/15" />
        {/* Active progress bar */}
        <div
          className="absolute left-[7px] top-0 w-px bg-[#0047FF] shadow-[0_0_8px_rgba(0,71,255,0.45)] gpu-accelerated"
          style={{
            height: `${progress * 100}%`,
          }}
        />
        {/* Moving caliper needle */}
        <div
          className="absolute left-0 h-3 w-3.5 -translate-y-1/2 rounded-xs border border-[#0047FF] bg-[#0047FF]/15 shadow-[0_0_10px_rgba(0,71,255,0.35)] gpu-accelerated"
          style={{
            top: `${progress * 100}%`,
          }}
        />

        {MARKS.map((mark) => {
          const active = progress >= mark.threshold;
          return (
            <div key={mark.label} className="relative flex items-center gap-2.5 pl-1">
              <span
                className={`h-px w-2.5 transition-colors duration-200 ${
                  active ? 'bg-[#0047FF]' : 'bg-[#0F1115]/25'
                }`}
              />
              <span
                className={`font-mono-tech text-[10px] tracking-wider transition-colors duration-200 ${
                  active ? 'font-semibold text-[#0047FF]' : 'text-[#475569]/70'
                }`}
              >
                {mark.label}
              </span>
            </div>
          );
        })}
      </div>
    </aside>
  );
};

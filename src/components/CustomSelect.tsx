import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronDown, Check, Search } from 'lucide-react';

interface CustomSelectProps {
  label: string;
  value: string;
  options: readonly string[] | string[];
  onChange: (val: string) => void;
  searchPlaceholder?: string;
  mono?: boolean;
}

export const CustomSelect: React.FC<CustomSelectProps> = ({
  label,
  value,
  options,
  onChange,
  searchPlaceholder = 'Buscar...',
  mono = true,
}) => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseDown = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleMouseDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleMouseDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const filteredOptions = useMemo(() => {
    if (!query.trim()) return options;
    const q = query.toLowerCase();
    return options.filter((opt) => opt.toLowerCase().includes(q));
  }, [options, query]);

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => {
          setOpen((prev) => !prev);
          setQuery('');
        }}
        className="flex w-full items-center justify-between rounded-xl border border-[#0F1115]/10 bg-white/85 px-3.5 py-2 text-left transition-colors hover:border-[#0047FF]/40 cursor-pointer"
      >
        <div>
          <span className="block font-mono-tech text-[10px] font-semibold uppercase tracking-wider text-[#475569]">
            {label}
          </span>
          <span
            className={`mt-0.5 block text-base font-bold text-[#0F1115] ${
              mono ? 'font-mono-tech' : 'font-display'
            }`}
          >
            {value}
          </span>
        </div>
        <ChevronDown
          className={`h-4 w-4 text-[#475569] transition-transform duration-200 ${
            open ? 'rotate-180 text-[#0047FF]' : ''
          }`}
        />
      </button>

      {open && (
        <div className="absolute left-0 top-full z-50 mt-2 w-full overflow-hidden rounded-xl border border-slate-200/80 bg-white/95 shadow-xl backdrop-blur-xl">
          {options.length > 6 && (
            <div className="border-b border-slate-200/70 p-2">
              <div className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-[#F8FAFC] px-2.5 py-1.5">
                <Search className="h-3.5 w-3.5 shrink-0 text-[#475569]" />
                <input
                  type="text"
                  autoFocus
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={searchPlaceholder}
                  className="w-full bg-transparent text-xs text-[#0F1115] placeholder-[#94A3B8] outline-none"
                />
              </div>
            </div>
          )}

          <div className="max-h-[230px] overflow-y-auto p-1.5">
            {filteredOptions.length === 0 ? (
              <div className="px-3 py-2 text-xs text-[#475569]">Sin resultados</div>
            ) : (
              filteredOptions.map((opt) => {
                const isSelected = opt === value;
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => {
                      onChange(opt);
                      setOpen(false);
                      setQuery('');
                    }}
                    className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#F0F9FF] text-[#0047FF]'
                        : 'text-[#1E293B] hover:bg-[#F1F5F9]'
                    } ${mono ? 'font-mono-tech' : 'font-display'}`}
                  >
                    <span>{opt}</span>
                    {isSelected && <Check className="h-3.5 w-3.5 text-[#0047FF]" />}
                  </button>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
};

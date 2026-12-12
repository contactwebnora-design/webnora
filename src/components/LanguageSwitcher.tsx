import { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, Globe } from 'lucide-react';
import { LANGUAGES, Language } from '../i18n/translations';

interface LanguageSwitcherProps {
  language: Language;
  onChange: (lang: Language) => void;
  label: string;
}

export function LanguageSwitcher({
  language,
  onChange,
  label,
}: LanguageSwitcherProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleOutsideClick);
    window.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      window.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const current = LANGUAGES.find((item) => item.code === language) ?? LANGUAGES[0];

  return (
    <div ref={containerRef} className="relative shrink-0">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`${label}: ${current.label}`}
        className="inline-flex items-center gap-2 min-h-[40px] px-3.5 py-1.5 rounded-full border border-[#7C8CC8]/25 bg-white/[0.03] text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:border-[#3B82F6]/60 hover:bg-[#3B82F6]/10"
      >
        <Globe className="w-4 h-4 text-[#60A5FA] shrink-0" aria-hidden="true" />
        <span>{current.short}</span>
        <ChevronDown
          className={`w-3.5 h-3.5 text-[#A8B1CC] transition-transform duration-200 ${
            open ? 'rotate-180' : ''
          }`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <ul
          role="listbox"
          aria-label={label}
          className="absolute right-0 mt-2 w-44 rounded-2xl bg-[#171D38] border border-[#7C8CC8]/25 shadow-2xl py-1.5 z-50"
        >
          {LANGUAGES.map((item) => {
            const active = item.code === language;
            return (
              <li key={item.code}>
                <button
                  type="button"
                  role="option"
                  aria-selected={active}
                  onClick={() => {
                    onChange(item.code);
                    setOpen(false);
                  }}
                  className={`w-full px-4 py-2.5 text-left text-sm flex items-center justify-between gap-2 transition-colors ${
                    active
                      ? 'text-white bg-[#3B82F6]/15 font-bold'
                      : 'text-[#A8B1CC] hover:text-white hover:bg-white/[0.05] font-medium'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <span className="text-xs font-bold tracking-wider text-[#60A5FA] w-5">
                      {item.short}
                    </span>
                    <span>{item.label}</span>
                  </span>
                  {active && (
                    <Check className="w-4 h-4 text-[#3B82F6]" aria-hidden="true" />
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

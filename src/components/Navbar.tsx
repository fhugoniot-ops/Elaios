import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { Language } from '../utils/allocation';
import type { TranslationSchema } from '../i18n/translations';

interface NavbarProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  t: TranslationSchema['nav'];
}

export function Navbar({ lang, onChangeLang, t }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { href: '#maison', label: t.maisonFormats },
    { href: '#domaines', label: t.estates },
    { href: '#aop', label: t.aopBenefits },
    { href: '#allocation', label: t.allocationContact },
  ];

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-[#F8F5EE]/95 backdrop-blur-sm border-b border-[#B89758]/35">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-2 sm:gap-4 lg:gap-8">
        {/* Zone 1: Single-line typographic brand wordmark */}
        <a
          href="#top"
          onClick={handleLinkClick}
          className="font-serif text-[15px] sm:text-xl font-semibold tracking-[0.11em] sm:tracking-[0.16em] text-[#1E3524] whitespace-nowrap shrink-0 hover:text-[#2F4936] transition-colors"
        >
          {t.brand}
        </a>

        {/* Zone 2: 4 concise single-line text links */}
        <nav
          aria-label="Navigation principale"
          className="hidden md:flex items-center gap-6 lg:gap-8 text-[13px] tracking-[0.04em] text-[#2B2E2A]"
        >
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="py-1 border-b border-transparent hover:border-[#B89758] hover:text-[#1E3524] transition-colors whitespace-nowrap shrink-0"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Language switcher FR | EN (+ mobile menu button on small screens) */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <div
            role="group"
            aria-label="Language"
            className="flex items-center border border-[#B89758]/60 bg-[#F1ECE1]/70"
          >
            <button
              type="button"
              onClick={() => onChangeLang('fr')}
              aria-label={t.langLabelFr}
              aria-pressed={lang === 'fr'}
              className={`px-2 sm:px-2.5 py-1.5 min-h-[36px] text-[11px] sm:text-xs tracking-[0.1em] sm:tracking-[0.12em] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                lang === 'fr'
                  ? 'bg-[#1E3524] text-[#F8F5EE]'
                  : 'text-[#1E3524] hover:bg-[#E7E0D1]'
              }`}
            >
              FR
            </button>
            <span className="w-px h-4 bg-[#B89758]/40" aria-hidden="true" />
            <button
              type="button"
              onClick={() => onChangeLang('en')}
              aria-label={t.langLabelEn}
              aria-pressed={lang === 'en'}
              className={`px-2 sm:px-2.5 py-1.5 min-h-[36px] text-[11px] sm:text-xs tracking-[0.1em] sm:tracking-[0.12em] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                lang === 'en'
                  ? 'bg-[#1E3524] text-[#F8F5EE]'
                  : 'text-[#1E3524] hover:bg-[#E7E0D1]'
              }`}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? t.menuCloseLabel : t.menuOpenLabel}
            className="md:hidden inline-flex items-center justify-center w-9 h-9 border border-[#B89758]/50 text-[#1E3524] hover:bg-[#F1ECE1] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden bg-[#F8F5EE] border-b border-[#B89758]/40 px-5 py-4 flex flex-col gap-1"
        >
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={handleLinkClick}
              className="py-3 px-2 text-sm tracking-[0.04em] text-[#1E3524] border-b border-[#B89758]/20 last:border-b-0 hover:bg-[#F1ECE1] transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}

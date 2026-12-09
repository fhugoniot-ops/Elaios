import type { Language } from '../utils/allocation';
import type { TranslationSchema } from '../i18n/translations';
import { MeanderDivider } from './MeanderDivider';

interface FooterProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  t: TranslationSchema['footer'];
}

export function Footer({ lang, onChangeLang, t }: FooterProps) {
  return (
    <footer className="pt-8 pb-14 bg-[#F1ECE1]/60">
      <MeanderDivider className="mb-12" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-[#B89758]/35">
          <div className="md:col-span-5">
            <p className="font-serif text-xl tracking-[0.16em] font-semibold text-[#1E3524]">
              ELAIOS — KALAMATA
            </p>
            <p className="mt-3 text-xs uppercase tracking-[0.16em] text-[#7A5E29] font-medium">
              {t.storageTitle}
            </p>
            <p className="mt-1.5 text-sm font-light leading-relaxed text-[#2B2E2A] max-w-md">
              {t.storageText}
            </p>
          </div>

          <div className="md:col-span-5 flex flex-col justify-end">
            <p className="text-sm text-[#1E3524] font-normal">
              {t.legalLine}
            </p>
            <p className="mt-2 text-sm font-light text-[#2B2E2A]">
              {t.contactLabel}{' '}
              <a
                href="mailto:bonjour@elaios.ch"
                className="underline decoration-[#B89758] underline-offset-4 hover:text-[#1E3524] transition-colors"
              >
                bonjour@elaios.ch
              </a>
            </p>
          </div>

          <div className="md:col-span-2 flex md:justify-end items-end">
            <div
              role="group"
              aria-label="Footer language"
              className="inline-flex items-center border border-[#B89758]/60 bg-[#F8F5EE]"
            >
              <button
                type="button"
                onClick={() => onChangeLang('fr')}
                aria-pressed={lang === 'fr'}
                className={`px-3 py-1.5 min-h-[36px] text-xs tracking-[0.12em] font-medium transition-colors cursor-pointer ${
                  lang === 'fr'
                    ? 'bg-[#1E3524] text-[#F8F5EE]'
                    : 'text-[#1E3524] hover:bg-[#F1ECE1]'
                }`}
              >
                FR
              </button>
              <span className="w-px h-4 bg-[#B89758]/40" aria-hidden="true" />
              <button
                type="button"
                onClick={() => onChangeLang('en')}
                aria-pressed={lang === 'en'}
                className={`px-3 py-1.5 min-h-[36px] text-xs tracking-[0.12em] font-medium transition-colors cursor-pointer ${
                  lang === 'en'
                    ? 'bg-[#1E3524] text-[#F8F5EE]'
                    : 'text-[#1E3524] hover:bg-[#F1ECE1]'
                }`}
              >
                EN
              </button>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs tracking-[0.1em] text-[#555953]">
          <span>{t.copyright}</span>
          <span>{t.originLine}</span>
        </div>
      </div>
    </footer>
  );
}

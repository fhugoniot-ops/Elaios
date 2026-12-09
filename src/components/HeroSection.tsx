import { useState } from 'react';
import { ArrowDownRight } from 'lucide-react';
import type { TranslationSchema } from '../i18n/translations';
import heroImg from '../assets/images/hero_messenia_grove_1796821283573.jpg';

const labelImgSrc = `${import.meta.env.BASE_URL}assets/aistudio/Gemini_Generated_Image_aeruu7aeruu7aeru_f19884d1.jpeg`;

interface HeroSectionProps {
  t: TranslationSchema['hero'];
}

export function HeroSection({ t }: HeroSectionProps) {
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [labelImgFailed, setLabelImgFailed] = useState(false);

  return (
    <section id="top" className="pt-24 sm:pt-28 pb-16 sm:pb-20">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Top split layout: editorial manifesto left, Messenia grove + label specimen right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between py-2">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-[#7A5E29] font-medium mb-5">
                {t.kicker}
              </p>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.5rem] font-medium leading-[1.08] tracking-[-0.01em] text-[#1E3524] text-balance">
                {t.headline}
              </h1>

              <p className="mt-6 text-base sm:text-[17px] font-light leading-[1.7] text-[#2B2E2A] max-w-xl">
                {t.subtitle}
              </p>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#maison"
                className="inline-flex items-center justify-center px-5 sm:px-6 py-3.5 bg-[#1E3524] text-[#F8F5EE] text-xs uppercase tracking-[0.14em] sm:tracking-[0.16em] font-medium border border-[#1E3524] hover:bg-[#2F4936] transition-colors whitespace-nowrap shrink-0"
              >
                {t.ctaFormats}
              </a>
              <a
                href="#allocation"
                className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3.5 bg-transparent text-[#1E3524] text-xs uppercase tracking-[0.14em] sm:tracking-[0.16em] font-medium border border-[#B89758] hover:bg-[#F1ECE1] transition-colors whitespace-nowrap shrink-0"
              >
                <span>{t.ctaAllocation}</span>
                <ArrowDownRight className="w-3.5 h-3.5 text-[#7A5E29]" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 relative min-w-0">
            <div className="relative h-full min-h-[300px] sm:min-h-[400px] border border-[#B89758]/45 bg-[#F1ECE1] overflow-hidden">
              {!heroImgFailed ? (
                <img
                  src={heroImg}
                  alt={t.imageAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgFailed(true)}
                  className="w-full h-full object-cover object-center"
                />
              ) : (
                <div className="w-full h-full min-h-[300px] flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#F1ECE1] to-[#E6DEC8]">
                  <span className="font-serif text-3xl tracking-[0.15em] text-[#1E3524]">
                    ELAIOS
                  </span>
                  <span className="mt-2 text-xs uppercase tracking-[0.2em] text-[#7A5E29]">
                    Messenia · Peloponnese
                  </span>
                </div>
              )}

              {/* Subtle archival label specimen inset in bottom-right corner on desktop */}
              {!labelImgFailed && (
                <figure className="hidden sm:block absolute bottom-4 right-4 w-40 bg-[#F8F5EE] p-1.5 border border-[#B89758]/70 shadow-md">
                  <img
                    src={labelImgSrc}
                    alt={t.labelImageAlt}
                    referrerPolicy="no-referrer"
                    onError={() => setLabelImgFailed(true)}
                    className="w-full h-auto block"
                  />
                  <figcaption className="mt-1.5 text-[10px] tracking-[0.1em] uppercase text-center text-[#1E3524] whitespace-nowrap">
                    {t.labelCaption}
                  </figcaption>
                </figure>
              )}
            </div>
          </div>
        </div>

        {/* Full-width horizontal Vintage Traceability ledger strip */}
        <div
          aria-label={t.traceabilityTitle}
          className="mt-10 sm:mt-12 bg-[#F1ECE1] border border-[#B89758]/50 px-5 sm:px-8 py-5"
        >
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <span className="font-serif italic text-lg text-[#1E3524] shrink-0">
              {t.traceabilityTitle}
            </span>
            <dl className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-x-6 gap-y-3 flex-1 lg:max-w-4xl">
              {t.traceabilityItems.map((item) => (
                <div
                  key={item.label}
                  className="border-t lg:border-t-0 lg:border-l border-[#B89758]/35 pt-2 lg:pt-0 lg:pl-4 first:border-0 first:pl-0"
                >
                  <dt className="text-[11px] uppercase tracking-[0.16em] text-[#555953]">
                    {item.label}
                  </dt>
                  <dd className="mt-0.5 text-sm font-medium text-[#1E3524] tabular-nums">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}

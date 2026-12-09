import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import type { TranslationSchema } from '../i18n/translations';
import bottle500mlImg from '../assets/images/bottle_elaios_500ml_1796821283975.jpg';
import bottle1000mlImg from '../assets/images/bottle_elaios_1000ml_1796821283321.jpg';

const FORMAT_IMAGES: Record<'500ml' | '1l', string> = {
  '500ml': bottle500mlImg,
  '1l': bottle1000mlImg,
};

interface FormatsSectionProps {
  t: TranslationSchema['formats'];
  onSelectFormat: (formatId: '500ml' | '1l') => void;
}

export function FormatsSection({ t, onSelectFormat }: FormatsSectionProps) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <section id="maison" className="py-16 sm:py-24 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-12 sm:mb-14">
          <p className="text-xs uppercase tracking-[0.22em] text-[#7A5E29] font-medium mb-3">
            {t.sectionKicker}
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-medium text-[#1E3524] leading-[1.15] text-balance">
            {t.sectionTitle}
          </h2>
          <p className="mt-4 text-base font-light leading-[1.7] text-[#2B2E2A]">
            {t.sectionSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10 items-stretch">
          {t.items.map((item) => {
            const hasFailed = Boolean(failedImages[item.id]);
            return (
              <article
                key={item.id}
                className="flex flex-col bg-[#F1ECE1]/70 border border-[#B89758]/45 transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div className="aspect-[4/3] w-full bg-[#E9E2D2] border-b border-[#B89758]/35 overflow-hidden">
                  {!hasFailed ? (
                    <img
                      src={FORMAT_IMAGES[item.id]}
                      alt={item.imageAlt}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [item.id]: true }))
                      }
                      className="w-full h-full object-cover object-center"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center">
                      <span className="font-serif text-2xl tracking-[0.14em] text-[#1E3524]">
                        ELAIOS
                      </span>
                      <span className="mt-1 text-xs uppercase tracking-[0.18em] text-[#7A5E29]">
                        {item.volume}
                      </span>
                    </div>
                  )}
                </div>

                <div className="flex-1 p-6 sm:p-8 flex flex-col justify-between">
                  <div>
                    <div className="flex items-baseline justify-between gap-4 border-b border-[#B89758]/30 pb-4">
                      <div>
                        <h3 className="font-serif text-2xl sm:text-[1.75rem] font-medium text-[#1E3524] leading-snug">
                          {item.name}
                        </h3>
                        <p className="mt-1 text-xs uppercase tracking-[0.18em] text-[#7A5E29] font-medium">
                          {item.volume}
                        </p>
                      </div>
                      <div className="text-right shrink-0">
                        <span className="font-serif text-2xl sm:text-[1.75rem] font-semibold text-[#1E3524] tabular-nums">
                          {item.price}
                        </span>
                        <span className="block text-[11px] uppercase tracking-[0.14em] text-[#555953]">
                          {t.vatNote}
                        </span>
                      </div>
                    </div>

                    <p className="mt-4 text-xs uppercase tracking-[0.12em] text-[#555953]">
                      {item.specLine}
                    </p>

                    <p className="mt-4 text-[15px] font-light leading-[1.7] text-[#2B2E2A]">
                      {item.description}
                    </p>

                    <p className="mt-3 font-serif italic text-base text-[#1E3524]/90">
                      {item.usageNote}
                    </p>
                  </div>

                  <div className="mt-7 pt-5 border-t border-[#B89758]/30">
                    <button
                      type="button"
                      onClick={() => onSelectFormat(item.id)}
                      className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-[#1E3524] text-[#F8F5EE] text-xs uppercase tracking-[0.16em] font-medium hover:bg-[#2F4936] transition-colors cursor-pointer"
                    >
                      <span>{t.reserveCta}</span>
                      <span aria-hidden="true" className="text-[#B89758]">
                        ·
                      </span>
                      <span className="tabular-nums">{item.volume}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#B89758]" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

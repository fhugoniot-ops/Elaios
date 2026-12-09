import { useState } from 'react';
import type { TranslationSchema } from '../i18n/translations';
import harvestImg from '../assets/images/harvest_koroneiki_olives_1796821284287.jpg';

interface EstatesSectionProps {
  t: TranslationSchema['estates'];
}

export function EstatesSection({ t }: EstatesSectionProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section id="domaines" className="py-16 sm:py-24 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Left column: Editorial intro + Documentary harvest photograph */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-8">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-[#7A5E29] font-medium mb-3">
                {t.sectionKicker}
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#1E3524] leading-[1.15] text-balance">
                {t.sectionTitle}
              </h2>
              <p className="mt-5 text-[15px] sm:text-base font-light leading-[1.75] text-[#2B2E2A]">
                {t.sectionIntro}
              </p>
            </div>

            <figure className="border border-[#B89758]/45 bg-[#F1ECE1]">
              <div className="aspect-[4/3] w-full overflow-hidden">
                {!imgFailed ? (
                  <img
                    src={harvestImg}
                    alt={t.imageAlt}
                    referrerPolicy="no-referrer"
                    onError={() => setImgFailed(true)}
                    className="w-full h-full object-cover object-center"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center p-8 text-center bg-[#EBE4D3]">
                    <span className="font-serif italic text-xl text-[#1E3524]">
                      Messenia · Harvest 2026/2027
                    </span>
                  </div>
                )}
              </div>
              <figcaption className="px-4 py-3 text-xs font-serif italic text-[#4B524A] border-t border-[#B89758]/30">
                {t.imageCaption}
              </figcaption>
            </figure>
          </div>

          {/* Right column: 3 Quality commitment pillars */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-6">
            {t.pillars.map((pillar) => (
              <article
                key={pillar.index}
                className="flex-1 bg-[#F1ECE1]/75 border border-[#B89758]/40 p-6 sm:p-8 flex flex-col justify-center"
              >
                <div className="flex items-baseline gap-4">
                  <span className="font-serif italic text-2xl text-[#7A5E29] tabular-nums shrink-0">
                    {pillar.index}.
                  </span>
                  <div>
                    <h3 className="font-serif text-2xl font-medium text-[#1E3524] leading-snug">
                      {pillar.title}
                    </h3>
                    <p className="mt-3 text-[15px] font-light leading-[1.75] text-[#2B2E2A]">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

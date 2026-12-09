import type { TranslationSchema } from '../i18n/translations';

interface AopBenefitsSectionProps {
  t: TranslationSchema['aop'];
}

export function AopBenefitsSection({ t }: AopBenefitsSectionProps) {
  return (
    <section id="aop" className="py-16 sm:py-24 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Top block: AOP Kalamata explanation + Sensory profile */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 pb-14 border-b border-[#B89758]/35">
          <div className="lg:col-span-7">
            <p className="text-xs uppercase tracking-[0.22em] text-[#7A5E29] font-medium mb-3">
              {t.sectionKicker}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#1E3524] leading-[1.15] text-balance">
              {t.sectionTitle}
            </h2>
            <p className="mt-4 font-serif italic text-xl text-[#1E3524]/90 leading-relaxed">
              {t.pdoHeading}
            </p>
            <div className="mt-5 space-y-4 text-[15px] sm:text-base font-light leading-[1.75] text-[#2B2E2A] max-w-2xl">
              <p>{t.pdoBody1}</p>
              <p>{t.pdoBody2}</p>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-center">
            <div className="bg-[#F1ECE1] border border-[#B89758]/50 p-6 sm:p-8">
              <p className="text-xs uppercase tracking-[0.18em] text-[#7A5E29] font-medium pb-4 border-b border-[#B89758]/35">
                {t.sensoryNotesLabel}
              </p>
              <dl className="divide-y divide-[#B89758]/30">
                {t.sensoryNotes.map((note) => (
                  <div
                    key={note.label}
                    className="py-4 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-4"
                  >
                    <dt className="font-serif italic text-lg text-[#1E3524] shrink-0">
                      {note.label}
                    </dt>
                    <dd className="text-sm text-[#2B2E2A] sm:text-right">
                      {note.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>

        {/* Bottom block: 3 nutritional benefit cards */}
        <div className="pt-14">
          <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[#1E3524] mb-8">
            {t.benefitsTitle}
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {t.benefits.map((benefit) => (
              <article
                key={benefit.index}
                className="bg-[#F1ECE1]/70 border border-[#B89758]/40 p-6 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-3 pb-4 border-b border-[#B89758]/30">
                    <span className="font-serif italic text-xl text-[#7A5E29]">
                      {benefit.index}
                    </span>
                    <span className="text-[11px] uppercase tracking-[0.16em] text-[#555953]">
                      {benefit.metric}
                    </span>
                  </div>
                  <h4 className="mt-5 font-serif text-2xl font-medium text-[#1E3524] leading-snug">
                    {benefit.title}
                  </h4>
                  <p className="mt-3 text-[15px] font-light leading-[1.7] text-[#2B2E2A]">
                    {benefit.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

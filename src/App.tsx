import { useEffect, useRef, useState } from 'react';
import { TRANSLATIONS } from './i18n/translations';
import { type AllocationFormState, type Language } from './utils/allocation';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { MeanderDivider } from './components/MeanderDivider';
import { FormatsSection } from './components/FormatsSection';
import { EstatesSection } from './components/EstatesSection';
import { AopBenefitsSection } from './components/AopBenefitsSection';
import { AllocationSection } from './components/AllocationSection';
import { Footer } from './components/Footer';

export default function App() {
  const [lang, setLang] = useState<Language>('fr');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [formState, setFormState] = useState<AllocationFormState>({
    format: '500ml',
    qty500: 1,
    qty1000: 1,
    deliveryMode: 'lausanne',
    fullName: '',
    email: '',
    notes: '',
  });

  const nameInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const t = TRANSLATIONS[lang];

  const handleSelectFormatFromCard = (formatId: '500ml' | '1l') => {
    setSubmittedRef(null);
    setFormState((prev) => ({
      ...prev,
      format: formatId,
      qty500: formatId === '500ml' ? Math.max(1, prev.qty500) : prev.qty500,
      qty1000: formatId === '1l' ? Math.max(1, prev.qty1000) : prev.qty1000,
    }));

    const allocationEl = document.getElementById('allocation');
    if (allocationEl) {
      allocationEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    window.setTimeout(() => {
      nameInputRef.current?.focus({ preventScroll: true });
    }, 450);
  };

  return (
    <div className="min-h-screen bg-[#F8F5EE] text-[#2B2E2A] flex flex-col">
      <Navbar lang={lang} onChangeLang={setLang} t={t.nav} />

      <main className="flex-1">
        <HeroSection t={t.hero} />

        <MeanderDivider />
        <FormatsSection t={t.formats} onSelectFormat={handleSelectFormatFromCard} />

        <MeanderDivider />
        <EstatesSection t={t.estates} />

        <MeanderDivider />
        <AopBenefitsSection t={t.aop} />

        <MeanderDivider />
        <AllocationSection
          lang={lang}
          t={t.allocation}
          formState={formState}
          onChangeFormState={setFormState}
          submittedRef={submittedRef}
          onSetSubmittedRef={setSubmittedRef}
          nameInputRef={nameInputRef}
        />
      </main>

      <Footer lang={lang} onChangeLang={setLang} t={t.footer} />
    </div>
  );
}

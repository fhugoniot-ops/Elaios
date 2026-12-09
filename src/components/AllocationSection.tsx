import { useState, type FormEvent, type RefObject } from 'react';
import { Check, Copy, Mail, Minus, Plus, RotateCcw } from 'lucide-react';
import {
  buildAllocationMailto,
  calculateAllocationPricing,
  clampQuantity,
  formatAllocationSummaryText,
  generateAllocationReference,
  validateAllocationInput,
  type AllocationFormState,
  type AllocationValidationErrors,
  type BottleFormatChoice,
  type DeliveryMode,
  type Language,
} from '../utils/allocation';
import type { TranslationSchema } from '../i18n/translations';

interface AllocationSectionProps {
  lang: Language;
  t: TranslationSchema['allocation'];
  formState: AllocationFormState;
  onChangeFormState: (updater: (prev: AllocationFormState) => AllocationFormState) => void;
  submittedRef: string | null;
  onSetSubmittedRef: (refCode: string | null) => void;
  nameInputRef: RefObject<HTMLInputElement | null>;
}

export function AllocationSection({
  lang,
  t,
  formState,
  onChangeFormState,
  submittedRef,
  onSetSubmittedRef,
  nameInputRef,
}: AllocationSectionProps) {
  const [errors, setErrors] = useState<AllocationValidationErrors>({});
  const [copied, setCopied] = useState(false);

  const pricing = calculateAllocationPricing(formState);

  const handleFormatChange = (format: BottleFormatChoice) => {
    setErrors((prev) => ({ ...prev, quantity: undefined }));
    onChangeFormState((prev) => {
      if (format === '500ml') {
        return { ...prev, format, qty500: prev.qty500 > 0 ? prev.qty500 : 1 };
      }
      if (format === '1l') {
        return { ...prev, format, qty1000: prev.qty1000 > 0 ? prev.qty1000 : 1 };
      }
      return {
        ...prev,
        format: 'mixte',
        qty500: prev.qty500 > 0 ? prev.qty500 : 1,
        qty1000: prev.qty1000 > 0 ? prev.qty1000 : 1,
      };
    });
  };

  const handleQtyStep = (target: '500ml' | '1l', delta: number) => {
    setErrors((prev) => ({ ...prev, quantity: undefined }));
    onChangeFormState((prev) => {
      if (target === '500ml') {
        const min = prev.format === '500ml' ? 1 : 0;
        const next = Math.max(min, clampQuantity(prev.qty500 + delta));
        return { ...prev, qty500: next };
      }
      const min = prev.format === '1l' ? 1 : 0;
      const next = Math.max(min, clampQuantity(prev.qty1000 + delta));
      return { ...prev, qty1000: next };
    });
  };

  const handleDeliveryChange = (deliveryMode: DeliveryMode) => {
    onChangeFormState((prev) => ({ ...prev, deliveryMode }));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validateAllocationInput(formState, lang);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    const reference = generateAllocationReference(formState.fullName, pricing.totalBottles);
    onSetSubmittedRef(reference);
    setCopied(false);
  };

  const handleCopySummary = async () => {
    if (!submittedRef) return;
    const text = formatAllocationSummaryText(formState, submittedRef, lang);
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const mailtoUrl = submittedRef
    ? buildAllocationMailto(formState, submittedRef, lang)
    : '#';

  const summaryText = submittedRef
    ? formatAllocationSummaryText(formState, submittedRef, lang)
    : '';

  const tradeMailto = `mailto:partenaires@elaios.ch?subject=${encodeURIComponent(
    t.tradeEmailSubject
  )}`;

  return (
    <section id="allocation" className="py-16 sm:py-24 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs uppercase tracking-[0.22em] text-[#7A5E29] font-medium mb-3">
            {t.sectionKicker}
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-medium text-[#1E3524] leading-[1.15] text-balance">
            {t.sectionTitle}
          </h2>
          <p className="mt-4 text-base font-light leading-[1.7] text-[#2B2E2A]">
            {t.sectionIntro}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left 7 columns: Private Clients Interactive Allocation Form / Summary */}
          <div className="lg:col-span-7 bg-[#F1ECE1]/85 border border-[#B89758]/50 p-6 sm:p-9">
            {!submittedRef ? (
              <form onSubmit={handleSubmit} noValidate className="space-y-7">
                <div className="border-b border-[#B89758]/35 pb-4">
                  <h3 className="font-serif text-2xl sm:text-[1.75rem] font-medium text-[#1E3524]">
                    {t.privateTitle}
                  </h3>
                  <p className="mt-1.5 text-sm font-light text-[#4B524A]">
                    {t.privateLead}
                  </p>
                </div>

                {/* Format Selection */}
                <fieldset>
                  <legend className="text-xs uppercase tracking-[0.16em] text-[#1E3524] font-medium mb-3">
                    {t.formatLabel}
                  </legend>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {t.formatOptions.map((opt) => {
                      const active = formState.format === opt.value;
                      return (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() => handleFormatChange(opt.value)}
                          aria-pressed={active}
                          className={`text-left p-3.5 border transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#1E3524] text-[#F8F5EE] border-[#1E3524]'
                              : 'bg-[#F8F5EE] text-[#1E3524] border-[#B89758]/50 hover:border-[#1E3524]'
                          }`}
                        >
                          <span className="block text-sm font-medium leading-snug">
                            {opt.label}
                          </span>
                          <span
                            className={`block mt-1 text-xs tabular-nums ${
                              active ? 'text-[#E3D3AE]' : 'text-[#555953]'
                            }`}
                          >
                            {opt.sublabel}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                {/* Quantity Steppers */}
                <div className="space-y-3">
                  {(formState.format === '500ml' || formState.format === 'mixte') && (
                    <div className="flex items-center justify-between gap-4 bg-[#F8F5EE] border border-[#B89758]/40 px-4 py-3">
                      <div>
                        <span className="block text-sm font-medium text-[#1E3524]">
                          {t.quantity500Label}
                        </span>
                        <span className="text-xs text-[#555953] tabular-nums">
                          18.90 CHF / u.
                        </span>
                      </div>
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => handleQtyStep('500ml', -1)}
                          aria-label={`${t.decreaseQty} (500 ml)`}
                          className="w-10 h-10 inline-flex items-center justify-center border border-[#B89758]/60 text-[#1E3524] hover:bg-[#F1ECE1] transition-colors cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                        <span
                          data-testid="qty-500ml"
                          className="w-8 text-center font-serif text-xl font-semibold text-[#1E3524] tabular-nums"
                        >
                          {formState.qty500}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleQtyStep('500ml', 1)}
                          aria-label={`${t.increaseQty} (500 ml)`}
                          className="w-10 h-10 inline-flex items-center justify-center border border-[#B89758]/60 text-[#1E3524] hover:bg-[#F1ECE1] transition-colors cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  )}

                  {(formState.format === '1l' || formState.format === 'mixte') && (
                    <div className="flex items-center justify-between gap-4 bg-[#F8F5EE] border border-[#B89758]/40 px-4 py-3">
                      <div>
                        <span className="block text-sm font-medium text-[#1E3524]">
                          {t.quantity1000Label}
                        </span>
                        <span className="text-xs text-[#555953] tabular-nums">
                          32.90 CHF / u.
                        </span>
                      </div>
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => handleQtyStep('1l', -1)}
                          aria-label={`${t.decreaseQty} (1 L)`}
                          className="w-10 h-10 inline-flex items-center justify-center border border-[#B89758]/60 text-[#1E3524] hover:bg-[#F1ECE1] transition-colors cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                        <span
                          data-testid="qty-1l"
                          className="w-8 text-center font-serif text-xl font-semibold text-[#1E3524] tabular-nums"
                        >
                          {formState.qty1000}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleQtyStep('1l', 1)}
                          aria-label={`${t.increaseQty} (1 L)`}
                          className="w-10 h-10 inline-flex items-center justify-center border border-[#B89758]/60 text-[#1E3524] hover:bg-[#F1ECE1] transition-colors cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  )}

                  {errors.quantity && (
                    <p role="alert" className="text-xs text-[#8C2D19] font-medium">
                      {errors.quantity}
                    </p>
                  )}
                </div>

                {/* Delivery Mode */}
                <fieldset>
                  <legend className="text-xs uppercase tracking-[0.16em] text-[#1E3524] font-medium mb-3">
                    {t.deliveryLabel}
                  </legend>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {t.deliveryOptions.map((opt) => {
                      const active = formState.deliveryMode === opt.value;
                      return (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() => handleDeliveryChange(opt.value)}
                          aria-pressed={active}
                          className={`text-left p-3.5 border transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#1E3524] text-[#F8F5EE] border-[#1E3524]'
                              : 'bg-[#F8F5EE] text-[#1E3524] border-[#B89758]/50 hover:border-[#1E3524]'
                          }`}
                        >
                          <span className="block text-sm font-medium">{opt.label}</span>
                          <span
                            className={`block mt-0.5 text-xs ${
                              active ? 'text-[#E3D3AE]' : 'text-[#555953]'
                            }`}
                          >
                            {opt.detail}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                {/* Name & Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="allocation-name"
                      className="block text-xs uppercase tracking-[0.16em] text-[#1E3524] font-medium mb-2"
                    >
                      {t.nameLabel}
                    </label>
                    <input
                      ref={nameInputRef}
                      id="allocation-name"
                      type="text"
                      required
                      value={formState.fullName}
                      onChange={(e) => {
                        const val = e.target.value;
                        setErrors((prev) => ({ ...prev, fullName: undefined }));
                        onChangeFormState((prev) => ({ ...prev, fullName: val }));
                      }}
                      placeholder={t.namePlaceholder}
                      aria-invalid={Boolean(errors.fullName)}
                      className="w-full px-3.5 py-2.5 bg-[#F8F5EE] border border-[#B89758]/60 text-sm text-[#1E3524] placeholder:text-[#7B7E77] focus:border-[#1E3524] focus:outline-none"
                    />
                    {errors.fullName && (
                      <p role="alert" className="mt-1.5 text-xs text-[#8C2D19] font-medium">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="allocation-email"
                      className="block text-xs uppercase tracking-[0.16em] text-[#1E3524] font-medium mb-2"
                    >
                      {t.emailLabel}
                    </label>
                    <input
                      id="allocation-email"
                      type="email"
                      required
                      value={formState.email}
                      onChange={(e) => {
                        const val = e.target.value;
                        setErrors((prev) => ({ ...prev, email: undefined }));
                        onChangeFormState((prev) => ({ ...prev, email: val }));
                      }}
                      placeholder={t.emailPlaceholder}
                      aria-invalid={Boolean(errors.email)}
                      className="w-full px-3.5 py-2.5 bg-[#F8F5EE] border border-[#B89758]/60 text-sm text-[#1E3524] placeholder:text-[#7B7E77] focus:border-[#1E3524] focus:outline-none"
                    />
                    {errors.email && (
                      <p role="alert" className="mt-1.5 text-xs text-[#8C2D19] font-medium">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                {/* Notes */}
                <div>
                  <label
                    htmlFor="allocation-notes"
                    className="block text-xs uppercase tracking-[0.16em] text-[#1E3524] font-medium mb-2"
                  >
                    {t.notesLabel}
                  </label>
                  <textarea
                    id="allocation-notes"
                    rows={2}
                    value={formState.notes}
                    onChange={(e) => {
                      const val = e.target.value;
                      onChangeFormState((prev) => ({ ...prev, notes: val }));
                    }}
                    placeholder={t.notesPlaceholder}
                    className="w-full px-3.5 py-2.5 bg-[#F8F5EE] border border-[#B89758]/60 text-sm text-[#1E3524] placeholder:text-[#7B7E77] focus:border-[#1E3524] focus:outline-none resize-y"
                  />
                </div>

                {/* Live Total & Submit */}
                <div className="pt-5 border-t border-[#B89758]/40 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
                  <div>
                    <span className="block text-xs uppercase tracking-[0.14em] text-[#555953]">
                      {t.totalLabel}
                    </span>
                    <span
                      data-testid="allocation-total"
                      className="font-serif text-3xl font-semibold text-[#1E3524] tabular-nums"
                    >
                      {pricing.formattedTotalChf}
                    </span>
                    <span className="block text-[11px] text-[#555953] mt-0.5">
                      {t.totalSubnote}
                    </span>
                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center justify-center px-7 py-4 bg-[#1E3524] text-[#F8F5EE] text-xs uppercase tracking-[0.16em] font-medium hover:bg-[#2F4936] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {t.submitCta}
                  </button>
                </div>
              </form>
            ) : (
              /* Confirmation / Ready-to-Send Summary View */
              <div className="space-y-6">
                <div className="border-b border-[#B89758]/40 pb-4 flex flex-wrap items-baseline justify-between gap-3">
                  <h3 className="font-serif text-2xl sm:text-[1.75rem] font-medium text-[#1E3524]">
                    {t.summaryTitle}
                  </h3>
                  <span className="text-xs uppercase tracking-[0.16em] text-[#7A5E29] font-medium tabular-nums">
                    {t.summaryReferenceLabel} : {submittedRef}
                  </span>
                </div>

                <p className="text-sm font-light leading-relaxed text-[#2B2E2A]">
                  {t.summaryLead}
                </p>

                <pre className="bg-[#F8F5EE] border border-[#B89758]/50 p-4 sm:p-5 text-xs sm:text-[13px] leading-relaxed text-[#1E3524] font-sans whitespace-pre-wrap break-words tabular-nums">
                  {summaryText}
                </pre>

                <div className="flex flex-col sm:flex-row flex-wrap gap-3 pt-2">
                  <a
                    href={mailtoUrl}
                    className="inline-flex items-center justify-center gap-2.5 px-5 sm:px-6 py-3.5 bg-[#1E3524] text-[#F8F5EE] text-xs uppercase tracking-[0.12em] sm:tracking-[0.15em] font-medium hover:bg-[#2F4936] transition-colors text-center sm:whitespace-nowrap"
                  >
                    <Mail className="w-4 h-4 text-[#B89758] shrink-0" aria-hidden="true" />
                    <span>{t.openEmailCta}</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-[#F8F5EE] text-[#1E3524] border border-[#B89758] text-xs uppercase tracking-[0.15em] font-medium hover:bg-[#E9E2D2] transition-colors whitespace-nowrap cursor-pointer"
                  >
                    {copied ? (
                      <Check className="w-4 h-4 text-[#1E3524]" aria-hidden="true" />
                    ) : (
                      <Copy className="w-4 h-4 text-[#7A5E29]" aria-hidden="true" />
                    )}
                    <span>{copied ? t.copiedFeedback : t.copySummaryCta}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onSetSubmittedRef(null)}
                    className="inline-flex items-center justify-center gap-2 px-4 py-3.5 text-[#4B524A] hover:text-[#1E3524] text-xs uppercase tracking-[0.14em] transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{t.editRequestCta}</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Right 5 columns: Fine Grocers, Hospitality & Corporate Gifts */}
          <aside className="lg:col-span-5 bg-[#1E3524] text-[#F8F5EE] border border-[#1E3524] p-6 sm:p-9 flex flex-col justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#D7BA7D] font-medium mb-3">
                {t.tradeKicker}
              </p>
              <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[#F8F5EE] leading-snug">
                {t.tradeTitle}
              </h3>
              <p className="mt-4 text-[15px] font-light leading-[1.7] text-[#E6E3DA]">
                {t.tradeLead}
              </p>

              <ul className="mt-7 space-y-3.5 border-t border-[#B89758]/35 pt-6">
                {t.tradePoints.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-sm font-light leading-relaxed text-[#F8F5EE]/95"
                  >
                    <span
                      aria-hidden="true"
                      className="text-[#D7BA7D] font-serif text-base leading-none mt-0.5"
                    >
                      —
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-9 pt-6 border-t border-[#B89758]/35">
              <a
                href={tradeMailto}
                className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 border border-[#B89758] text-[#F8F5EE] text-xs uppercase tracking-[0.16em] font-medium hover:bg-[#B89758]/15 transition-colors"
              >
                <Mail className="w-4 h-4 text-[#D7BA7D]" aria-hidden="true" />
                <span>{t.tradeContactLabel}</span>
              </a>
              <p className="mt-3 text-center text-xs tracking-[0.06em] text-[#D7BA7D]">
                partenaires@elaios.ch
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

export type Language = 'fr' | 'en';

export type BottleFormatChoice = '500ml' | '1l' | 'mixte';
export type DeliveryMode = 'lausanne' | 'shipping';

export const LOT_NUMBER = 'L2601';
export const HARVEST_YEAR = '2026/2027';

export const UNIT_PRICES_CHF = {
  '500ml': 18.9,
  '1l': 32.9,
} as const;

export interface AllocationFormState {
  format: BottleFormatChoice;
  qty500: number;
  qty1000: number;
  deliveryMode: DeliveryMode;
  fullName: string;
  email: string;
  notes: string;
}

export interface AllocationPricing {
  count500: number;
  count1000: number;
  totalBottles: number;
  totalLiters: number;
  subtotalChf: number;
  formattedTotalChf: string;
}

export interface AllocationValidationErrors {
  fullName?: string;
  email?: string;
  quantity?: string;
}

export function clampQuantity(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.max(0, Math.min(48, Math.floor(value)));
}

export function calculateAllocationPricing(state: Pick<AllocationFormState, 'format' | 'qty500' | 'qty1000'>): AllocationPricing {
  const count500 = state.format === '500ml' ? clampQuantity(state.qty500) : state.format === 'mixte' ? clampQuantity(state.qty500) : 0;
  const count1000 = state.format === '1l' ? clampQuantity(state.qty1000) : state.format === 'mixte' ? clampQuantity(state.qty1000) : 0;

  const totalBottles = count500 + count1000;
  const totalLiters = Number((count500 * 0.5 + count1000 * 1.0).toFixed(2));
  const rawTotal = count500 * UNIT_PRICES_CHF['500ml'] + count1000 * UNIT_PRICES_CHF['1l'];
  const subtotalChf = Number(rawTotal.toFixed(2));

  return {
    count500,
    count1000,
    totalBottles,
    totalLiters,
    subtotalChf,
    formattedTotalChf: `${subtotalChf.toFixed(2)} CHF`,
  };
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateAllocationInput(
  state: AllocationFormState,
  lang: Language
): AllocationValidationErrors {
  const errors: AllocationValidationErrors = {};
  const pricing = calculateAllocationPricing(state);

  if (state.fullName.trim().length < 2) {
    errors.fullName =
      lang === 'fr'
        ? 'Veuillez indiquer votre nom complet.'
        : 'Please enter your full name.';
  }

  if (!EMAIL_PATTERN.test(state.email.trim())) {
    errors.email =
      lang === 'fr'
        ? 'Veuillez saisir une adresse e-mail valide.'
        : 'Please enter a valid email address.';
  }

  if (pricing.totalBottles < 1) {
    errors.quantity =
      lang === 'fr'
        ? 'Veuillez sélectionner au moins un flacon.'
        : 'Please select at least one bottle.';
  }

  return errors;
}

export function generateAllocationReference(seedName: string, totalBottles: number): string {
  const clean = seedName
    .trim()
    .toUpperCase()
    .replace(/[^A-Z]/g, '')
    .slice(0, 3)
    .padEnd(3, 'X');
  const code = String((totalBottles * 137 + seedName.trim().length * 29) % 900 + 100);
  return `EL-${LOT_NUMBER}-${clean}${code}`;
}

export function formatAllocationSummaryText(
  state: AllocationFormState,
  reference: string,
  lang: Language
): string {
  const pricing = calculateAllocationPricing(state);
  const deliveryLabel =
    state.deliveryMode === 'lausanne'
      ? lang === 'fr'
        ? 'Retrait à Lausanne (CH-1000)'
        : 'Pickup in Lausanne (CH-1000)'
      : lang === 'fr'
        ? 'Livraison postale sécurisée en Suisse'
        : 'Insured Swiss postal delivery';

  const formatLines: string[] = [];
  if (pricing.count500 > 0) {
    formatLines.push(
      lang === 'fr'
        ? `- Flacon Dégustation 500 ml : ${pricing.count500} × 18.90 CHF = ${(pricing.count500 * 18.9).toFixed(2)} CHF`
        : `- Tasting Bottle 500 ml: ${pricing.count500} × 18.90 CHF = ${(pricing.count500 * 18.9).toFixed(2)} CHF`
    );
  }
  if (pricing.count1000 > 0) {
    formatLines.push(
      lang === 'fr'
        ? `- Flacon Cuisine & Fidélité 1 L : ${pricing.count1000} × 32.90 CHF = ${(pricing.count1000 * 32.9).toFixed(2)} CHF`
        : `- Kitchen & Loyalty Bottle 1 L: ${pricing.count1000} × 32.90 CHF = ${(pricing.count1000 * 32.9).toFixed(2)} CHF`
    );
  }

  const lines =
    lang === 'fr'
      ? [
          `ELAIOS — KALAMATA | Demande d'Allocation Privée`,
          `Référence : ${reference}`,
          `Lot : ${LOT_NUMBER} (Millésime ${HARVEST_YEAR} — 100 % Koroneiki AOP Kalamata)`,
          ``,
          `Nom : ${state.fullName.trim()}`,
          `E-mail : ${state.email.trim()}`,
          `Mode de remise : ${deliveryLabel}`,
          ``,
          `Détail de l'allocation :`,
          ...formatLines,
          `Total estimé (TTC, hors frais d'envoi éventuels) : ${pricing.formattedTotalChf}`,
          state.notes.trim() ? `Note : ${state.notes.trim()}` : '',
        ]
      : [
          `ELAIOS — KALAMATA | Private Allocation Request`,
          `Reference: ${reference}`,
          `Batch: ${LOT_NUMBER} (Harvest ${HARVEST_YEAR} — 100% Koroneiki PDO Kalamata)`,
          ``,
          `Name: ${state.fullName.trim()}`,
          `Email: ${state.email.trim()}`,
          `Handover method: ${deliveryLabel}`,
          ``,
          `Allocation breakdown:`,
          ...formatLines,
          `Estimated total (incl. VAT, excl. postage if applicable): ${pricing.formattedTotalChf}`,
          state.notes.trim() ? `Note: ${state.notes.trim()}` : '',
        ];

  return lines.filter((line, idx, arr) => !(line === '' && arr[idx - 1] === '')).join('\n');
}

export function buildAllocationMailto(
  state: AllocationFormState,
  reference: string,
  lang: Language
): string {
  const subject =
    lang === 'fr'
      ? `Allocation Privée ELAIOS — ${reference} (${LOT_NUMBER})`
      : `ELAIOS Private Allocation — ${reference} (${LOT_NUMBER})`;
  const body = formatAllocationSummaryText(state, reference, lang);
  return `mailto:bonjour@elaios.ch?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

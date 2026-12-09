import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateAllocationPricing,
  validateAllocationInput,
  generateAllocationReference,
  formatAllocationSummaryText,
  buildAllocationMailto,
  type AllocationFormState,
} from './allocation';

test('calculates single 500ml bottle pricing accurately', () => {
  const pricing = calculateAllocationPricing({
    format: '500ml',
    qty500: 2,
    qty1000: 5,
  });
  assert.equal(pricing.count500, 2);
  assert.equal(pricing.count1000, 0);
  assert.equal(pricing.totalBottles, 2);
  assert.equal(pricing.totalLiters, 1);
  assert.equal(pricing.subtotalChf, 37.8);
  assert.equal(pricing.formattedTotalChf, '37.80 CHF');
});

test('calculates single 1L bottle pricing accurately', () => {
  const pricing = calculateAllocationPricing({
    format: '1l',
    qty500: 4,
    qty1000: 3,
  });
  assert.equal(pricing.count500, 0);
  assert.equal(pricing.count1000, 3);
  assert.equal(pricing.totalBottles, 3);
  assert.equal(pricing.totalLiters, 3);
  assert.equal(pricing.subtotalChf, 98.7);
  assert.equal(pricing.formattedTotalChf, '98.70 CHF');
});

test('calculates mixed format pricing accurately', () => {
  const pricing = calculateAllocationPricing({
    format: 'mixte',
    qty500: 2,
    qty1000: 1,
  });
  assert.equal(pricing.totalBottles, 3);
  assert.equal(pricing.totalLiters, 2);
  assert.equal(pricing.subtotalChf, 70.7);
  assert.equal(pricing.formattedTotalChf, '70.70 CHF');
});

test('validates missing name, invalid email, and zero bottles in FR and EN', () => {
  const invalidState: AllocationFormState = {
    format: 'mixte',
    qty500: 0,
    qty1000: 0,
    deliveryMode: 'lausanne',
    fullName: 'A',
    email: 'invalid-email',
    notes: '',
  };

  const frErrors = validateAllocationInput(invalidState, 'fr');
  assert.ok(frErrors.fullName);
  assert.ok(frErrors.email);
  assert.ok(frErrors.quantity);

  const enErrors = validateAllocationInput(invalidState, 'en');
  assert.ok(enErrors.fullName?.includes('full name'));
  assert.ok(enErrors.email?.includes('valid email'));
  assert.ok(enErrors.quantity?.includes('at least one'));
});

test('passes validation for valid allocation state and builds mailto link', () => {
  const validState: AllocationFormState = {
    format: '1l',
    qty500: 1,
    qty1000: 2,
    deliveryMode: 'shipping',
    fullName: 'Claire Delacroix',
    email: 'claire.delacroix@lausanne.ch',
    notes: 'Livraison concierge',
  };

  const errors = validateAllocationInput(validState, 'fr');
  assert.deepEqual(errors, {});

  const ref = generateAllocationReference(validState.fullName, 2);
  assert.match(ref, /^EL-L2601-CLA\d{3}$/);

  const summary = formatAllocationSummaryText(validState, ref, 'fr');
  assert.ok(summary.includes('Claire Delacroix'));
  assert.ok(summary.includes('65.80 CHF'));
  assert.ok(summary.includes('L2601'));

  const mailto = buildAllocationMailto(validState, ref, 'fr');
  assert.ok(mailto.startsWith('mailto:bonjour@elaios.ch?subject='));
  assert.ok(mailto.includes(encodeURIComponent(ref)));
});

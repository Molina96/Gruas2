import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildDispatchSummary,
  calculateQuoteEstimate,
  isValidSpanishPhone,
  normalizeSpanishPhone,
  validateDispatchForm,
  type DispatchFormValues,
} from './dispatch';

test('normalizes and validates Spanish mobile and landline numbers', () => {
  assert.equal(normalizeSpanishPhone('+34 653 983 911'), '653983911');
  assert.equal(isValidSpanishPhone('653 983 911'), true);
  assert.equal(isValidSpanishPhone('962871234'), true);
  assert.equal(isValidSpanishPhone('12345'), false);
  assert.equal(isValidSpanishPhone('500123456'), false);
});

test('calculates quote estimates with vehicle, distance, and night surcharges', () => {
  const dayCar = calculateQuoteEstimate({
    vehicle: 'turismo',
    reason: 'averia',
    zoneId: 'bellreguard',
    tripKm: 8,
    timeSlot: 'diurno',
  });

  const nightVan = calculateQuoteEstimate({
    vehicle: 'furgoneta',
    reason: 'bloqueado',
    zoneId: 'oliva',
    tripKm: 30,
    timeSlot: 'nocturno',
  });

  assert.equal(dayCar.minEur, 60);
  assert.equal(dayCar.maxEur, 75);
  assert.equal(dayCar.etaWindow, '10–15 min');
  assert.ok(nightVan.minEur > dayCar.minEur);
  assert.equal(nightVan.maxEur - nightVan.minEur, 20);
});

test('validates required dispatch fields without bypassing empty inputs', () => {
  const invalid: DispatchFormValues = {
    phone: '',
    pickupAddress: 'km',
    destinationAddress: '',
    vehicle: 'turismo',
    reason: 'averia',
    zoneId: 'gandia',
    tripKm: 0,
    timeSlot: 'diurno',
    payment: 'Bizum',
    notes: '',
  };

  const errors = validateDispatchForm(invalid);
  assert.ok(errors.phone);
  assert.ok(errors.pickupAddress);
  assert.ok(errors.tripKm);

  const validErrors = validateDispatchForm({
    ...invalid,
    phone: '653 983 911',
    pickupAddress: 'Av. del Grau 18, Gandía',
    tripKm: 12,
  });
  assert.deepEqual(validErrors, {});
});

test('builds encoded WhatsApp and mailto dispatch links with Bizum payment info', () => {
  const values: DispatchFormValues = {
    phone: '653983911',
    pickupAddress: 'N-332 km 218',
    destinationAddress: 'Taller Playa de Bellreguard',
    vehicle: 'motocicleta',
    reason: 'averia',
    zoneId: 'bellreguard',
    tripKm: 6,
    timeSlot: 'diurno',
    payment: 'Bizum',
    notes: 'Moto sin batería',
  };

  const estimate = calculateQuoteEstimate(values);
  const summary = buildDispatchSummary(values, estimate);

  assert.ok(summary.whatsappUrl.startsWith('https://wa.me/34653983911?text='));
  assert.ok(summary.mailtoUrl.startsWith('mailto:gruasmaravilla@gmail.com?'));
  assert.match(summary.summaryText, /Bizum/);
  assert.match(summary.summaryText, /Motocicleta/);
});

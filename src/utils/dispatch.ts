import {
  BRAND_CONTACT,
  COVERAGE_ZONES,
  type PaymentOption,
  type ServiceReason,
  type TimeSlot,
  type VehicleCategory,
} from '../data/towData';

export interface QuoteInput {
  vehicle: VehicleCategory;
  reason: ServiceReason;
  zoneId: string;
  tripKm: number;
  timeSlot: TimeSlot;
}

export interface QuoteEstimate {
  minEur: number;
  maxEur: number;
  includedKm: number;
  etaWindow: string;
  zoneName: string;
  breakdownLabel: string;
}

export interface DispatchFormValues {
  phone: string;
  pickupAddress: string;
  destinationAddress: string;
  vehicle: VehicleCategory;
  reason: ServiceReason;
  zoneId: string;
  tripKm: number;
  timeSlot: TimeSlot;
  payment: PaymentOption;
  notes: string;
}

export interface ValidationErrors {
  phone?: string;
  pickupAddress?: string;
  tripKm?: string;
}

export interface DispatchSubmission extends DispatchFormValues {
  id: string;
  createdAtLabel: string;
  estimate: QuoteEstimate;
  whatsappUrl: string;
  mailtoUrl: string;
  summaryText: string;
}

const VEHICLE_BASE_EUR: Record<VehicleCategory, number> = {
  motocicleta: 48,
  'vehiculo-ligero': 55,
  turismo: 60,
  furgoneta: 78,
};

const REASON_SURCHARGE_EUR: Record<ServiceReason, number> = {
  averia: 0,
  traslado: 0,
  bloqueado: 20,
  accidente: 25,
};

const VEHICLE_LABELS: Record<VehicleCategory, string> = {
  turismo: 'Turismo',
  furgoneta: 'Furgoneta',
  motocicleta: 'Motocicleta',
  'vehiculo-ligero': 'Vehículo ligero',
};

const REASON_LABELS: Record<ServiceReason, string> = {
  averia: 'Avería en carretera',
  traslado: 'Traslado programado / ITV / Taller',
  bloqueado: 'Vehículo bloqueado o sin ruedas',
  accidente: 'Asistencia tras siniestro',
};

export function normalizeSpanishPhone(raw: string): string {
  return raw.replace(/[\s\-().]/g, '').replace(/^(\+34|0034)/, '');
}

export function isValidSpanishPhone(raw: string): boolean {
  const digits = normalizeSpanishPhone(raw);
  return /^[6789]\d{8}$/.test(digits);
}

export function calculateQuoteEstimate(input: QuoteInput): QuoteEstimate {
  const zone =
    COVERAGE_ZONES.find((item) => item.id === input.zoneId) ?? COVERAGE_ZONES[0];
  const safeKm = Math.max(0, Math.min(300, Math.round(Number(input.tripKm) || 0)));
  const includedKm = 10;
  const extraKm = Math.max(0, safeKm - includedKm);
  const perKmRate = input.vehicle === 'furgoneta' ? 1.55 : 1.25;

  const base = VEHICLE_BASE_EUR[input.vehicle];
  const reasonFee = REASON_SURCHARGE_EUR[input.reason];
  const nightFee = input.timeSlot === 'nocturno' ? 22 : 0;
  const distanceFee = Math.round(extraKm * perKmRate);

  const subtotal = base + zone.baseSurchargeEur + reasonFee + nightFee + distanceFee;
  const minEur = Math.max(45, Math.round(subtotal / 5) * 5);
  const maxEur = minEur + (safeKm > 25 || input.reason === 'bloqueado' ? 20 : 15);

  const scheduleText =
    input.timeSlot === 'nocturno' ? 'Tarifa nocturna/festivo' : 'Tarifa diurna';

  return {
    minEur,
    maxEur,
    includedKm,
    etaWindow: zone.etaWindow,
    zoneName: zone.name,
    breakdownLabel: `${VEHICLE_LABELS[input.vehicle]} · ${scheduleText} · ${safeKm} km de porte`,
  };
}

export function validateDispatchForm(values: DispatchFormValues): ValidationErrors {
  const errors: ValidationErrors = {};

  if (!values.phone.trim()) {
    errors.phone = 'Introduce un teléfono de contacto para confirmar la salida.';
  } else if (!isValidSpanishPhone(values.phone)) {
    errors.phone =
      'Introduce un teléfono español válido de 9 dígitos (ej. 653 983 911).';
  }

  if (values.pickupAddress.trim().length < 4) {
    errors.pickupAddress =
      'Indica la calle, carretera o punto kilométrico de recogida.';
  }

  if (Number.isNaN(values.tripKm) || values.tripKm < 1 || values.tripKm > 300) {
    errors.tripKm = 'Indica una distancia aproximada entre 1 y 300 km.';
  }

  return errors;
}

export function buildDispatchSummary(
  values: DispatchFormValues,
  estimate: QuoteEstimate
): { summaryText: string; whatsappUrl: string; mailtoUrl: string } {
  const destination = values.destinationAddress.trim() || 'Por confirmar con el conductor';
  const notes = values.notes.trim() || 'Sin observaciones adicionales';

  const lines = [
    `Solicitud de asistencia · ${BRAND_CONTACT.name}`,
    `Teléfono cliente: ${values.phone.trim()}`,
    `Zona: ${estimate.zoneName} (llegada aprox. ${estimate.etaWindow})`,
    `Recogida: ${values.pickupAddress.trim()}`,
    `Destino: ${destination}`,
    `Vehículo: ${VEHICLE_LABELS[values.vehicle]}`,
    `Motivo: ${REASON_LABELS[values.reason]}`,
    `Distancia porte: ${values.tripKm} km`,
    `Horario: ${values.timeSlot === 'nocturno' ? 'Nocturno / Festivo (20:00-08:00)' : 'Diurno (08:00-20:00)'}`,
    `Pago preferido: ${values.payment}`,
    `Presupuesto orientativo: ${estimate.minEur} € – ${estimate.maxEur} € (sin compromiso)`,
    `Notas: ${notes}`,
  ];

  const summaryText = lines.join('\n');
  const whatsappUrl = `https://wa.me/${BRAND_CONTACT.whatsappDigits}?text=${encodeURIComponent(
    summaryText
  )}`;
  const mailtoUrl = `mailto:${BRAND_CONTACT.email}?subject=${encodeURIComponent(
    `Solicitud de Grúa 24H - ${VEHICLE_LABELS[values.vehicle]} en ${estimate.zoneName}`
  )}&body=${encodeURIComponent(summaryText)}`;

  return { summaryText, whatsappUrl, mailtoUrl };
}

import {
  CheckCircle2,
  Copy,
  CreditCard,
  Mail,
  MessageCircle,
  Phone,
  Smartphone,
} from 'lucide-react';
import { useState, type FormEvent } from 'react';
import {
  BRAND_CONTACT,
  COVERAGE_ZONES,
  type PaymentOption,
  type ServiceReason,
  type TimeSlot,
  type VehicleCategory,
} from '../data/towData';
import {
  buildDispatchSummary,
  calculateQuoteEstimate,
  validateDispatchForm,
  type DispatchFormValues,
  type DispatchSubmission,
  type ValidationErrors,
} from '../utils/dispatch';

interface QuoteDispatchSectionProps {
  selectedVehicle: VehicleCategory;
  onChangeVehicle: (vehicle: VehicleCategory) => void;
  selectedZoneId: string;
  onChangeZoneId: (zoneId: string) => void;
}

const PAYMENT_OPTIONS: PaymentOption[] = ['Bizum', 'Tarjeta en grúa', 'Efectivo'];

export function QuoteDispatchSection({
  selectedVehicle,
  onChangeVehicle,
  selectedZoneId,
  onChangeZoneId,
}: QuoteDispatchSectionProps) {
  const [phone, setPhone] = useState('');
  const [pickupAddress, setPickupAddress] = useState('');
  const [destinationAddress, setDestinationAddress] = useState('');
  const [reason, setReason] = useState<ServiceReason>('averia');
  const [tripKm, setTripKm] = useState<number>(10);
  const [timeSlot, setTimeSlot] = useState<TimeSlot>('diurno');
  const [payment, setPayment] = useState<PaymentOption>('Bizum');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [submissions, setSubmissions] = useState<DispatchSubmission[]>([]);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const liveEstimate = calculateQuoteEstimate({
    vehicle: selectedVehicle,
    reason,
    zoneId: selectedZoneId,
    tripKm,
    timeSlot,
  });

  const latestSubmission = submissions[0] ?? null;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formValues: DispatchFormValues = {
      phone,
      pickupAddress,
      destinationAddress,
      vehicle: selectedVehicle,
      reason,
      zoneId: selectedZoneId,
      tripKm,
      timeSlot,
      payment,
      notes,
    };

    const validation = validateDispatchForm(formValues);
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }

    setErrors({});
    const estimate = calculateQuoteEstimate(formValues);
    const { summaryText, whatsappUrl, mailtoUrl } = buildDispatchSummary(
      formValues,
      estimate
    );

    const newRecord: DispatchSubmission = {
      ...formValues,
      id: `req-${Date.now()}`,
      createdAtLabel: new Date().toLocaleTimeString('es-ES', {
        hour: '2-digit',
        minute: '2-digit',
      }),
      estimate,
      summaryText,
      whatsappUrl,
      mailtoUrl,
    };

    setSubmissions((prev) => [newRecord, ...prev]);

    // Trigger direct WhatsApp send without blocking the main preview iframe
    const link = document.createElement('a');
    link.href = whatsappUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  async function handleCopy(submission: DispatchSubmission) {
    try {
      await navigator.clipboard.writeText(submission.summaryText);
      setCopiedId(submission.id);
      window.setTimeout(() => {
        setCopiedId((current) => (current === submission.id ? null : current));
      }, 2500);
    } catch {
      setCopiedId(null);
    }
  }

  return (
    <section id="presupuesto" className="border-b border-white/10 bg-[#0B0C10] py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl space-y-3">
          <p className="text-sm font-semibold text-[#F5B800]">
            Presupuesto sin compromiso
          </p>
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl [text-wrap:balance]">
            Calcula tu asistencia y envía el aviso al momento
          </h2>
          <p className="text-base text-slate-300">
            Obtén una estimación orientativa inmediata según vehículo, zona de La Safor y
            distancia. Aceptamos Bizum y Tarjeta al finalizar el servicio.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="space-y-6 rounded-xl border border-white/10 bg-[#13151C] p-6 sm:p-8 lg:col-span-7"
          >
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="dispatch-phone"
                  className="block text-sm font-semibold text-slate-200"
                >
                  Teléfono de contacto *
                </label>
                <input
                  id="dispatch-phone"
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  placeholder="Ej. 653 983 911"
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    if (errors.phone) {
                      setErrors((prev) => ({ ...prev, phone: undefined }));
                    }
                  }}
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? 'dispatch-phone-error' : undefined}
                  className="mt-2 block w-full rounded-lg border border-white/15 bg-[#0B0C10] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#F5B800] focus:outline-none"
                />
                {errors.phone && (
                  <p id="dispatch-phone-error" className="mt-1.5 text-xs font-medium text-red-400">
                    {errors.phone}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="dispatch-zone"
                  className="block text-sm font-semibold text-slate-200"
                >
                  Zona en Gandía y La Safor
                </label>
                <select
                  id="dispatch-zone"
                  name="zoneId"
                  value={selectedZoneId}
                  onChange={(e) => onChangeZoneId(e.target.value)}
                  className="mt-2 block w-full rounded-lg border border-white/15 bg-[#0B0C10] px-3.5 py-2.5 text-sm text-white focus:border-[#F5B800] focus:outline-none"
                >
                  {COVERAGE_ZONES.map((zone) => (
                    <option key={zone.id} value={zone.id}>
                      {zone.name} ({zone.etaWindow})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="dispatch-pickup"
                  className="block text-sm font-semibold text-slate-200"
                >
                  Punto de recogida *
                </label>
                <input
                  id="dispatch-pickup"
                  name="pickupAddress"
                  type="text"
                  placeholder="Calle, playa o km (ej. N-332 km 218)"
                  value={pickupAddress}
                  onChange={(e) => {
                    setPickupAddress(e.target.value);
                    if (errors.pickupAddress) {
                      setErrors((prev) => ({ ...prev, pickupAddress: undefined }));
                    }
                  }}
                  aria-invalid={Boolean(errors.pickupAddress)}
                  aria-describedby={
                    errors.pickupAddress ? 'dispatch-pickup-error' : undefined
                  }
                  className="mt-2 block w-full rounded-lg border border-white/15 bg-[#0B0C10] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#F5B800] focus:outline-none"
                />
                {errors.pickupAddress && (
                  <p id="dispatch-pickup-error" className="mt-1.5 text-xs font-medium text-red-400">
                    {errors.pickupAddress}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="dispatch-destination"
                  className="block text-sm font-semibold text-slate-200"
                >
                  Destino o taller (opcional)
                </label>
                <input
                  id="dispatch-destination"
                  name="destinationAddress"
                  type="text"
                  placeholder="Ej. Taller en Polígono Alcodar"
                  value={destinationAddress}
                  onChange={(e) => setDestinationAddress(e.target.value)}
                  className="mt-2 block w-full rounded-lg border border-white/15 bg-[#0B0C10] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#F5B800] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="dispatch-vehicle"
                  className="block text-sm font-semibold text-slate-200"
                >
                  Tipo de vehículo
                </label>
                <select
                  id="dispatch-vehicle"
                  name="vehicle"
                  value={selectedVehicle}
                  onChange={(e) => onChangeVehicle(e.target.value as VehicleCategory)}
                  className="mt-2 block w-full rounded-lg border border-white/15 bg-[#0B0C10] px-3.5 py-2.5 text-sm text-white focus:border-[#F5B800] focus:outline-none"
                >
                  <option value="turismo">Turismo</option>
                  <option value="furgoneta">Furgoneta (hasta 3.500 kg)</option>
                  <option value="motocicleta">Motocicleta / Scooter</option>
                  <option value="vehiculo-ligero">Vehículo ligero</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="dispatch-reason"
                  className="block text-sm font-semibold text-slate-200"
                >
                  Motivo de la asistencia
                </label>
                <select
                  id="dispatch-reason"
                  name="reason"
                  value={reason}
                  onChange={(e) => setReason(e.target.value as ServiceReason)}
                  className="mt-2 block w-full rounded-lg border border-white/15 bg-[#0B0C10] px-3.5 py-2.5 text-sm text-white focus:border-[#F5B800] focus:outline-none"
                >
                  <option value="averia">Avería en carretera</option>
                  <option value="traslado">Traslado programado / ITV / Taller</option>
                  <option value="bloqueado">Vehículo bloqueado / sin rueda</option>
                  <option value="accidente">Asistencia tras siniestro</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor="dispatch-km"
                    className="block text-sm font-semibold text-slate-200"
                  >
                    Distancia del traslado (km)
                  </label>
                  <span className="font-mono text-xs font-semibold text-[#F5B800] tabular-nums">
                    {tripKm} km
                  </span>
                </div>
                <input
                  id="dispatch-km"
                  name="tripKm"
                  type="number"
                  min={1}
                  max={300}
                  value={tripKm}
                  onChange={(e) => {
                    setTripKm(Number(e.target.value));
                    if (errors.tripKm) {
                      setErrors((prev) => ({ ...prev, tripKm: undefined }));
                    }
                  }}
                  aria-invalid={Boolean(errors.tripKm)}
                  aria-describedby={errors.tripKm ? 'dispatch-km-error' : undefined}
                  className="mt-2 block w-full rounded-lg border border-white/15 bg-[#0B0C10] px-3.5 py-2.5 font-mono text-sm text-white tabular-nums focus:border-[#F5B800] focus:outline-none"
                />
                {errors.tripKm && (
                  <p id="dispatch-km-error" className="mt-1.5 text-xs font-medium text-red-400">
                    {errors.tripKm}
                  </p>
                )}
              </div>

              <div>
                <span className="block text-sm font-semibold text-slate-200">
                  Franja horaria del servicio
                </span>
                <div className="mt-2 grid grid-cols-2 gap-2 rounded-lg border border-white/10 bg-[#0B0C10] p-1">
                  <button
                    type="button"
                    onClick={() => setTimeSlot('diurno')}
                    aria-pressed={timeSlot === 'diurno'}
                    className={`min-h-[38px] rounded-md px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                      timeSlot === 'diurno'
                        ? 'bg-[#F5B800] text-[#0B0C10]'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    Diurno (08–20h)
                  </button>
                  <button
                    type="button"
                    onClick={() => setTimeSlot('nocturno')}
                    aria-pressed={timeSlot === 'nocturno'}
                    className={`min-h-[38px] rounded-md px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                      timeSlot === 'nocturno'
                        ? 'bg-[#F5B800] text-[#0B0C10]'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    Nocturno / Festivo
                  </button>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <span className="block text-sm font-semibold text-slate-200">
                  Forma de pago preferida
                </span>
                <div className="mt-2 flex flex-wrap gap-2">
                  {PAYMENT_OPTIONS.map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setPayment(option)}
                      aria-pressed={payment === option}
                      className={`min-h-[38px] rounded-lg border px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                        payment === option
                          ? 'border-[#F5B800] bg-[#F5B800]/15 text-[#F5B800]'
                          : 'border-white/15 bg-[#0B0C10] text-slate-300 hover:border-white/30'
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label
                  htmlFor="dispatch-notes"
                  className="block text-sm font-semibold text-slate-200"
                >
                  Observaciones del vehículo
                </label>
                <input
                  id="dispatch-notes"
                  name="notes"
                  type="text"
                  placeholder="Ej. Garaje subterráneo, cambio automático..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="mt-2 block w-full rounded-lg border border-white/15 bg-[#0B0C10] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#F5B800] focus:outline-none"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
              <p className="text-xs text-slate-400">
                Sin compromiso hasta que aceptes el importe final por teléfono o WhatsApp.
              </p>
              <button
                type="submit"
                className="inline-flex min-h-[46px] items-center justify-center rounded-lg bg-[#F5B800] px-6 py-2.5 text-sm font-bold text-[#0B0C10] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#FFD038] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5B800]"
              >
                Generar presupuesto y enviar WhatsApp
              </button>
            </div>
          </form>

          <aside className="space-y-6 lg:col-span-5">
            <div className="rounded-xl border border-white/10 bg-[#13151C] p-6 sm:p-7">
              <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-4">
                <span className="text-sm font-semibold text-white">
                  Estimación en tiempo real
                </span>
                <span className="font-mono text-xs font-medium text-[#F5B800] tabular-nums">
                  Llegada {liveEstimate.etaWindow}
                </span>
              </div>

              <div className="py-6">
                <div className="text-xs font-medium text-slate-400">
                  Importe orientativo sin compromiso
                </div>
                <div className="mt-2 font-display text-5xl font-extrabold tracking-tight text-white tabular-nums">
                  {liveEstimate.minEur} € – {liveEstimate.maxEur} €
                </div>
                <p className="mt-2 text-xs text-slate-300">
                  {liveEstimate.breakdownLabel}
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  Zona: {liveEstimate.zoneName}
                </p>
              </div>

              <div className="space-y-3 border-t border-white/10 pt-5 text-sm text-slate-300">
                <div className="flex items-center gap-2.5">
                  <Smartphone className="h-4 w-4 text-[#F5B800] shrink-0" aria-hidden="true" />
                  <span>Aceptamos Bizum directo al número {BRAND_CONTACT.phoneDisplay}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <CreditCard className="h-4 w-4 text-[#F5B800] shrink-0" aria-hidden="true" />
                  <span>Datáfono a bordo para pago con tarjeta en la grúa</span>
                </div>
              </div>
            </div>

            {latestSubmission && (
              <div
                aria-live="polite"
                className="rounded-xl border border-[#F5B800]/50 bg-[#171A23] p-6"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#F5B800]"
                    aria-hidden="true"
                  />
                  <div className="min-w-0 flex-1 space-y-1">
                    <h3 className="font-display text-xl font-bold text-white">
                      Presupuesto enviado a WhatsApp ({latestSubmission.createdAtLabel})
                    </h3>
                    <p className="text-xs text-slate-300">
                      Recogida en {latestSubmission.pickupAddress} · Estimación{' '}
                      <span className="font-semibold text-white tabular-nums">
                        {latestSubmission.estimate.minEur} € – {latestSubmission.estimate.maxEur} €
                      </span>
                    </p>
                    <p className="text-xs text-slate-400">
                      Si no se abrió WhatsApp automáticamente, pulsa el botón verde para abrir el chat con los datos ya rellenados.
                    </p>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-3">
                  <a
                    href={latestSubmission.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-lg bg-[#25D366] px-3 py-2 text-xs font-bold text-[#0B0C10] whitespace-nowrap transition-opacity hover:opacity-90"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>WhatsApp</span>
                  </a>

                  <a
                    href={latestSubmission.mailtoUrl}
                    className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-lg border border-white/20 bg-[#0B0C10] px-3 py-2 text-xs font-semibold text-white whitespace-nowrap hover:border-white/40"
                  >
                    <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Correo</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => handleCopy(latestSubmission)}
                    className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-lg border border-white/15 bg-transparent px-3 py-2 text-xs font-semibold text-slate-200 whitespace-nowrap hover:border-[#F5B800]/60 hover:text-[#F5B800]"
                  >
                    <Copy className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{copiedId === latestSubmission.id ? 'Copiado' : 'Copiar'}</span>
                  </button>
                </div>

                {submissions.length > 1 && (
                  <div className="mt-4 border-t border-white/10 pt-3">
                    <p className="text-xs font-medium text-slate-400">
                      Solicitudes preparadas en esta sesión ({submissions.length})
                    </p>
                  </div>
                )}
              </div>
            )}

            <div className="rounded-xl border border-red-500/30 bg-[#1B1215] p-5">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold text-red-400">
                    ¿Urgencia inmediata en autovía o carretera?
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-white">
                    Llámanos directamente las 24 horas
                  </p>
                </div>
                <a
                  href={BRAND_CONTACT.phoneHref}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-sm font-bold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-red-500"
                >
                  <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span className="tabular-nums">{BRAND_CONTACT.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

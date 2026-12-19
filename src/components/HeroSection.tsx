import { Calculator, MessageCircle, Phone, Truck } from 'lucide-react';
import { useState } from 'react';
import { BRAND_CONTACT } from '../data/towData';

interface HeroSectionProps {
  onJumpToQuote: () => void;
}

const PROOF_METRICS = [
  {
    value: '24H / 365 días',
    label: 'Asistencia continua día, noche y festivos',
  },
  {
    value: '15–25 min',
    label: 'Llegada media en Gandía y La Safor',
  },
  {
    value: 'Hasta 3.500 kg',
    label: 'Plataforma porta-vehículos Iveco Daily',
  },
  {
    value: 'Bizum y Tarjeta',
    label: 'Pago cómodo al momento y sin compromiso',
  },
];

export function HeroSection({ onJumpToQuote }: HeroSectionProps) {
  const [logoFailed, setLogoFailed] = useState(false);
  const [fleetFailed, setFleetFailed] = useState(false);

  return (
    <section id="inicio" className="border-b border-white/10 bg-[#0B0C10]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-16">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
          <div className="flex flex-col justify-between gap-8 lg:col-span-6">
            <div className="space-y-5">
              <div className="flex flex-wrap items-center gap-2 text-sm font-medium text-slate-300">
                <span className="font-semibold text-[#F5B800]">Servicio 24H</span>
                <span aria-hidden="true" className="text-slate-600">
                  ·
                </span>
                <span>Gandía y La Safor</span>
                <span aria-hidden="true" className="text-slate-600">
                  ·
                </span>
                <span>Playa de Bellreguard</span>
              </div>

              <h1
                className="font-display font-extrabold tracking-tight text-white [text-wrap:balance]"
                style={{ fontSize: 'clamp(2.35rem, 4.3vw, 3.85rem)', lineHeight: 1.03 }}
              >
                Asistencia en carretera 24 horas en Gandía y La Safor
              </h1>

              <p className="max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
                Grúa plataforma propia para vehículos ligeros, turismos, furgonetas y
                motocicletas. Salida directa desde Playa de Bellreguard con presupuesto sin
                compromiso antes de mover tu vehículo.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={BRAND_CONTACT.phoneHref}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-lg bg-[#F5B800] px-5 py-3 text-base font-bold text-[#0B0C10] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#FFD038] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5B800]"
                >
                  <Phone className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <span className="tabular-nums">Llamar · {BRAND_CONTACT.phoneDisplay}</span>
                </a>

                <a
                  href={`https://wa.me/${BRAND_CONTACT.whatsappDigits}?text=${encodeURIComponent(
                    'Hola JGrúas Maravilla, necesito asistencia en carretera 24h.'
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-white/20 bg-[#13151C] px-5 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-white/40 hover:bg-[#1A1D26] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5B800]"
                >
                  <MessageCircle className="h-4 w-4 text-[#25D366] shrink-0" aria-hidden="true" />
                  <span>WhatsApp directo</span>
                </a>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <button
                  type="button"
                  onClick={onJumpToQuote}
                  className="inline-flex min-h-[36px] items-center gap-2 text-sm font-semibold text-[#F5B800] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5B800]"
                >
                  <Calculator className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Calcular presupuesto sin compromiso</span>
                </button>

                <p className="text-xs text-slate-400">
                  Aceptamos Bizum y Tarjeta
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 flex">
            <figure className="relative flex w-full flex-col overflow-hidden rounded-xl border border-white/10 bg-[#0D0E12]">
              {!logoFailed && (
                <div className="flex items-center justify-center border-b border-white/10 bg-[#0D0E12] px-6 py-4">
                  <img
                    src={BRAND_CONTACT.logoAssetPath}
                    alt="Emblema oficial JGrúas Maravilla"
                    referrerPolicy="no-referrer"
                    onError={() => setLogoFailed(true)}
                    className="h-32 w-auto object-contain sm:h-36"
                  />
                </div>
              )}

              {!fleetFailed ? (
                <div className="relative flex-1 overflow-hidden bg-white">
                  <img
                    src={BRAND_CONTACT.fleetWidePath}
                    alt="Flota real de JGrúas Maravilla: grúas plataforma Iveco Daily amarillas servicio 24 horas matrícula 4148 JVL"
                    referrerPolicy="no-referrer"
                    onError={() => setFleetFailed(true)}
                    className="h-full w-full object-cover object-center"
                  />
                </div>
              ) : (
                <div className="flex min-h-[220px] w-full flex-1 flex-col items-center justify-center gap-3 bg-[#151821] p-8 text-center">
                  <Truck className="h-12 w-12 text-[#F5B800]" aria-hidden="true" />
                  <p className="font-display text-2xl font-bold text-white">
                    Unidad Iveco Daily · Servicio 24H
                  </p>
                </div>
              )}

              <figcaption className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-[#13151C] px-5 py-3.5 text-xs text-slate-300">
                <span className="font-semibold text-white">
                  Unidad Iveco Daily · Matrícula 4148 JVL
                </span>
                <span className="text-slate-400">
                  Base en Ronda de les Marjals 35, Playa de Bellreguard
                </span>
              </figcaption>
            </figure>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {PROOF_METRICS.map((item) => (
            <div key={item.value} className="bg-[#13151C] px-5 py-4">
              <div className="font-display text-2xl font-bold tracking-tight text-white tabular-nums">
                {item.value}
              </div>
              <p className="mt-1 text-sm text-slate-400">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

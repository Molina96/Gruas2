import { ArrowRight, Check, Truck } from 'lucide-react';
import { useState } from 'react';
import { VEHICLE_SPECS, type VehicleCategory } from '../data/towData';

interface VehicleSelectorSectionProps {
  onSelectVehicleForQuote: (vehicle: VehicleCategory) => void;
}

export function VehicleSelectorSection({
  onSelectVehicleForQuote,
}: VehicleSelectorSectionProps) {
  const [activeId, setActiveId] = useState<VehicleCategory>('turismo');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const activeSpec =
    VEHICLE_SPECS.find((item) => item.id === activeId) ?? VEHICLE_SPECS[0];

  return (
    <section id="vehiculos" className="border-b border-white/10 bg-[#0B0C10] py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl space-y-3">
            <p className="text-sm font-semibold text-[#F5B800]">
              Flota preparada por categoría
            </p>
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl [text-wrap:balance]">
              Vehículos que trasladamos con amarre homologado
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Categorías de vehículos"
            className="flex flex-wrap gap-1.5 rounded-xl border border-white/10 bg-[#13151C] p-1.5"
          >
            {VEHICLE_SPECS.map((spec) => {
              const isSelected = spec.id === activeId;
              return (
                <button
                  key={spec.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveId(spec.id)}
                  className={`min-h-[40px] rounded-lg px-4 py-2 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5B800] ${
                    isSelected
                      ? 'bg-[#F5B800] text-[#0B0C10]'
                      : 'text-slate-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {spec.label}
                </button>
              );
            })}
          </div>
        </div>

        <div
          role="tabpanel"
          aria-label={activeSpec.label}
          className="mt-8 grid grid-cols-1 items-stretch gap-8 rounded-xl border border-white/10 bg-[#13151C] p-6 sm:p-8 lg:grid-cols-12"
        >
          <div className="flex flex-col justify-between gap-6 lg:col-span-7">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-400">
                <span className="font-semibold text-[#F5B800]">{activeSpec.label}</span>
                <span aria-hidden="true">·</span>
                <span>{activeSpec.maxWeight}</span>
              </div>

              <h3 className="font-display text-2xl font-bold text-white sm:text-3xl">
                {activeSpec.headline}
              </h3>

              <p className="text-base leading-relaxed text-slate-300">
                {activeSpec.description}
              </p>

              <div className="grid grid-cols-1 gap-4 border-t border-white/10 pt-5 sm:grid-cols-2">
                <div>
                  <p className="text-xs font-medium text-slate-400">Sistema de sujeción</p>
                  <p className="mt-1 text-sm font-semibold text-white">
                    {activeSpec.tieDownSystem}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-400">Plataforma y rampa</p>
                  <p className="mt-1 text-sm font-semibold text-white">
                    {activeSpec.rampProfile}
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => onSelectVehicleForQuote(activeSpec.id)}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#F5B800] px-5 py-2.5 text-sm font-bold text-[#0B0C10] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#FFD038] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5B800]"
              >
                <span>Solicitar grúa para {activeSpec.label.toLowerCase()}</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-5 rounded-xl border border-white/10 bg-[#0E1015] p-4 sm:p-5 lg:col-span-5">
            {!failedImages[activeSpec.id] ? (
              <div className="aspect-[4/3] w-full overflow-hidden rounded-lg border border-white/10 bg-[#13151C]">
                <img
                  src={activeSpec.imageUrl}
                  alt={activeSpec.imageAlt}
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setFailedImages((prev) => ({ ...prev, [activeSpec.id]: true }))
                  }
                  className="h-full w-full object-cover object-center"
                />
              </div>
            ) : (
              <div className="flex aspect-[4/3] w-full flex-col items-center justify-center gap-2 rounded-lg border border-white/10 bg-[#13151C] p-6 text-center">
                <Truck className="h-10 w-10 text-[#F5B800]" aria-hidden="true" />
                <p className="text-sm font-semibold text-white">{activeSpec.label}</p>
              </div>
            )}

            <div className="space-y-3 px-1">
              <p className="text-xs font-semibold text-slate-400">
                Asistencias habituales en esta categoría
              </p>
              <ul className="space-y-2.5">
                {activeSpec.commonCases.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-slate-200">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#F5B800]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

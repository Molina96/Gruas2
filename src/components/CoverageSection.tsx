import { ArrowRight, ExternalLink, MapPin, Truck } from 'lucide-react';
import { useState } from 'react';
import { BRAND_CONTACT, COVERAGE_ZONES } from '../data/towData';

interface CoverageSectionProps {
  onSelectZoneForQuote: (zoneId: string) => void;
}

export function CoverageSection({ onSelectZoneForQuote }: CoverageSectionProps) {
  const [selectedZoneId, setSelectedZoneId] = useState<string>(COVERAGE_ZONES[0].id);
  const [photoFailed, setPhotoFailed] = useState(false);

  const activeZone =
    COVERAGE_ZONES.find((zone) => zone.id === selectedZoneId) ?? COVERAGE_ZONES[0];

  return (
    <section id="cobertura" className="border-b border-white/10 bg-[#0E1016] py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl space-y-3">
          <p className="text-sm font-semibold text-[#F5B800]">
            Cobertura comarcal Gandía y La Safor
          </p>
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl [text-wrap:balance]">
            Base en Playa de Bellreguard con llegada rápida a toda la comarca
          </h2>
          <p className="text-base text-slate-300">
            Selecciona tu municipio o corredor vial para consultar el tiempo estimado de
            llegada y rutas principales de acceso.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          <div className="flex flex-col gap-2.5 lg:col-span-5">
            {COVERAGE_ZONES.map((zone) => {
              const isSelected = zone.id === activeZone.id;
              return (
                <button
                  key={zone.id}
                  type="button"
                  onClick={() => setSelectedZoneId(zone.id)}
                  aria-pressed={isSelected}
                  className={`flex min-h-[56px] items-center justify-between gap-4 rounded-xl border px-4 py-3 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5B800] ${
                    isSelected
                      ? 'border-[#F5B800] bg-[#191C24] text-white'
                      : 'border-white/10 bg-[#13151C] text-slate-300 hover:border-white/25 hover:text-white'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="truncate text-sm font-semibold">{zone.name}</div>
                    <div className="mt-0.5 truncate text-xs text-slate-400">
                      {zone.corridors}
                    </div>
                  </div>
                  <span
                    className={`font-mono text-xs font-semibold whitespace-nowrap shrink-0 tabular-nums ${
                      isSelected ? 'text-[#F5B800]' : 'text-slate-300'
                    }`}
                  >
                    {zone.etaWindow}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-col justify-between gap-6 rounded-xl border border-white/10 bg-[#13151C] p-6 lg:col-span-7">
            <div className="overflow-hidden rounded-lg border border-white/10 bg-[#0B0C10]">
              {!photoFailed ? (
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#151821]">
                  <img
                    src={BRAND_CONTACT.fleetWidePath}
                    alt="Unidades Iveco Daily de JGrúas Maravilla listas para salir desde Playa de Bellreguard hacia Gandía y La Safor"
                    referrerPolicy="no-referrer"
                    onError={() => setPhotoFailed(true)}
                    className="h-full w-full object-cover object-center"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0B0C10]/85 via-[#0B0C10]/30 to-transparent"
                  />
                </div>
              ) : (
                <div className="flex aspect-[16/9] w-full flex-col items-center justify-center gap-2 bg-[#151821] p-6 text-center">
                  <Truck className="h-10 w-10 text-[#F5B800]" aria-hidden="true" />
                  <p className="text-sm font-semibold text-white">
                    Base operativa · Playa de Bellreguard
                  </p>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-[#0F1117] px-4 py-2.5 text-xs text-slate-300">
                <span>Salida desde Ronda de les Marjals 35, Playa de Bellreguard</span>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${activeZone.mapsQuery}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-[#F5B800] hover:underline"
                >
                  <span>Ver zona en Maps</span>
                  <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs font-medium text-[#F5B800]">
                  <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>Zona seleccionada</span>
                </div>
                <h3 className="font-display text-2xl font-bold text-white">
                  {activeZone.name}
                </h3>
                <p className="text-sm text-slate-300">{activeZone.highlights}</p>
                <div className="flex flex-wrap items-center gap-3 pt-1 text-xs text-slate-400 tabular-nums">
                  <span>Distancia desde base: {activeZone.distanceKm} km</span>
                  <span aria-hidden="true">·</span>
                  <span>Llegada estimada: {activeZone.etaWindow}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onSelectZoneForQuote(activeZone.id)}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#F5B800] px-4 py-2.5 text-sm font-bold text-[#0B0C10] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#FFD038] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5B800]"
              >
                <span>Usar esta zona</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

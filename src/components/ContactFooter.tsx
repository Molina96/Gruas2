import { Download, ExternalLink, FileImage, Mail, MapPin, Phone, X } from 'lucide-react';
import { useState } from 'react';
import { BRAND_CONTACT } from '../data/towData';

const IS_STANDALONE =
  typeof window !== 'undefined' &&
  Boolean((window as unknown as { __JGRUAS_STANDALONE__?: boolean }).__JGRUAS_STANDALONE__);

export function ContactFooter() {
  const [flyerModalOpen, setFlyerModalOpen] = useState(false);

  return (
    <>
      <section id="contacto" className="border-b border-white/10 bg-[#0E1016] py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-6">
              <img
                src={BRAND_CONTACT.logoAssetPath}
                alt="Logotipo oficial JGrúas Maravilla"
                referrerPolicy="no-referrer"
                className="h-20 w-auto rounded-lg border border-white/10 bg-[#0D0E12] p-1.5 object-contain"
              />
              <p className="text-sm font-semibold text-[#F5B800]">
                Contacto directo 24H
              </p>
              <h2 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl [text-wrap:balance]">
                JGrúas Maravilla en Playa de Bellreguard
              </h2>
              <p className="max-w-lg text-base text-slate-300">
                Atención telefónica y por WhatsApp las 24 horas para Gandía, Bellreguard y
                toda la comarca de La Safor. Aceptamos Bizum y Tarjeta. Presupuesto sin
                compromiso.
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={BRAND_CONTACT.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/20 bg-[#13151C] px-4 py-2.5 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:border-[#F5B800]/60 hover:text-[#F5B800]"
                >
                  <MapPin className="h-4 w-4 text-[#F5B800] shrink-0" aria-hidden="true" />
                  <span>Abrir en Google Maps</span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={() => setFlyerModalOpen(true)}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/15 bg-transparent px-4 py-2.5 text-sm font-semibold text-slate-200 whitespace-nowrap transition-colors hover:border-white/35 hover:text-white"
                >
                  <FileImage className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Ver tarjeta oficial 24H</span>
                </button>

                {!IS_STANDALONE && (
                  <a
                    href="/jgruas-maravilla.html"
                    download="jgruas-maravilla.html"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#F5B800] px-4 py-2.5 text-sm font-bold text-[#0B0C10] whitespace-nowrap transition-colors hover:bg-[#FFD038] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5B800]"
                  >
                    <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Descargar web (1 archivo)</span>
                  </a>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-6">
              <a
                href={BRAND_CONTACT.phoneHref}
                className="flex flex-col justify-between gap-4 rounded-xl border border-white/10 bg-[#13151C] p-6 transition-colors hover:border-[#F5B800]/50"
              >
                <Phone className="h-5 w-5 text-[#F5B800]" aria-hidden="true" />
                <div>
                  <div className="text-xs font-medium text-slate-400">
                    Teléfono y WhatsApp 24H
                  </div>
                  <div className="mt-1 font-display text-3xl font-extrabold text-white tabular-nums">
                    {BRAND_CONTACT.phoneDisplay}
                  </div>
                </div>
              </a>

              <a
                href={`mailto:${BRAND_CONTACT.email}`}
                className="flex flex-col justify-between gap-4 rounded-xl border border-white/10 bg-[#13151C] p-6 transition-colors hover:border-[#F5B800]/50"
              >
                <Mail className="h-5 w-5 text-[#F5B800]" aria-hidden="true" />
                <div>
                  <div className="text-xs font-medium text-slate-400">
                    Correo electrónico
                  </div>
                  <div className="mt-1 break-all text-base font-semibold text-white">
                    {BRAND_CONTACT.email}
                  </div>
                </div>
              </a>

              <div className="flex flex-col justify-between gap-3 rounded-xl border border-white/10 bg-[#13151C] p-6 sm:col-span-2">
                <div className="flex items-start gap-3">
                  <MapPin
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#F5B800]"
                    aria-hidden="true"
                  />
                  <div>
                    <div className="text-xs font-medium text-slate-400">
                      Dirección de base operativa
                    </div>
                    <div className="mt-1 text-base font-semibold text-white">
                      {BRAND_CONTACT.address}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-[#0B0C10] py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 text-xs text-slate-400 sm:flex-row sm:items-center sm:px-6">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-display text-base font-bold text-white">
              JGrúas Maravilla
            </span>
            <span aria-hidden="true">·</span>
            <span>Asistencia en Carretera 24H</span>
            <span aria-hidden="true">·</span>
            <span>Gandía y La Safor</span>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <a href="#servicios" className="hover:text-white">
              Servicios
            </a>
            <a href="#vehiculos" className="hover:text-white">
              Vehículos
            </a>
            <a href="#cobertura" className="hover:text-white">
              Cobertura
            </a>
            <a href="#presupuesto" className="hover:text-white">
              Presupuesto
            </a>
          </div>
        </div>
      </footer>

      {flyerModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Tarjeta oficial JGrúas Maravilla Servicio 24H"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setFlyerModalOpen(false)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-lg overflow-hidden rounded-xl border border-white/15 bg-[#13151C] p-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-2 flex items-center justify-between px-1">
              <span className="text-sm font-semibold text-white">
                Tarjeta oficial JGrúas Maravilla · Servicio 24H
              </span>
              <button
                type="button"
                onClick={() => setFlyerModalOpen(false)}
                aria-label="Cerrar tarjeta oficial"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 text-slate-200 hover:bg-white/10"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <img
              src={BRAND_CONTACT.fleetAssetPath}
              alt="Tarjeta informativa oficial de JGrúas Maravilla Servicio 24H"
              referrerPolicy="no-referrer"
              className="max-h-[78vh] w-full rounded-lg object-contain bg-[#0B0C10]"
            />
          </div>
        </div>
      )}
    </>
  );
}

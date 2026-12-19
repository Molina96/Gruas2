import { SERVICES_LIST } from '../data/towData';

export function ServicesSection() {
  return (
    <section id="servicios" className="border-b border-white/10 bg-[#0E1016] py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl space-y-3">
          <p className="text-sm font-semibold text-[#F5B800]">
            Servicios de grúa y rescate
          </p>
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl [text-wrap:balance]">
            Asistencia directa sin intermediarios ni esperas innecesarias
          </h2>
          <p className="text-base text-slate-300">
            Tratamos directamente contigo por teléfono o WhatsApp para enviarte la plataforma
            adecuada al punto exacto de la incidencia.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          {SERVICES_LIST.map((service, index) => (
            <article
              key={service.number}
              className={`flex flex-col justify-between gap-5 rounded-xl border border-white/10 bg-[#13151C] p-6 sm:p-7 ${
                index === 0 ? 'md:border-[#F5B800]/30' : ''
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-3">
                  <span className="font-mono text-sm font-semibold text-[#F5B800] tabular-nums">
                    {service.number}
                  </span>
                  <span className="text-xs text-slate-400">{service.coverageNote}</span>
                </div>

                <h3 className="font-display text-2xl font-bold tracking-tight text-white">
                  {service.title}
                </h3>

                <p className="text-sm leading-relaxed text-slate-200">{service.summary}</p>
                <p className="text-sm leading-relaxed text-slate-400">{service.detail}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

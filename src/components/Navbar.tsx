import { Menu, Phone, X } from 'lucide-react';
import { useState } from 'react';
import { BRAND_CONTACT } from '../data/towData';

const NAV_LINKS = [
  { href: '#servicios', label: 'Servicios' },
  { href: '#vehiculos', label: 'Vehículos' },
  { href: '#cobertura', label: 'Cobertura' },
  { href: '#presupuesto', label: 'Presupuesto' },
  { href: '#contacto', label: 'Contacto' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0B0C10]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2.5 sm:gap-6 sm:px-6 md:gap-8">
        <a
          href="#inicio"
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5B800]"
        >
          <img
            src={BRAND_CONTACT.logoAssetPath}
            alt="Logotipo JGrúas Maravilla"
            referrerPolicy="no-referrer"
            className="h-9 w-auto rounded object-contain sm:h-10"
          />
          <span className="font-display text-lg font-extrabold tracking-tight text-white sm:text-2xl">
            JGrúas Maravilla
          </span>
        </a>

        <nav
          aria-label="Navegación principal"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-300"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#F5B800] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5B800]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <a
            href={BRAND_CONTACT.phoneHref}
            aria-label={`Llamar ${BRAND_CONTACT.phoneDisplay}`}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#F5B800] px-3 py-2 text-xs font-semibold text-[#0B0C10] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#FFD038] sm:gap-2 sm:px-4 sm:py-2.5 sm:text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5B800]"
          >
            <Phone className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline">Llamar </span>
            <span className="tabular-nums">{BRAND_CONTACT.phoneDisplay}</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-[#13151C] text-slate-100 md:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5B800]"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Menú móvil"
          className="border-t border-white/10 bg-[#111319] px-4 py-3 md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[44px] items-center rounded-md px-3 text-base font-medium text-slate-200 transition-colors hover:bg-white/5 hover:text-[#F5B800]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}

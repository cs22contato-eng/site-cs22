import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { CS22_BRAND, CS22_IMAGES } from '../config/siteConfig';

interface NavbarProps {
  onRequestDiagnostic: (origin: string) => void;
}

const NAV_LINKS = [
  { href: '#inicio', label: 'Início' },
  { href: '#marketing-servicos', label: 'Serviços' },
  { href: '#marketing-planos', label: 'Planos' },
  { href: '#como-funciona', label: 'Como Funciona' },
  { href: '#marketing-faq', label: 'FAQ' },
] as const;

export function Navbar({ onRequestDiagnostic }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="cs22-glass-header sticky top-0 z-40 w-full">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        {/* Zona 1: Logo original preservada integralmente */}
        <a
          href="#inicio"
          aria-label={`${CS22_BRAND.name} — Voltar ao início`}
          className="flex shrink-0 items-center whitespace-nowrap rounded-md py-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3978B9]"
        >
          <img
            src={CS22_IMAGES.logoTransparent}
            alt="CS22 — Tecnologia que impulsiona negócios"
            referrerPolicy="no-referrer"
            className="h-8 w-auto object-contain sm:h-9"
          />
        </a>

        {/* Zona 2: Links de navegação principais em linha única */}
        <nav
          aria-label="Navegação principal"
          className="hidden items-center gap-5 text-[13px] font-medium text-[#292B2D] lg:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative shrink-0 whitespace-nowrap py-1 transition-colors duration-150 hover:text-[#3978B9] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3978B9] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-[#3978B9] after:transition-all after:duration-150 hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zona 3: Ação principal única + toggle mobile/tablet */}
        <div className="flex shrink-0 items-center gap-2.5">
          <button
            type="button"
            onClick={() => onRequestDiagnostic('header_cta')}
            className="cs22-btn-primary hidden sm:inline-flex min-h-[40px] shrink-0 items-center justify-center rounded-lg px-4 py-2 text-xs font-semibold tracking-wide whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#292B2D]"
          >
            Fale com a CS22
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
            aria-expanded={mobileOpen}
            aria-controls="cs22-mobile-nav"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#D9DDE0] bg-white text-[#292B2D] transition-colors hover:border-[#3978B9] hover:text-[#3978B9] lg:hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3978B9]"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Menu Mobile / Tablet */}
      {mobileOpen && (
        <div
          id="cs22-mobile-nav"
          className="border-t border-[#D9DDE0] bg-[#F5F6F7]/95 px-4 py-4 backdrop-blur-md lg:hidden"
        >
          <nav aria-label="Navegação mobile" className="mx-auto flex max-w-7xl flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium text-[#292B2D] transition-colors hover:bg-white hover:text-[#3978B9]"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onRequestDiagnostic('mobile_menu_cta');
              }}
              className="cs22-btn-primary mt-2 flex min-h-[44px] w-full items-center justify-center rounded-lg px-4 py-2.5 text-sm font-semibold whitespace-nowrap cursor-pointer"
            >
              Fale com a CS22
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}

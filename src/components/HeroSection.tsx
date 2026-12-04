import { ArrowDownRight, ArrowRight } from 'lucide-react';
import { CS22_IMAGES } from '../config/siteConfig';
import { trackCs22Event } from '../utils/analytics';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onStartDiagnostic: (origin: string) => void;
}

export function HeroSection({ onStartDiagnostic }: HeroSectionProps) {
  return (
    <section
      id="inicio"
      aria-labelledby="hero-title"
      className="relative overflow-hidden bg-white pt-12 pb-16 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28"
    >
      {/* Brilho suave sutil em prata e cobre sem sobrecarregar */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-[420px] w-[420px] rounded-full bg-[#D2A17F]/14 blur-3xl"
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Coluna Editorial Principal */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-xs font-semibold tracking-wide text-[#8E5532]">
              CS22 · Tecnologia que impulsiona negócios
            </p>

            <h1
              id="hero-title"
              className="font-display mt-4 text-[clamp(2.15rem,3.8vw,3.35rem)] font-bold leading-[1.1] tracking-tight text-[#25282B]"
            >
              Sua empresa merece uma estrutura digital à altura do que você está construindo.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#4B5259] sm:text-lg">
              Marketing, gestão, relacionamento e tecnologia em soluções que trabalham juntas para organizar sua operação e impulsionar seus negócios.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#solucoes"
                onClick={() => trackCs22Event('diagnostic_request', 'hero_solutions_cta', 'ecossistema')}
                className="cs22-btn-primary inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8E5532]"
              >
                <span>Conheça nossas soluções</span>
                <ArrowDownRight className="h-4 w-4 text-white" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={() => onStartDiagnostic('hero_secondary_cta')}
                className="cs22-btn-secondary inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8E5532]"
              >
                <span>Fale com a CS22</span>
                <ArrowRight className="h-4 w-4 text-[#8E5532]" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-8 border-t border-[#D9DDE1] pt-5">
              <p className="text-xs font-medium text-[#4B5259] sm:text-sm">
                Marketing digital <span aria-hidden="true">·</span> CRM <span aria-hidden="true">·</span> ERP <span aria-hidden="true">·</span> Sites e automações para pequenas e médias empresas
              </p>
            </div>
          </div>

          {/* Imagem 01 — Hero Principal (16:9 horizontal, sem carrossel automático) */}
          <div className="lg:col-span-6">
            <div className="h-full overflow-hidden rounded-2xl border border-[#D9DDE1] bg-[#F5F6F7] shadow-[0_24px_54px_-24px_rgba(37,40,43,0.18)]">
              <div className="aspect-[16/10] w-full lg:h-full lg:aspect-auto">
                <ResilientImage
                  src={CS22_IMAGES.heroStructure}
                  alt="Ambiente corporativo minimalista com notebook, smartphone e detalhes metálicos representando a estrutura digital integrada da CS22"
                  loading="eager"
                  fetchPriority="high"
                  className="h-full w-full object-cover object-[75%_82%]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

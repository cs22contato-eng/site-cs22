import { ArrowDownRight, MessageCircle } from 'lucide-react';
import { CS22_IMAGES } from '../config/siteConfig';
import { trackCs22Event } from '../utils/analytics';
import { buildServiceWhatsAppUrl, DiagnosticNeedValue } from '../utils/cs22Logic';
import { ResilientImage } from './ResilientImage';
import { MarketingPlansComparison } from './marketing/MarketingPlansComparison';
import { MarketingPortfolioAndMethod } from './marketing/MarketingPortfolioAndMethod';
import { MarketingProcessAndFaq } from './marketing/MarketingProcessAndFaq';

interface MarketingPlansSectionProps {
  onSelectNeed: (need: DiagnosticNeedValue, origin: string) => void;
}

export function MarketingPlansSection({ onSelectNeed }: MarketingPlansSectionProps) {
  return (
    <section
      id="marketing"
      aria-labelledby="marketing-title"
      className="bg-[#F5F6F7]"
    >
      {/* Âncoras preservadas para compatibilidade de navegação */}
      <span id="inicio" className="sr-only" aria-hidden="true" />
      <span id="planos" className="sr-only" aria-hidden="true" />

      {/* 1. Hero — CS22 Marketing e Presença Digital */}
      <div className="cs22-tech-grid-light relative overflow-hidden bg-[#F5F6F7] pt-14 pb-16 sm:pt-20 sm:pb-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 h-[360px] w-[360px] rounded-full bg-[#3978B9]/12 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 h-[280px] w-[280px] rounded-full bg-[#B87348]/10 blur-3xl"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-wide text-[#96552F]">
                CS22 · Marketing e Presença Digital
              </p>

              <h1
                id="marketing-title"
                className="font-display mt-3 text-[clamp(1.75rem,3.8vw,3.35rem)] font-bold leading-[1.09] tracking-tight text-[#292B2D]"
              >
                Presença digital estratégica para empresas que precisam comunicar valor com clareza.
              </h1>

              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#4B5259] sm:text-lg">
                A unidade Marketing e Presença Digital da CS22 reúne planejamento editorial, comunicação visual, produção de conteúdo, campanhas comerciais e gestão de tráfego pago em uma operação estruturada para negócios de diferentes segmentos.
              </p>

              <p className="mt-3 text-sm font-medium text-[#292B2D]">
                CS22 <span aria-hidden="true">·</span> Tecnologia que impulsiona negócios.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <a
                  href={buildServiceWhatsAppUrl(
                    'Olá, equipe CS22! Quero entender qual plano de Marketing e Presença Digital atende melhor à minha empresa.',
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackCs22Event('whatsapp_click', 'marketing_hero', 'falar_com_cs22')
                  }
                  className="cs22-btn-copper inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg px-5 py-3 text-center text-sm font-semibold sm:w-auto sm:whitespace-nowrap"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Conversar pelo WhatsApp</span>
                </a>

                <a
                  href="#marketing-planos"
                  className="cs22-btn-secondary inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg px-5 py-3 text-center text-sm font-semibold sm:w-auto sm:whitespace-nowrap"
                >
                  <span>Comparar planos e valores</span>
                  <ArrowDownRight className="h-4 w-4 shrink-0 text-[#3978B9]" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="cs22-glass-card overflow-hidden rounded-2xl p-2.5">
                <div className="overflow-hidden rounded-xl border border-[#D9DDE0] bg-white">
                  <div className="aspect-[16/10] w-full">
                    <ResilientImage
                      src={CS22_IMAGES.marketingShowcase}
                      alt="Dispositivo móvel exibindo peças visuais e organização de comunicação digital da CS22"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="border-t border-[#D9DDE0] bg-[#292B2D] px-4 py-3 text-xs text-[#D9DDE0]">
                    <p className="font-semibold text-white">
                      Operação estruturada de comunicação empresarial
                    </p>
                    <p className="mt-0.5 text-[11px] text-[#D9DDE0]/90">
                      Presença digital · Conteúdo · Campanhas · Tráfego pago
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Problemas de Comunicação, 3. Metodologia e 4. Categorias de Serviços */}
      <MarketingPortfolioAndMethod />

      {/* 5. Três Planos, Quadro Comparativo e 6. Serviços Adicionais */}
      <MarketingPlansComparison onSelectNeed={onSelectNeed} />

      {/* 7. Processo em 10 Etapas + Regras, 8. FAQ e 9. CTA Final WhatsApp */}
      <MarketingProcessAndFaq onSelectNeed={onSelectNeed} />
    </section>
  );
}

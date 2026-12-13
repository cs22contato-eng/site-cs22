import { useState } from 'react';
import {
  ArrowRight,
  ChevronDown,
  Info,
  Instagram,
  ShieldCheck,
} from 'lucide-react';
import { WhatsAppIcon } from '../WhatsAppIcon';
import { CS22_CONTACT_CONFIG } from '../../config/siteConfig';
import { trackCs22Event } from '../../utils/analytics';
import {
  buildServiceWhatsAppUrl,
  DiagnosticNeedValue,
  MARKETING_FAQ_ITEMS,
  MARKETING_LIMITS,
  MARKETING_ONBOARDING_STEPS,
} from '../../utils/cs22Logic';

interface MarketingProcessAndFaqProps {
  onSelectNeed: (need: DiagnosticNeedValue, origin: string) => void;
}

export function MarketingProcessAndFaq({ onSelectNeed }: MarketingProcessAndFaqProps) {
  const [openFaqId, setOpenFaqId] = useState<string | null>(MARKETING_FAQ_ITEMS[0].id);

  const toggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  return (
    <>
      {/* 7. Como funciona a contratação (10 etapas) + Regras Operacionais */}
      <div id="como-funciona" className="border-t border-[#D9DDE0] bg-white py-16 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-wide text-[#3978B9]">
              Como Funciona a Contratação · Fluxo Operacional
            </p>
            <h2 className="font-display mt-2.5 text-2xl font-bold leading-tight tracking-tight text-[#292B2D] sm:text-3xl">
              Do primeiro contato à publicação e acompanhamento em 10 etapas claras.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#4B5259]">
              Cada contratação segue um fluxo estruturado para garantir alinhamento comercial, coleta organizada de materiais e execução dentro do escopo acordado.
            </p>
          </div>

          <ol className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {MARKETING_ONBOARDING_STEPS.map((item) => (
              <li
                key={item.step}
                className="cs22-surface-card flex flex-col justify-between rounded-2xl p-5"
              >
                <div>
                  <span className="font-display text-xs font-bold tabular-nums text-[#96552F]">
                    Etapa {item.step}
                  </span>
                  <h4 className="font-display mt-2 text-base font-bold text-[#292B2D]">
                    {item.title}
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-[#4B5259]">
                    {item.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          {/* Regras Operacionais Explícitas */}
          <div
            aria-label="Regras operacionais de Marketing e Presença Digital"
            className="mt-10 rounded-2xl border border-[#D9DDE0] bg-[#F5F6F7] p-6 sm:p-7"
          >
            <div className="flex items-center gap-2.5 text-sm font-bold text-[#292B2D]">
              <Info className="h-4 w-4 shrink-0 text-[#3978B9]" aria-hidden="true" />
              <span>Regras operacionais e transparência de escopo</span>
            </div>
            <ul className="mt-4 grid grid-cols-1 gap-3 text-xs leading-relaxed text-[#4B5259] md:grid-cols-2">
              {MARKETING_LIMITS.map((rule) => (
                <li key={rule} className="flex items-start gap-2.5">
                  <ShieldCheck
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#96552F]"
                    aria-hidden="true"
                  />
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* 8. Perguntas Frequentes de Marketing e Presença Digital + 9. CTA Final WhatsApp */}
      <div id="marketing-faq" className="border-t border-[#D9DDE0] bg-[#F5F6F7] py-16 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl">
            <div className="text-center">
              <p className="text-xs font-semibold tracking-wide text-[#3978B9]">
                Dúvidas Frequentes
              </p>
              <h2 className="font-display mt-2.5 text-2xl font-bold leading-tight tracking-tight text-[#292B2D] sm:text-3xl">
                Perguntas frequentes sobre Marketing e Presença Digital
              </h2>
              <p className="mt-3 text-sm text-[#4B5259] sm:text-base">
                Esclarecimentos diretos sobre materiais, captação presencial, verba de anúncios e escopo de atuação.
              </p>
            </div>

            <div className="mt-8 divide-y divide-[#D9DDE0] rounded-2xl border border-[#D9DDE0] bg-white">
              {MARKETING_FAQ_ITEMS.map((item) => {
                const isOpen = openFaqId === item.id;
                const panelId = `mkt-faq-panel-${item.id}`;
                const buttonId = `mkt-faq-button-${item.id}`;

                return (
                  <div key={item.id}>
                    <h4>
                      <button
                        id={buttonId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => toggleFaq(item.id)}
                        className="flex min-h-[54px] w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-[#292B2D] transition-colors duration-150 hover:text-[#3978B9] sm:px-6 sm:text-base cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#3978B9]"
                      >
                        <span>{item.question}</span>
                        <ChevronDown
                          className={`h-5 w-5 shrink-0 text-[#3978B9] transition-transform duration-150 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    </h4>

                    {isOpen && (
                      <div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        className="px-5 pb-5 text-sm leading-relaxed text-[#4B5259] sm:px-6"
                      >
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* 9. CTA Final de Marketing para WhatsApp */}
          <div className="cs22-featured-glass-dark relative mt-14 overflow-hidden rounded-3xl bg-[#292B2D] p-7 text-[#F5F6F7] sm:p-10">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="text-xs font-semibold tracking-wide text-[#E0A27A]">
                  CS22 · Tecnologia que impulsiona negócios.
                </p>
                <h3 className="font-display mt-2.5 text-2xl font-bold leading-tight text-white sm:text-3xl">
                  Estruture a presença digital da sua empresa com clareza e método.
                </h3>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#D9DDE0] sm:text-base">
                  Converse diretamente com a equipe CS22 pelo WhatsApp para alinhar o plano ideal entre Presença Digital, Presença + Conteúdo, Presença + Conteúdo + Comercial ou serviços adicionais.
                </p>
              </div>

              <div className="flex flex-col gap-3 lg:col-span-5 lg:items-end">
                <a
                  href={buildServiceWhatsAppUrl(
                    'Olá, equipe CS22! Gostaria de contratar os serviços de Marketing e Presença Digital.',
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackCs22Event(
                      'whatsapp_click',
                      'marketing_final_cta',
                      'marketing_whatsapp',
                    )
                  }
                  className="cs22-btn-copper inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg px-5 py-3 text-center text-sm font-semibold leading-snug sm:whitespace-nowrap lg:w-auto"
                >
                  <WhatsAppIcon className="h-4 w-4 shrink-0" />
                  <span>Contratar pelo WhatsApp</span>
                </a>

                <div className="flex w-full items-center gap-2.5 lg:justify-end">
                  <button
                    type="button"
                    onClick={() =>
                      onSelectNeed('marketing-presenca-conteudo', 'marketing_final_diag')
                    }
                    className="cs22-btn-glass-dark inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-center text-xs font-semibold leading-snug cursor-pointer sm:px-4 sm:whitespace-nowrap lg:flex-none"
                  >
                    <span>Solicitar análise pelo formulário</span>
                    <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#6BA2DB]" aria-hidden="true" />
                  </button>

                  <a
                    href={CS22_CONTACT_CONFIG.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram oficial da CS22"
                    title="Instagram"
                    className="cs22-btn-glass-dark inline-flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-lg"
                  >
                    <Instagram className="h-4 w-4 text-[#E0A27A]" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

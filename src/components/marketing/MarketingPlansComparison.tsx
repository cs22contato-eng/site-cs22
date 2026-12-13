import { ArrowRight, Check, Info, MessageCircle, PlusCircle } from 'lucide-react';
import { trackCs22Event } from '../../utils/analytics';
import {
  buildServiceWhatsAppUrl,
  DiagnosticNeedValue,
  MARKETING_ADDONS,
  MARKETING_PLANS,
} from '../../utils/cs22Logic';
import { MarketingComparisonCard } from './MarketingComparisonCard';

interface MarketingPlansComparisonProps {
  onSelectNeed: (need: DiagnosticNeedValue, origin: string) => void;
}

export function MarketingPlansComparison({ onSelectNeed }: MarketingPlansComparisonProps) {
  return (
    <div id="marketing-planos" className="bg-[#F5F6F7] py-16 sm:py-22">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Cabeçalho dos Planos Comerciais */}
        <div className="max-w-3xl">
          <p className="text-xs font-semibold tracking-wide text-[#3978B9]">
            Planos Comerciais · Marketing e Presença Digital
          </p>
          <h3 className="font-display mt-2.5 text-2xl font-bold leading-tight tracking-tight text-[#292B2D] sm:text-4xl">
            Escolha a estrutura ideal para a comunicação da sua empresa.
          </h3>
          <p className="mt-3 text-base leading-relaxed text-[#4B5259]">
            Cada plano reúne planejamento, consistência visual e entregas objetivas, com perfil indicado, benefícios práticos e limites claros de execução.
          </p>
        </div>

        {/* 3 Cards Comerciais Completos */}
        <div className="mt-10 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-3">
          {MARKETING_PLANS.map((plan) => (
            <article
              key={plan.id}
              className={`flex flex-col justify-between rounded-2xl p-5 sm:p-7 ${
                plan.featured ? 'cs22-featured-card' : 'cs22-surface-card'
              }`}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold tracking-wide text-[#3978B9]">
                    {plan.periodicityLabel}
                  </span>
                  {plan.highlightNote && (
                    <span className="text-xs font-semibold text-[#96552F]">
                      {plan.highlightNote}
                    </span>
                  )}
                </div>

                <h4 className="font-display mt-2 text-2xl font-bold tracking-tight text-[#292B2D]">
                  {plan.name}
                </h4>

                <p className="font-display mt-3 text-3xl font-bold tracking-tight tabular-nums text-[#292B2D]">
                  {plan.monthlyPrice}
                </p>

                <p className="mt-2.5 text-sm leading-relaxed text-[#4B5259]">
                  {plan.description}
                </p>

                {/* Perfil de empresa indicado */}
                <div className="mt-4 border-t border-[#D9DDE0] pt-3.5">
                  <p className="text-xs font-semibold tracking-wide text-[#96552F]">
                    Perfil indicado
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#292B2D]">
                    {plan.recommendedProfile}
                  </p>
                </div>

                <div className="cs22-hairline my-4" aria-hidden="true" />

                {/* Entregas incluídas */}
                <p className="text-xs font-semibold tracking-wide text-[#292B2D]">
                  Entregas incluídas
                </p>
                <ul className="mt-3 space-y-2">
                  {plan.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[#292B2D]"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#3978B9]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {/* Benefícios práticos */}
                <div className="mt-5 border-t border-[#D9DDE0] pt-4">
                  <p className="text-xs font-semibold tracking-wide text-[#3978B9]">
                    Benefícios práticos
                  </p>
                  <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-[#4B5259]">
                    {plan.practicalBenefits.map((benefit) => (
                      <li key={benefit} className="flex items-start gap-2">
                        <span className="text-[#96552F]" aria-hidden="true">
                          ·
                        </span>
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Limites de execução */}
                <div className="mt-4 border-t border-[#D9DDE0] pt-3.5">
                  <p className="text-xs leading-relaxed text-[#4B5259]">
                    <strong className="font-semibold text-[#292B2D]">Limites de execução: </strong>
                    {plan.limitNote}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-2.5">
                <a
                  href={buildServiceWhatsAppUrl(plan.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackCs22Event('plan_click', 'marketing_whatsapp', plan.name)
                  }
                  className={`inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg px-4 py-3 text-center text-sm font-semibold leading-snug focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#292B2D] ${
                    plan.featured ? 'cs22-btn-copper' : 'cs22-btn-primary'
                  }`}
                >
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{plan.ctaLabel}</span>
                </a>

                <button
                  type="button"
                  onClick={() => {
                    trackCs22Event('plan_click', 'marketing_diag', plan.name);
                    onSelectNeed(plan.diagnosticValue, `plano_${plan.id}`);
                  }}
                  className="cs22-btn-secondary inline-flex min-h-[42px] w-full items-center justify-center gap-1.5 rounded-lg px-4 py-2 text-center text-xs font-semibold cursor-pointer"
                >
                  <span>Incluir no diagnóstico</span>
                  <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#3978B9]" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* 5. Quadro Comparativo em Card Fixo (Responsivo e Animado) */}
        <MarketingComparisonCard />

        {/* 6. Serviços Adicionais */}
        <div id="marketing-adicionais" className="mt-16">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <div className="flex items-center gap-2.5">
                <PlusCircle className="h-5 w-5 text-[#96552F]" aria-hidden="true" />
                <h4 className="font-display text-xl font-bold text-[#292B2D] sm:text-2xl">
                  Serviços adicionais
                </h4>
              </div>
              <p className="mt-1.5 text-sm text-[#4B5259]">
                Contratações avulsas ou complementares conforme a demanda da empresa, sem alterar o escopo base dos planos.
              </p>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {MARKETING_ADDONS.map((addon) => (
              <article
                key={addon.id}
                className="cs22-glass-card flex flex-col justify-between rounded-2xl p-5"
              >
                <div>
                  <span className="text-xs font-semibold text-[#3978B9]">
                    {addon.periodicityLabel}
                  </span>
                  <h5 className="font-display mt-1.5 text-lg font-bold text-[#292B2D]">
                    {addon.name}
                  </h5>
                  <p className="font-display mt-2 text-2xl font-bold tabular-nums text-[#96552F]">
                    {addon.priceLabel}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#4B5259]">
                    {addon.description}
                  </p>
                  {addon.limitNote && (
                    <div className="mt-3 flex items-start gap-2 rounded-lg border border-[#D9DDE0] bg-white px-3 py-2 text-xs font-medium text-[#292B2D]">
                      <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#3978B9]" aria-hidden="true" />
                      <span>{addon.limitNote}</span>
                    </div>
                  )}
                </div>

                <a
                  href={buildServiceWhatsAppUrl(addon.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackCs22Event('whatsapp_click', 'marketing_addon', addon.name)
                  }
                  className="cs22-btn-secondary mt-5 inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold whitespace-nowrap"
                >
                  <MessageCircle className="h-3.5 w-3.5 text-[#3978B9]" aria-hidden="true" />
                  <span>Solicitar pelo WhatsApp</span>
                </a>
              </article>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

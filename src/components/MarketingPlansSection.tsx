import { ArrowRight, Check, Info } from 'lucide-react';
import { CS22_IMAGES } from '../config/siteConfig';
import { trackCs22Event } from '../utils/analytics';
import {
  DiagnosticNeedValue,
  MARKETING_NOTES,
  MARKETING_PLANS,
} from '../utils/cs22Logic';
import { ResilientImage } from './ResilientImage';

interface MarketingPlansSectionProps {
  onSelectNeed: (need: DiagnosticNeedValue, origin: string) => void;
}

export function MarketingPlansSection({ onSelectNeed }: MarketingPlansSectionProps) {
  return (
    <section
      id="planos"
      aria-labelledby="marketing-title"
      className="border-y border-[#D9DDE1] bg-[#F5F6F7] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Cabeçalho + Imagem 04 */}
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-wide text-[#8E5532]">
              01 · Marketing Digital
            </p>
            <h2
              id="marketing-title"
              className="font-display mt-3 text-2xl font-bold leading-tight tracking-tight text-[#25282B] sm:text-4xl"
            >
              Uma presença digital que representa o valor do seu negócio.
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#4B5259]">
              Planejamento, criação e comunicação digital para empresas que desejam apresentar melhor seus produtos e serviços.
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-[#D9DDE1] bg-white">
              <div className="aspect-[16/10] w-full">
                <ResilientImage
                  src={CS22_IMAGES.marketingShowcase}
                  alt="Smartphone exibindo identidade visual e peças digitais estruturadas pela CS22 em superfície clara com detalhes em cobre"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Grade dos 3 Planos */}
        <div className="mt-12 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-3">
          {MARKETING_PLANS.map((plan) => (
            <article
              key={plan.id}
              className={`flex flex-col justify-between rounded-2xl p-6 sm:p-7 ${
                plan.featured ? 'cs22-featured-card' : 'cs22-surface-card'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold tracking-wide text-[#8E5532]">
                    Plano Mensal
                  </span>
                  {plan.highlightNote && (
                    <span className="text-xs font-semibold text-[#8E5532]">
                      {plan.highlightNote}
                    </span>
                  )}
                </div>

                <h3 className="font-display mt-2 text-2xl font-bold tracking-tight text-[#25282B]">
                  {plan.name}
                </h3>

                <div className="mt-4">
                  <p className="font-display text-3xl font-bold tracking-tight tabular-nums text-[#25282B]">
                    {plan.monthlyPrice}
                  </p>
                  <p className="mt-1 text-sm font-medium tabular-nums text-[#4B5259]">
                    {plan.setupFee}
                  </p>
                </div>

                <div className="cs22-hairline my-5" aria-hidden="true" />

                <ul className="space-y-3">
                  {plan.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[#25282B]"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#8E5532]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => {
                  trackCs22Event('plan_click', 'marketing_plans', plan.name);
                  onSelectNeed(plan.diagnosticValue, `plano_${plan.id}`);
                }}
                className={`mt-8 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25282B] ${
                  plan.featured ? 'cs22-btn-copper' : 'cs22-btn-primary'
                }`}
              >
                <span>Selecionar {plan.name}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </article>
          ))}
        </div>

        {/* Informações contratuais transparentes */}
        <div
          aria-label="Condições comerciais dos planos de marketing"
          className="mt-8 rounded-xl border border-[#D9DDE1] bg-white px-5 py-4"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2 text-xs font-semibold tracking-wide text-[#25282B]">
              <Info className="h-4 w-4 text-[#8E5532]" aria-hidden="true" />
              <span>Condições de operação</span>
            </div>
            <ul className="flex flex-col gap-1.5 text-xs font-medium text-[#4B5259] sm:flex-row sm:flex-wrap sm:gap-x-6">
              {MARKETING_NOTES.map((note) => (
                <li key={note}>· {note}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

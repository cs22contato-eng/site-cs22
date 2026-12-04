import { ArrowRight, BarChart3, CheckCircle2, Layers, Users } from 'lucide-react';
import { trackCs22Event } from '../utils/analytics';
import { DiagnosticNeedValue, MANAGEMENT_OFFERS } from '../utils/cs22Logic';

interface SystemsManagementSectionProps {
  onSelectNeed: (need: DiagnosticNeedValue, origin: string) => void;
}

export function SystemsManagementSection({
  onSelectNeed,
}: SystemsManagementSectionProps) {
  const erpOffer = MANAGEMENT_OFFERS.find((o) => o.id === 'erp')!;
  const crmOffer = MANAGEMENT_OFFERS.find((o) => o.id === 'crm')!;
  const comboOffer = MANAGEMENT_OFFERS.find((o) => o.id === 'combo-gestao-crm')!;

  return (
    <section
      id="sistemas"
      aria-labelledby="sistemas-title"
      className="bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold tracking-wide text-[#8E5532]">
            02 &amp; 03 · Gestão e Relacionamento
          </p>
          <h2
            id="sistemas-title"
            className="font-display mt-3 text-2xl font-bold leading-tight tracking-tight text-[#25282B] sm:text-4xl"
          >
            Mais organização para sua empresa. Mais clareza para suas decisões.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#4B5259]">
            Estruturas dedicadas para acompanhar seu funil de negociações comerciais no CRM e organizar vendas, cadastros, estoque e rotinas financeiras no ERP.
          </p>
        </div>

        {/* ERP + CRM: Duas frentes com painéis ilustrativos limpos */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* Bloco ERP + Imagem 06 (Mockup ERP) */}
          <article className="cs22-surface-card flex flex-col justify-between rounded-2xl p-6 sm:p-8">
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs font-semibold tracking-wide text-[#8E5532]">
                  {erpOffer.tag}
                </span>
                <BarChart3 className="h-5 w-5 text-[#8E5532]" aria-hidden="true" />
              </div>

              <h3 className="font-display mt-2 text-2xl font-bold text-[#25282B]">
                {erpOffer.name}
              </h3>

              <div className="mt-3 flex flex-wrap items-baseline gap-x-4 gap-y-1">
                <span className="font-display text-2xl font-bold tabular-nums text-[#25282B] sm:text-[1.75rem]">
                  {erpOffer.monthlyPrice}
                </span>
                <span className="text-sm font-medium tabular-nums text-[#4B5259]">
                  {erpOffer.setupLabel}
                </span>
              </div>
              {erpOffer.pricingCondition && (
                <p className="mt-1 text-xs font-semibold text-[#9F4314]">
                  {erpOffer.pricingCondition}
                </p>
              )}

              <p className="mt-4 text-sm leading-relaxed text-[#4B5259]">
                {erpOffer.description}
              </p>

              {/* Mockup 06 — Painel ERP (Interface ilustrativa de vendas, estoque e financeiro) */}
              <div
                role="img"
                aria-label="Mockup ilustrativo do painel CS22 Gestão ERP com indicadores de vendas, estoque e financeiro"
                className="mt-6 overflow-hidden rounded-xl border border-[#D9DDE1] bg-[#F5F6F7]"
              >
                <div className="flex items-center justify-between border-b border-[#D9DDE1] bg-white px-4 py-2.5">
                  <span className="text-xs font-semibold text-[#25282B]">
                    CS22 Gestão · Visão Operacional
                  </span>
                  <span className="text-[11px] font-medium text-[#4B5259]">
                    Painel ilustrativo
                  </span>
                </div>

                <div className="p-4">
                  <div className="grid grid-cols-3 gap-3 border-b border-[#D9DDE1] pb-4 text-left">
                    <div>
                      <p className="text-[11px] font-medium text-[#4B5259]">Vendas no mês</p>
                      <p className="font-display mt-0.5 text-sm font-bold tabular-nums text-[#25282B]">
                        R$ 48.920,00
                      </p>
                    </div>
                    <div>
                      <p className="text-[11px] font-medium text-[#4B5259]">Itens em estoque</p>
                      <p className="font-display mt-0.5 text-sm font-bold tabular-nums text-[#25282B]">
                        314 ativos
                      </p>
                    </div>
                    <div>
                      <p className="text-[11px] font-medium text-[#4B5259]">Saldo previsto</p>
                      <p className="font-display mt-0.5 text-sm font-bold tabular-nums text-[#8E5532]">
                        R$ 16.450,00
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 space-y-2.5 text-xs">
                    <div className="flex items-center justify-between text-[#25282B]">
                      <span className="font-medium">Contas a receber · Semana atual</span>
                      <span className="font-semibold tabular-nums">R$ 19.200,00</span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#D9DDE1]">
                      <div className="h-full w-3/4 bg-[#B87950]" />
                    </div>
                    <div className="flex items-center justify-between pt-1 text-[#4B5259]">
                      <span>Contas a pagar · Compromissos</span>
                      <span className="font-semibold tabular-nums text-[#25282B]">R$ 7.840,00</span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#D9DDE1]">
                      <div className="h-full w-2/5 bg-[#25282B]" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                trackCs22Event('system_click', 'systems_erp_card', erpOffer.name);
                onSelectNeed(erpOffer.diagnosticValue, 'sistema_erp');
              }}
              className="cs22-btn-primary mt-6 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8E5532]"
            >
              <span>Solicitar CS22 Gestão</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </article>

          {/* Bloco CRM + Imagem 05 (Mockup CRM) */}
          <article className="cs22-surface-card flex flex-col justify-between rounded-2xl p-6 sm:p-8">
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs font-semibold tracking-wide text-[#8E5532]">
                  {crmOffer.tag}
                </span>
                <Users className="h-5 w-5 text-[#8E5532]" aria-hidden="true" />
              </div>

              <h3 className="font-display mt-2 text-2xl font-bold text-[#25282B]">
                {crmOffer.name}
              </h3>

              <div className="mt-3 flex flex-wrap items-baseline gap-x-4 gap-y-1">
                <span className="font-display text-3xl font-bold tabular-nums text-[#25282B]">
                  {crmOffer.monthlyPrice}
                </span>
                <span className="text-sm font-medium tabular-nums text-[#4B5259]">
                  {crmOffer.setupLabel}
                </span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#4B5259]">
                {crmOffer.description}
              </p>

              {/* Mockup 05 — Interface CRM (Pipeline comercial, contatos e oportunidades) */}
              <div
                role="img"
                aria-label="Mockup ilustrativo da interface CS22 Relacionamento CRM com pipeline comercial, contatos e etapas de negociação"
                className="mt-6 overflow-hidden rounded-xl border border-[#D9DDE1] bg-[#F5F6F7]"
              >
                <div className="flex items-center justify-between border-b border-[#D9DDE1] bg-white px-4 py-2.5">
                  <span className="text-xs font-semibold text-[#25282B]">
                    CS22 Relacionamento · Pipeline Comercial
                  </span>
                  <span className="text-[11px] font-medium text-[#4B5259]">
                    3 etapas ativas
                  </span>
                </div>

                <div className="grid grid-cols-3 divide-x divide-[#D9DDE1] p-3 text-left">
                  <div className="pr-2.5">
                    <p className="text-[11px] font-bold text-[#4B5259] uppercase">
                      Contato
                    </p>
                    <p className="mt-0.5 text-[11px] tabular-nums text-[#8E5532]">
                      8 oportunidades
                    </p>
                    <div className="mt-2.5 space-y-2 border-t border-[#D9DDE1] pt-2">
                      <div>
                        <p className="truncate text-xs font-semibold text-[#25282B]">
                          Comercial Alpha
                        </p>
                        <p className="text-[11px] text-[#4B5259]">Retorno hoje</p>
                      </div>
                      <div>
                        <p className="truncate text-xs font-semibold text-[#25282B]">
                          Clínica Integrar
                        </p>
                        <p className="text-[11px] text-[#4B5259]">Diagnóstico</p>
                      </div>
                    </div>
                  </div>

                  <div className="px-2.5">
                    <p className="text-[11px] font-bold text-[#4B5259] uppercase">
                      Proposta
                    </p>
                    <p className="mt-0.5 text-[11px] tabular-nums text-[#8E5532]">
                      5 oportunidades
                    </p>
                    <div className="mt-2.5 space-y-2 border-t border-[#D9DDE1] pt-2">
                      <div>
                        <p className="truncate text-xs font-semibold text-[#25282B]">
                          Auto Prime Sul
                        </p>
                        <p className="text-[11px] tabular-nums text-[#4B5259]">R$ 1.290,00</p>
                      </div>
                      <div>
                        <p className="truncate text-xs font-semibold text-[#25282B]">
                          Distribuidora Sul
                        </p>
                        <p className="text-[11px] tabular-nums text-[#4B5259]">R$ 897,00</p>
                      </div>
                    </div>
                  </div>

                  <div className="pl-2.5">
                    <p className="text-[11px] font-bold text-[#4B5259] uppercase">
                      Negociação
                    </p>
                    <p className="mt-0.5 text-[11px] tabular-nums text-[#8E5532]">
                      3 oportunidades
                    </p>
                    <div className="mt-2.5 space-y-2 border-t border-[#D9DDE1] pt-2">
                      <div>
                        <p className="truncate text-xs font-semibold text-[#25282B]">
                          Grupo Nogueira
                        </p>
                        <p className="text-[11px] font-semibold text-[#8E5532]">Aprovação</p>
                      </div>
                      <div>
                        <p className="truncate text-xs font-semibold text-[#25282B]">
                          Rede Central
                        </p>
                        <p className="text-[11px] text-[#4B5259]">Contrato</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                trackCs22Event('system_click', 'systems_crm_card', crmOffer.name);
                onSelectNeed(crmOffer.diagnosticValue, 'sistema_crm');
              }}
              className="cs22-btn-primary mt-6 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8E5532]"
            >
              <span>Solicitar CS22 Relacionamento</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </article>
        </div>

        {/* Combo Gestão + Relacionamento */}
        <article className="cs22-featured-card mt-8 rounded-2xl p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2 text-xs font-semibold tracking-wide text-[#9F4314]">
                <Layers className="h-4 w-4" aria-hidden="true" />
                <span>{comboOffer.tag} · ERP + CRM</span>
              </div>

              <h3 className="font-display mt-2 text-2xl font-bold text-[#25282B]">
                {comboOffer.name}
              </h3>

              <p className="mt-2.5 text-sm leading-relaxed text-[#4B5259] sm:text-base">
                {comboOffer.description}
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-[#25282B]">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#9F4314]" aria-hidden="true" />
                  CS22 Gestão (ERP)
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#9F4314]" aria-hidden="true" />
                  CS22 Relacionamento (CRM)
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#9F4314]" aria-hidden="true" />
                  Economia frente à contratação separada
                </span>
              </div>
            </div>

            <div className="flex shrink-0 flex-col items-start gap-4 border-t border-[#D9DDE1] pt-5 lg:items-end lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
              <div className="lg:text-right">
                <p className="font-display text-2xl font-bold tabular-nums text-[#25282B] sm:text-[1.75rem]">
                  {comboOffer.monthlyPrice}
                </p>
                {comboOffer.pricingCondition && (
                  <p className="mt-1 text-xs font-semibold text-[#9F4314]">
                    {comboOffer.pricingCondition}
                  </p>
                )}
                <p className="mt-1 text-sm font-medium tabular-nums text-[#4B5259]">
                  {comboOffer.setupLabel}
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  trackCs22Event('system_click', 'systems_combo_card', comboOffer.name);
                  onSelectNeed(comboOffer.diagnosticValue, 'sistema_combo');
                }}
                className="cs22-btn-copper inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25282B]"
              >
                <span>Solicitar Combo Gestão + CRM</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}

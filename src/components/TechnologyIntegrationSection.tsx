import { ArrowRight, Code2, Info } from 'lucide-react';
import { CS22_IMAGES } from '../config/siteConfig';
import { trackCs22Event } from '../utils/analytics';
import { DiagnosticNeedValue, TECH_SERVICES } from '../utils/cs22Logic';
import { ResilientImage } from './ResilientImage';

interface TechnologyIntegrationSectionProps {
  onSelectNeed: (need: DiagnosticNeedValue, origin: string) => void;
}

export function TechnologyIntegrationSection({
  onSelectNeed,
}: TechnologyIntegrationSectionProps) {
  return (
    <>
      {/* DOBRA 06 — SITES E TECNOLOGIA */}
      <section
        id="tecnologia"
        aria-labelledby="tecnologia-title"
        className="border-y border-[#D9DDE1] bg-[#F5F6F7] py-16 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Coluna esquerda: Título + Imagem 07 */}
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-wide text-[#8E5532]">
                04 · Sites e Tecnologia
              </p>
              <h2
                id="tecnologia-title"
                className="font-display mt-3 text-2xl font-bold leading-tight tracking-tight text-[#25282B] sm:text-4xl"
              >
                Tecnologia desenvolvida para resolver necessidades reais.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#4B5259]">
                Desenvolvimento de páginas, lojas virtuais, automações comerciais e aplicações digitais estruturadas para operação profissional.
              </p>

              <div className="mt-8 overflow-hidden rounded-2xl border border-[#D9DDE1] bg-white">
                <div className="aspect-[4/3] w-full">
                  <ResilientImage
                    src={CS22_IMAGES.technologyDev}
                    alt="Notebook exibindo estrutura de site empresarial responsivo ao lado de smartphone sobre superfície clara"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Coluna direita: Lista dos 5 serviços com preços transparentes */}
            <div className="lg:col-span-7">
              <div className="divide-y divide-[#D9DDE1] rounded-2xl border border-[#D9DDE1] bg-white">
                {TECH_SERVICES.map((service) => (
                  <article
                    key={service.id}
                    className="flex flex-col justify-between gap-4 p-5 transition-colors duration-150 hover:bg-[#F5F6F7]/50 sm:flex-row sm:items-center sm:p-6"
                  >
                    <div className="max-w-md">
                      <div className="flex items-center gap-2">
                        <Code2 className="h-4 w-4 text-[#8E5532]" aria-hidden="true" />
                        <h3 className="font-display text-lg font-bold text-[#25282B]">
                          {service.name}
                        </h3>
                      </div>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#4B5259]">
                        {service.description}
                      </p>
                    </div>

                    <div className="flex shrink-0 flex-row items-center justify-between gap-4 sm:flex-col sm:items-end">
                      <span className="font-display text-lg font-bold tabular-nums text-[#25282B]">
                        {service.priceLabel}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          trackCs22Event('tech_service_click', 'tech_services_list', service.name);
                          onSelectNeed(service.diagnosticValue, `tech_${service.id}`);
                        }}
                        className="cs22-btn-secondary inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8E5532]"
                      >
                        <span>Solicitar</span>
                        <ArrowRight className="h-3.5 w-3.5 text-[#8E5532]" aria-hidden="true" />
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DOBRA 07 — SOLUÇÕES INTEGRADAS */}
      <section
        id="integracao"
        aria-labelledby="integracao-title"
        className="bg-white py-16 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-wide text-[#8E5532]">
                Evolução Modular
              </p>
              <h2
                id="integracao-title"
                className="font-display mt-3 text-2xl font-bold leading-tight tracking-tight text-[#25282B] sm:text-4xl"
              >
                Sua empresa não precisa contratar tudo de uma vez.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#4B5259]">
                Comece pelo que sua empresa precisa hoje. Integre novas soluções conforme sua operação evolui.
              </p>

              <div className="mt-6 flex items-start gap-2.5 border-t border-[#D9DDE1] pt-5 text-xs leading-relaxed text-[#4B5259]">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#8E5532]" aria-hidden="true" />
                <p>
                  Quando houver necessidade de integração técnica entre sistemas distintos, ela é tratada como projeto específico, sujeito à análise prévia de compatibilidade.
                </p>
              </div>
            </div>

            {/* Imagem 08 — Arquitetura Visual Modular conectando Marketing, CRM, ERP e Tecnologia */}
            <div className="lg:col-span-7">
              <div
                role="img"
                aria-label="Diagrama visual conectando Marketing Digital, CRM, ERP e Tecnologia conforme a evolução da empresa"
                className="rounded-2xl border border-[#D9DDE1] bg-[#F5F6F7] p-6 sm:p-8"
              >
                <div className="flex items-center justify-between border-b border-[#D9DDE1] pb-4">
                  <span className="font-display text-sm font-bold text-[#25282B]">
                    Arquitetura de Crescimento CS22
                  </span>
                  <span className="text-xs font-medium text-[#8E5532]">
                    Contratação por etapas
                  </span>
                </div>

                <div className="relative mt-8">
                  {/* Linha conectora em cobre (desktop) */}
                  <div
                    aria-hidden="true"
                    className="hidden sm:block absolute top-6 left-[12%] right-[12%] h-[1.5px] bg-gradient-to-r from-[#D9DDE1] via-[#B87950] to-[#D9DDE1]"
                  />

                  <div className="relative grid grid-cols-1 gap-4 sm:grid-cols-4">
                    {[
                      {
                        step: 'Etapa A',
                        name: 'Marketing',
                        role: 'Atração e apresentação comercial',
                      },
                      {
                        step: 'Etapa B',
                        name: 'CRM',
                        role: 'Organização de contatos e negociações',
                      },
                      {
                        step: 'Etapa C',
                        name: 'ERP',
                        role: 'Controle de vendas, estoque e financeiro',
                      },
                      {
                        step: 'Etapa D',
                        name: 'Tecnologia',
                        role: 'Sites, automações e soluções sob medida',
                      },
                    ].map((node) => (
                      <div key={node.name} className="flex flex-col items-start sm:items-center sm:text-center">
                        <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-xl border border-[#B87950]/55 bg-white font-display text-xs font-bold text-[#8E5532] shadow-sm">
                          {node.name.slice(0, 3).toUpperCase()}
                        </div>
                        <p className="mt-3 text-[11px] font-semibold text-[#4B5259] uppercase">
                          {node.step}
                        </p>
                        <h3 className="font-display mt-0.5 text-base font-bold text-[#25282B]">
                          {node.name}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-[#4B5259]">
                          {node.role}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

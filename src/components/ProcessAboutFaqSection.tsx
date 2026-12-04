import { useState } from 'react';
import {
  ChevronDown,
  Compass,
  Search,
  Settings2,
  TrendingUp,
} from 'lucide-react';
import { CS22_IMAGES } from '../config/siteConfig';
import { FAQ_ITEMS, PROCESS_STEPS } from '../utils/cs22Logic';
import { ResilientImage } from './ResilientImage';

const STEP_ICONS = [Search, Compass, Settings2, TrendingUp] as const;

export function ProcessAboutFaqSection() {
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  return (
    <>
      {/* DOBRA 08 — COMO FUNCIONA */}
      <section
        id="como-funciona"
        aria-labelledby="como-funciona-title"
        className="border-y border-[#D9DDE1] bg-[#F5F6F7] py-16 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#8E5532]">
              Método de Trabalho
            </p>
            <h2
              id="como-funciona-title"
              className="font-display mt-3 text-2xl font-bold leading-tight tracking-tight text-[#25282B] sm:text-4xl"
            >
              Da necessidade à solução.
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((item, idx) => {
              const Icon = STEP_ICONS[idx] ?? Search;
              return (
                <article
                  key={item.step}
                  className="cs22-surface-card group rounded-2xl p-6"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-display text-sm font-bold tabular-nums text-[#8E5532]">
                      {item.step}.
                    </span>
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#D9DDE1] bg-[#F5F6F7] text-[#25282B] transition-colors duration-150 group-hover:border-[#B87950] group-hover:text-[#8E5532]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                  </div>
                  <h3 className="font-display mt-5 text-lg font-bold text-[#25282B]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4B5259]">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* DOBRA 09 — SOBRE A CS22 */}
      <section
        id="sobre"
        aria-labelledby="sobre-title"
        className="bg-white py-16 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-wide text-[#8E5532]">
                Sobre a CS22
              </p>
              <h2
                id="sobre-title"
                className="font-display mt-3 text-2xl font-bold leading-tight tracking-tight text-[#25282B] sm:text-4xl"
              >
                Tecnologia que impulsiona negócios.
              </h2>

              <div className="mt-6 space-y-4 text-base leading-relaxed text-[#4B5259]">
                <p>
                  A CS22 nasceu com o propósito de aproximar empresas da tecnologia.
                </p>
                <p>
                  Acreditamos que soluções digitais devem simplificar processos, melhorar a comunicação e ajudar negócios a trabalhar de maneira mais inteligente.
                </p>
                <p>
                  Por isso, reunimos marketing, gestão, relacionamento e desenvolvimento em uma estrutura flexível, pensada para as necessidades reais de cada empresa.
                </p>
              </div>

              <div className="mt-6 border-t border-[#D9DDE1] pt-5">
                <p className="text-sm font-medium text-[#25282B]">
                  Atendemos pequenas e médias empresas de diferentes segmentos, com atuação especializada também no mercado automotivo.
                </p>
              </div>
            </div>

            {/* Imagem 09 — Fotografia conceitual estúdio/escritório CS22 */}
            <div className="lg:col-span-7">
              <div className="overflow-hidden rounded-2xl border border-[#D9DDE1] bg-[#F5F6F7]">
                <div className="aspect-[16/9] w-full">
                  <ResilientImage
                    src={CS22_IMAGES.aboutStudio}
                    alt="Ambiente arquitetônico moderno em tons claros com vidro fosco, prata e detalhes em cobre"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DOBRA 10 — PERGUNTAS FREQUENTES */}
      <section
        id="faq"
        aria-labelledby="faq-title"
        className="border-t border-[#D9DDE1] bg-[#F5F6F7] py-16 sm:py-24"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-xs font-semibold tracking-wide text-[#8E5532]">
              Dúvidas Comuns
            </p>
            <h2
              id="faq-title"
              className="font-display mt-3 text-2xl font-bold leading-tight tracking-tight text-[#25282B] sm:text-4xl"
            >
              Perguntas frequentes
            </h2>
            <p className="mt-3 text-base text-[#4B5259]">
              Respostas diretas sobre escopo, implantação, sistemas e atendimento da CS22.
            </p>
          </div>

          <div className="mt-10 divide-y divide-[#D9DDE1] rounded-2xl border border-[#D9DDE1] bg-white">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openFaqId === item.id;
              const panelId = `faq-panel-${item.id}`;
              const buttonId = `faq-button-${item.id}`;

              return (
                <div key={item.id}>
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleFaq(item.id)}
                      className="flex min-h-[56px] w-full items-center justify-between gap-4 px-5 py-4 text-left text-base font-semibold text-[#25282B] transition-colors duration-150 hover:text-[#8E5532] sm:px-6 cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#8E5532]"
                    >
                      <span>{item.question}</span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[#8E5532] transition-transform duration-150 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>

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
      </section>
    </>
  );
}

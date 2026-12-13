import { useState } from 'react';
import { Check, Compass, FileText, Info, Layers, Megaphone, Target } from 'lucide-react';
import {
  MARKETING_CAPABILITIES,
  MARKETING_METHODOLOGY,
  MARKETING_PROBLEMS,
  MARKETING_SERVICE_CATEGORIES,
  MarketingServiceCategory,
} from '../../utils/cs22Logic';

type CategoryFilter = 'all' | MarketingServiceCategory['id'];

const CATEGORY_ICONS: Record<MarketingServiceCategory['id'], typeof Layers> = {
  'gestao-presenca': Layers,
  'producao-conteudo': FileText,
  'estrategia-campanhas': Target,
  'trafego-pago': Megaphone,
};

export function MarketingPortfolioAndMethod() {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('all');

  const visibleCategories =
    activeCategory === 'all'
      ? MARKETING_SERVICE_CATEGORIES
      : MARKETING_SERVICE_CATEGORIES.filter((cat) => cat.id === activeCategory);

  return (
    <>
      {/* 2. Problemas de comunicação digital que a CS22 ajuda a resolver */}
      <div className="border-y border-[#D9DDE0] bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-wide text-[#96552F]">
              Comunicação Digital Empresarial
            </p>
            <h3 className="font-display mt-2.5 text-2xl font-bold leading-tight tracking-tight text-[#292B2D] sm:text-3xl">
              Não se trata apenas de publicar posts. Trata-se de estruturar presença, clareza e confiança.
            </h3>
            <p className="mt-3 text-base leading-relaxed text-[#4B5259]">
              Muitas empresas investem tempo em redes sociais sem método, sem unidade visual e sem direcionamento comercial. A CS22 organiza essa operação com planejamento e execução consistente.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {MARKETING_PROBLEMS.map((item) => (
              <article
                key={item.number}
                className="cs22-surface-card flex flex-col justify-between rounded-2xl p-6"
              >
                <div>
                  <span className="font-display text-xs font-bold tabular-nums text-[#96552F]">
                    {item.number}.
                  </span>
                  <h4 className="font-display mt-2 text-lg font-bold text-[#292B2D]">
                    {item.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[#4B5259]">
                    {item.problem}
                  </p>
                </div>

                <div className="mt-5 border-t border-[#D9DDE0] pt-4">
                  <p className="text-xs font-semibold tracking-wide text-[#3978B9]">
                    Como a CS22 atua
                  </p>
                  <p className="mt-1 text-sm font-medium leading-relaxed text-[#292B2D]">
                    {item.cs22Approach}
                  </p>
                </div>
              </article>
            ))}
          </div>

          {/* 7 Objetivos de Posicionamento da Unidade */}
          <div className="mt-10 rounded-2xl border border-[#D9DDE0] bg-[#F5F6F7] p-6 sm:p-7">
            <p className="text-xs font-semibold tracking-wide text-[#292B2D]">
              O que a unidade Marketing e Presença Digital estrutura para a sua empresa
            </p>
            <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {MARKETING_CAPABILITIES.map((capability) => (
                <li
                  key={capability}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-[#292B2D]"
                >
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#3978B9]"
                    aria-hidden="true"
                  />
                  <span>{capability}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* 3. Metodologia + 4. Portfólio de Serviços (A, B, C, D) */}
      <div className="cs22-tech-grid relative overflow-hidden bg-[#292B2D] py-16 text-[#F5F6F7] sm:py-22">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/3 h-[340px] w-[340px] rounded-full bg-[#3978B9]/16 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 bottom-0 h-[300px] w-[300px] rounded-full bg-[#B87348]/14 blur-3xl"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* 3. Apresentação da Metodologia */}
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wide text-[#6BA2DB]">
                Metodologia de Comunicação
              </p>
              <h3 className="font-display mt-2.5 text-2xl font-bold leading-tight text-white sm:text-3xl">
                Planejamento, consistência visual e comunicação comercial organizada.
              </h3>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#D9DDE0]">
              Operação pensada para sustentar a presença da marca ao longo do tempo, sem promessas irreais ou improvisos.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {MARKETING_METHODOLOGY.map((pillar) => (
              <article
                key={pillar.number}
                className="cs22-glass-dark rounded-2xl p-5 sm:p-6"
              >
                <div className="flex items-center justify-between">
                  <span className="font-display text-sm font-bold tabular-nums text-[#E0A27A]">
                    {pillar.number}.
                  </span>
                  <Compass className="h-4 w-4 text-[#6BA2DB]" aria-hidden="true" />
                </div>
                <h4 className="font-display mt-4 text-base font-bold text-white">
                  {pillar.title}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[#D9DDE0]">
                  {pillar.description}
                </p>
              </article>
            ))}
          </div>

          {/* 4. Categorias de Serviços (A, B, C, D) */}
          <div id="marketing-servicos" className="mt-16 border-t border-white/12 pt-14">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold tracking-wide text-[#E0A27A]">
                Portfólio de Serviços · Frentes A, B, C e D
              </p>
              <h3 className="font-display mt-2.5 text-2xl font-bold text-white sm:text-3xl">
                Categorias de serviços em Marketing e Presença Digital
              </h3>
            </div>

            {/* Filtro interativo em linha única no desktop e adaptável no mobile */}
            <div
              role="tablist"
              aria-label="Filtrar categorias de serviços de marketing"
              className="mt-6 inline-flex w-full max-w-full flex-wrap items-center gap-1.5 rounded-xl border border-white/14 bg-white/6 p-1.5 sm:w-auto"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeCategory === 'all'}
                onClick={() => setActiveCategory('all')}
                className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-left text-xs font-semibold transition-colors cursor-pointer sm:whitespace-nowrap ${
                  activeCategory === 'all'
                    ? 'bg-[#3978B9] text-white'
                    : 'text-[#D9DDE0] hover:bg-white/10 hover:text-white'
                }`}
              >
                Todas as frentes
              </button>
              {MARKETING_SERVICE_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-left text-xs font-semibold transition-colors cursor-pointer sm:whitespace-nowrap ${
                    activeCategory === cat.id
                      ? 'bg-[#3978B9] text-white'
                      : 'text-[#D9DDE0] hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {cat.code}. {cat.name}
                </button>
              ))}
            </div>

            <div
              className={`mt-8 grid grid-cols-1 gap-6 ${
                visibleCategories.length === 1 ? 'md:grid-cols-1 max-w-3xl' : 'md:grid-cols-2'
              }`}
            >
              {visibleCategories.map((category) => {
                const Icon = CATEGORY_ICONS[category.id];
                const isPaidMedia = category.id === 'trafego-pago';

                return (
                  <article
                    key={category.id}
                    className={`flex flex-col justify-between rounded-2xl p-6 sm:p-7 ${
                      isPaidMedia ? 'cs22-featured-glass-dark' : 'cs22-glass-dark'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-xs font-semibold tracking-wide text-[#E0A27A]">
                          Categoria {category.code}
                        </span>
                        <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/8 text-[#6BA2DB]">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </div>
                      </div>

                      <h4 className="font-display mt-3 text-xl font-bold text-white">
                        {category.name}
                      </h4>

                      <p className="mt-2 text-sm leading-relaxed text-[#D9DDE0]">
                        {category.summary}
                      </p>

                      <div className="my-5 h-px w-full bg-white/12" aria-hidden="true" />

                      <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                        {category.items.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-sm text-[#F5F6F7]"
                          >
                            <Check
                              className="mt-0.5 h-4 w-4 shrink-0 text-[#6BA2DB]"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {category.explicitNote && (
                      <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-[#E0A27A]/40 bg-[#B87348]/14 px-4 py-3 text-xs leading-relaxed text-[#F5F6F7]">
                        <Info
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#E0A27A]"
                          aria-hidden="true"
                        />
                        <span>{category.explicitNote}</span>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

import { useEffect, useRef, useState } from 'react';
import { Sparkles } from 'lucide-react';
import { MARKETING_COMPARISON_ROWS } from '../../utils/cs22Logic';

type SpotlightPlan = 'all' | 'digital' | 'conteudo' | 'comercial';

const PLAN_SPOTLIGHT_OPTIONS: { id: SpotlightPlan; label: string; price: string }[] = [
  { id: 'all', label: 'Todos os planos', price: '' },
  { id: 'digital', label: 'Presença Digital', price: 'R$ 397/mês' },
  { id: 'conteudo', label: 'Presença + Conteúdo', price: 'R$ 597/mês' },
  { id: 'comercial', label: 'Presença + Conteúdo + Comercial', price: 'R$ 897/mês' },
];

export function MarketingComparisonCard() {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [spotlight, setSpotlight] = useState<SpotlightPlan>('conteudo');
  const [activeCriterion, setActiveCriterion] = useState<string | null>(null);

  useEffect(() => {
    const node = cardRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const isHighlighted = (plan: Exclude<SpotlightPlan, 'all'>) => spotlight === plan;

  return (
    <div className="mt-14">
      <div className="max-w-2xl">
        <p className="text-xs font-semibold tracking-wide text-[#96552F]">
          Quadro Comparativo
        </p>
        <h4 className="font-display mt-2 text-xl font-bold text-[#292B2D] sm:text-2xl">
          Comparação dos três planos
        </h4>
      </div>

      {/* Card fixo sem scroll horizontal em nenhuma largura de tela */}
      <div
        ref={cardRef}
        className={`cs22-comparison-card cs22-glass-card mt-5 overflow-hidden rounded-2xl transition-all duration-500 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
        }`}
      >
        {/* Cabeçalho interativo do card fixo */}
        <div className="border-b border-[#D9DDE0] bg-white/90 px-4 py-4 sm:px-6">
          <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#4B5259]">
              <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#B87348]" aria-hidden="true" />
              <span>Destacar plano no quadro:</span>
            </div>

            <div
              role="group"
              aria-label="Destacar plano no quadro comparativo"
              className="flex flex-wrap items-center gap-1.5"
            >
              {PLAN_SPOTLIGHT_OPTIONS.map((option) => {
                const active = spotlight === option.id;
                const isCopper = option.id === 'conteudo';

                return (
                  <button
                    key={option.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSpotlight(option.id)}
                    className={`min-h-[34px] rounded-lg border px-2.5 py-1 text-left text-xs font-semibold transition-all duration-200 cursor-pointer ${
                      active
                        ? isCopper
                          ? 'border-[#B87348] bg-[#FBF7F4] text-[#96552F] shadow-xs'
                          : 'border-[#3978B9] bg-[#F0F6FC] text-[#2B5F96] shadow-xs'
                        : 'border-[#D9DDE0] bg-white text-[#4B5259] hover:border-[#3978B9]/50 hover:text-[#292B2D]'
                    }`}
                  >
                    <span>{option.label}</span>
                    {option.price && (
                      <span className="ml-1.5 hidden text-[11px] opacity-80 sm:inline">
                        · {option.price}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Visualização Desktop / Tablet (>= 768px): Tabela fixa responsiva sem overflow horizontal */}
        <div className="hidden md:block">
          <table className="w-full table-fixed border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#D9DDE0] bg-[#F5F6F7]">
                <th
                  scope="col"
                  className="w-[22%] px-4 py-4 text-xs font-semibold tracking-wide text-[#4B5259] lg:px-5"
                >
                  Critério
                </th>
                <th
                  scope="col"
                  onClick={() => setSpotlight('digital')}
                  className={`w-[26%] cursor-pointer px-4 py-4 text-sm font-bold transition-colors duration-200 lg:px-5 ${
                    isHighlighted('digital')
                      ? 'bg-[#F0F6FC] text-[#2B5F96]'
                      : 'text-[#292B2D] hover:bg-white/60'
                  }`}
                >
                  Presença Digital
                </th>
                <th
                  scope="col"
                  onClick={() => setSpotlight('conteudo')}
                  className={`w-[26%] cursor-pointer px-4 py-4 text-sm font-bold transition-colors duration-200 lg:px-5 ${
                    isHighlighted('conteudo')
                      ? 'bg-[#FBF7F4] text-[#96552F]'
                      : 'bg-[#FBF7F4]/45 text-[#96552F] hover:bg-[#FBF7F4]/80'
                  }`}
                >
                  <div className="flex items-center gap-1.5">
                    <span>Presença + Conteúdo</span>
                  </div>
                </th>
                <th
                  scope="col"
                  onClick={() => setSpotlight('comercial')}
                  className={`w-[26%] cursor-pointer px-4 py-4 text-sm font-bold transition-colors duration-200 lg:px-5 ${
                    isHighlighted('comercial')
                      ? 'bg-[#F0F6FC] text-[#2B5F96]'
                      : 'text-[#292B2D] hover:bg-white/60'
                  }`}
                >
                  Presença + Conteúdo + Comercial
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D9DDE0] bg-white">
              {MARKETING_COMPARISON_ROWS.map((row, index) => {
                const isRowActive = activeCriterion === row.criterion;

                return (
                  <tr
                    key={row.criterion}
                    onMouseEnter={() => setActiveCriterion(row.criterion)}
                    onMouseLeave={() => setActiveCriterion(null)}
                    style={{ transitionDelay: isVisible ? `${index * 45}ms` : '0ms' }}
                    className={`cs22-reveal-row transition-all duration-300 ${
                      isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
                    } ${isRowActive ? 'bg-[#F5F6F7]/90' : 'hover:bg-[#F5F6F7]/60'}`}
                  >
                    <th
                      scope="row"
                      className="px-4 py-3.5 text-xs font-semibold text-[#292B2D] align-top lg:px-5"
                    >
                      <span className="inline-flex items-center gap-2">
                        <span
                          className={`h-1.5 w-1.5 shrink-0 rounded-full transition-transform duration-200 ${
                            isRowActive
                              ? 'scale-125 bg-[#B87348]'
                              : 'bg-[#3978B9]/65'
                          }`}
                          aria-hidden="true"
                        />
                        <span>{row.criterion}</span>
                      </span>
                    </th>
                    <td
                      className={`px-4 py-3.5 text-sm tabular-nums transition-colors duration-200 align-top lg:px-5 ${
                        isHighlighted('digital')
                          ? 'bg-[#F0F6FC]/75 font-semibold text-[#292B2D]'
                          : 'text-[#4B5259]'
                      }`}
                    >
                      {row.presencaDigital}
                    </td>
                    <td
                      className={`px-4 py-3.5 text-sm tabular-nums transition-colors duration-200 align-top lg:px-5 ${
                        isHighlighted('conteudo')
                          ? 'bg-[#FBF7F4] font-semibold text-[#292B2D]'
                          : 'bg-[#FBF7F4]/35 font-medium text-[#292B2D]'
                      }`}
                    >
                      {row.presencaConteudo}
                    </td>
                    <td
                      className={`px-4 py-3.5 text-sm tabular-nums transition-colors duration-200 align-top lg:px-5 ${
                        isHighlighted('comercial')
                          ? 'bg-[#F0F6FC]/75 font-semibold text-[#292B2D]'
                          : 'text-[#4B5259]'
                      }`}
                    >
                      {row.presencaComercial}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Visualização Mobile (< 768px): Card fixo empilhado com todas as informações e zero scroll horizontal */}
        <div className="divide-y divide-[#D9DDE0] bg-white md:hidden">
          {MARKETING_COMPARISON_ROWS.map((row, index) => {
            const isRowActive = activeCriterion === row.criterion;

            const planEntries: {
              id: Exclude<SpotlightPlan, 'all'>;
              planLabel: string;
              value: string;
              accent: 'blue' | 'copper';
            }[] = [
              {
                id: 'digital',
                planLabel: 'Presença Digital',
                value: row.presencaDigital,
                accent: 'blue',
              },
              {
                id: 'conteudo',
                planLabel: 'Presença + Conteúdo',
                value: row.presencaConteudo,
                accent: 'copper',
              },
              {
                id: 'comercial',
                planLabel: 'Presença + Conteúdo + Comercial',
                value: row.presencaComercial,
                accent: 'blue',
              },
            ];

            return (
              <div
                key={row.criterion}
                onClick={() =>
                  setActiveCriterion((prev) =>
                    prev === row.criterion ? null : row.criterion,
                  )
                }
                style={{ transitionDelay: isVisible ? `${index * 45}ms` : '0ms' }}
                className={`cs22-reveal-row p-4 transition-all duration-300 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
                } ${isRowActive ? 'bg-[#F5F6F7]/80' : ''}`}
              >
                <div className="flex items-center gap-2">
                  <span
                    className={`h-2 w-2 shrink-0 rounded-full transition-colors ${
                      isRowActive ? 'bg-[#B87348]' : 'bg-[#3978B9]'
                    }`}
                    aria-hidden="true"
                  />
                  <h5 className="font-display text-sm font-bold text-[#292B2D]">
                    {row.criterion}
                  </h5>
                </div>

                <dl className="mt-3 space-y-2">
                  {planEntries.map((entry) => {
                    const highlighted = isHighlighted(entry.id);

                    return (
                      <div
                        key={entry.id}
                        className={`flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5 rounded-lg border px-3 py-2 text-xs transition-all duration-200 ${
                          highlighted
                            ? entry.accent === 'copper'
                              ? 'border-[#B87348]/45 bg-[#FBF7F4]'
                              : 'border-[#3978B9]/40 bg-[#F0F6FC]'
                            : 'border-transparent bg-[#F5F6F7]/75'
                        }`}
                      >
                        <dt
                          className={`font-semibold ${
                            highlighted && entry.accent === 'copper'
                              ? 'text-[#96552F]'
                              : highlighted
                                ? 'text-[#2B5F96]'
                                : 'text-[#4B5259]'
                          }`}
                        >
                          {entry.planLabel}
                        </dt>
                        <dd
                          className={`tabular-nums ${
                            highlighted
                              ? 'font-bold text-[#292B2D]'
                              : 'font-medium text-[#292B2D]'
                          }`}
                        >
                          {entry.value}
                        </dd>
                      </div>
                    );
                  })}
                </dl>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

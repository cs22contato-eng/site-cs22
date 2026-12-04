import { ArrowRight } from 'lucide-react';
import { CS22_IMAGES } from '../config/siteConfig';
import { ECOSYSTEM_PILLARS, PROBLEM_SITUATIONS } from '../utils/cs22Logic';
import { ResilientImage } from './ResilientImage';

export function ProblemEcosystemSection() {
  return (
    <>
      {/* DOBRA 02 — IDENTIFICAÇÃO DO PROBLEMA */}
      <section
        id="problema"
        aria-labelledby="problema-title"
        className="border-y border-[#D9DDE1] bg-[#F5F6F7] py-16 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Texto e 4 situações */}
            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="text-xs font-semibold tracking-wide text-[#8E5532]">
                Diagnóstico de Mercado
              </p>
              <h2
                id="problema-title"
                className="font-display mt-3 text-2xl font-bold leading-tight tracking-tight text-[#25282B] sm:text-4xl"
              >
                Sua empresa evoluiu. Mas sua estrutura acompanhou?
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#4B5259]">
                Muitas empresas possuem ferramentas, canais digitais e oportunidades, mas ainda enfrentam dificuldades para organizar seus processos e aproveitar todo o potencial dessas ferramentas.
              </p>

              <ul className="mt-8 divide-y divide-[#D9DDE1] border-y border-[#D9DDE1]">
                {PROBLEM_SITUATIONS.map((item) => (
                  <li key={item.number} className="py-4">
                    <div className="flex items-start gap-4">
                      <span className="font-display text-sm font-bold tabular-nums text-[#8E5532]">
                        {item.number}.
                      </span>
                      <div>
                        <h3 className="font-display text-base font-semibold text-[#25282B]">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-sm leading-relaxed text-[#4B5259]">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Imagem 02 — Problemas Empresariais */}
            <div className="lg:col-span-6">
              <div className="h-full overflow-hidden rounded-2xl border border-[#D9DDE1] bg-white shadow-[0_18px_40px_-24px_rgba(37,40,43,0.16)]">
                <div className="aspect-[4/3] w-full lg:h-full lg:aspect-auto">
                  <ResilientImage
                    src={CS22_IMAGES.problemComplexity}
                    alt="Empresária analisando múltiplos canais digitais, planilhas e anotações dispersas em sua mesa de trabalho"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DOBRA 03 — NOSSA PROPOSTA / ECOSSISTEMA CS22 */}
      <section
        id="solucoes"
        aria-labelledby="proposta-title"
        className="bg-white py-16 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-semibold tracking-wide text-[#8E5532]">
              Ecossistema CS22
            </p>
            <h2
              id="proposta-title"
              className="font-display mt-3 text-2xl font-bold leading-tight tracking-tight text-[#25282B] sm:text-4xl"
            >
              Não são ferramentas isoladas. É uma estrutura que trabalha em conjunto.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#4B5259]">
              A CS22 conecta diferentes soluções digitais para que sua empresa possa organizar, comunicar, atender e gerenciar melhor.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Imagem 03 — Ilustração 3D Ecossistema CS22 */}
            <div className="lg:col-span-5">
              <div className="h-full overflow-hidden rounded-2xl border border-[#D9DDE1] bg-[#F5F6F7]">
                <div className="aspect-[4/3] w-full lg:h-full lg:aspect-auto">
                  <ResilientImage
                    src={CS22_IMAGES.ecosystem3d}
                    alt="Representação em 3D de quatro módulos digitais em prata conectados por linhas finas em cobre"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Quatro Pilares */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
              {ECOSYSTEM_PILLARS.map((pillar) => (
                <a
                  key={pillar.id}
                  href={pillar.targetHref}
                  className="cs22-surface-card group flex flex-col justify-between rounded-2xl p-6 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8E5532]"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-display text-sm font-bold tabular-nums text-[#8E5532]">
                        0{pillar.number}.
                      </span>
                      <ArrowRight
                        className="h-4 w-4 text-[#AEB5BC] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-[#8E5532]"
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="font-display mt-4 text-xl font-bold text-[#25282B]">
                      {pillar.number}. {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#4B5259]">
                      {pillar.summary}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-[#F5F6F7] pt-3">
                    <span className="text-xs font-semibold text-[#8E5532]">
                      Ver solução
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

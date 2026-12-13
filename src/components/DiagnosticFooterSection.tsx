import { FormEvent, useEffect, useState } from 'react';
import {
  CheckCircle2,
  Instagram,
  Mail,
  MessageCircle,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';
import {
  CS22_BRAND,
  CS22_CONTACT_CONFIG,
  CS22_IMAGES,
  CS22_TRACKING_CONFIG,
} from '../config/siteConfig';
import {
  getAnalyticsConsent,
  setAnalyticsConsent,
  trackCs22Event,
} from '../utils/analytics';
import {
  buildDirectWhatsAppUrl,
  DIAGNOSTIC_NEED_OPTIONS,
  DiagnosticFormInput,
  DiagnosticNeedValue,
  DiagnosticValidationErrors,
  dispatchDiagnosticToCrm,
  formatBrazilianPhone,
  getNeedLabel,
  LeadSubmissionResult,
  SEGMENT_SUGGESTIONS,
  validateDiagnosticForm,
} from '../utils/cs22Logic';

interface DiagnosticFooterSectionProps {
  selectedNeed: DiagnosticNeedValue;
  selectionTimestamp: number;
}

export function DiagnosticFooterSection({
  selectedNeed,
  selectionTimestamp,
}: DiagnosticFooterSectionProps) {
  const [name, setName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [segment, setSegment] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [need, setNeed] = useState<DiagnosticNeedValue>(selectedNeed);
  const [errors, setErrors] = useState<DiagnosticValidationErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedResult, setSubmittedResult] = useState<LeadSubmissionResult | null>(null);
  const [consent, setConsent] = useState<'granted' | 'denied' | 'unset'>(() =>
    getAnalyticsConsent(),
  );

  useEffect(() => {
    setNeed(selectedNeed);
    setSubmittedResult(null);
  }, [selectedNeed, selectionTimestamp]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const input: DiagnosticFormInput = {
      name,
      companyName,
      segment,
      whatsapp,
      need,
    };

    const validation = validateDiagnosticForm(input);
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);
    trackCs22Event('form_submit', 'diagnostic_form', getNeedLabel(need));
    trackCs22Event('diagnostic_request', 'diagnostic_form', getNeedLabel(need));

    const result = await dispatchDiagnosticToCrm(input);
    setIsSubmitting(false);
    setSubmittedResult(result);
  };

  const handleReset = () => {
    setSubmittedResult(null);
    setErrors({});
  };

  const handleToggleConsent = () => {
    const next = consent === 'granted' ? 'denied' : 'granted';
    setAnalyticsConsent(next);
    setConsent(next);
  };

  const hasTrackersConfigured = Boolean(
    CS22_TRACKING_CONFIG.ga4MeasurementId || CS22_TRACKING_CONFIG.metaPixelId,
  );

  return (
    <>
      {/* SEÇÃO — CTA FINAL & CONTATO */}
      <section
        id="contato"
        aria-labelledby="contato-title"
        className="relative overflow-hidden border-t border-[#D9DDE0] bg-white py-16 sm:py-24"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 600 400"
          className="pointer-events-none absolute top-0 right-0 h-[360px] w-[540px] opacity-65"
        >
          <defs>
            <linearGradient id="cs22ClosingTech" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#3978B9" stopOpacity="0.24" />
              <stop offset="100%" stopColor="#B87348" stopOpacity="0.2" />
            </linearGradient>
          </defs>
          <path
            d="M120 40 L520 40 L560 220 L240 220 Z"
            fill="none"
            stroke="url(#cs22ClosingTech)"
            strokeWidth="1.2"
          />
          <path
            d="M220 90 L570 90 L520 310 L170 310 Z"
            fill="none"
            stroke="#D9DDE0"
            strokeWidth="1"
          />
          <line x1="280" y1="20" x2="540" y2="280" stroke="#3978B9" strokeOpacity="0.22" strokeWidth="1" />
        </svg>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Chamada Final */}
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-wide text-[#3978B9]">
                Atendimento &amp; Contratação
              </p>
              <h2
                id="contato-title"
                className="font-display mt-3 text-2xl font-bold leading-tight tracking-tight text-[#292B2D] sm:text-4xl"
              >
                Vamos estruturar o marketing e a presença digital da sua empresa?
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#4B5259]">
                Envie os dados da sua empresa para alinharmos qual plano — Presença Digital, Presença + Conteúdo, Presença + Conteúdo + Comercial ou serviços adicionais — atende melhor ao seu momento.
              </p>

              <p className="mt-4 text-sm font-semibold text-[#292B2D]">
                Atendimento direto com a equipe CS22.
              </p>

              <div className="mt-8 space-y-3 border-t border-[#D9DDE0] pt-6">
                <p className="text-xs font-semibold tracking-wide text-[#4B5259]">
                  Canais oficiais
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={buildDirectWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Conversar pelo WhatsApp com a CS22"
                    title="WhatsApp"
                    onClick={() => trackCs22Event('whatsapp_click', 'closing_cta', 'atendimento_direto')}
                    className="cs22-btn-secondary inline-flex h-11 w-11 items-center justify-center rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3978B9]"
                  >
                    <WhatsAppIcon className="h-5 w-5 text-[#3978B9]" />
                  </a>

                  <a
                    href={CS22_CONTACT_CONFIG.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram oficial da CS22"
                    title="Instagram"
                    className="cs22-btn-secondary inline-flex h-11 w-11 items-center justify-center rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3978B9]"
                  >
                    <Instagram className="h-5 w-5 text-[#96552F]" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            {/* Formulário de Contato / Diagnóstico Validado */}
            <div className="lg:col-span-7">
              <div className="cs22-glass-card rounded-2xl p-6 sm:p-8">
                {submittedResult ? (
                  <div className="space-y-5 py-2" role="status" aria-live="polite">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#3978B9]" aria-hidden="true" />
                      <div>
                        <h3 className="font-display text-xl font-bold text-[#292B2D]">
                          Solicitação pronta para atendimento
                        </h3>
                        <p className="mt-1 text-sm leading-relaxed text-[#4B5259]">
                          Os dados da empresa <strong>{submittedResult.payload.company.name}</strong> foram estruturados para <strong>{submittedResult.payload.interest.needLabel}</strong>.
                        </p>
                      </div>
                    </div>

                    <div className="border-y border-[#D9DDE0] py-3.5 text-xs text-[#4B5259]">
                      <p className="font-semibold text-[#292B2D]">
                        Resumo da solicitação:
                      </p>
                      <p className="mt-1">
                        Responsável: {submittedResult.payload.contact.name} · Segmento: {submittedResult.payload.company.segment} · WhatsApp: {submittedResult.payload.contact.whatsappFormatted}
                      </p>
                      <p className="mt-1">
                        {submittedResult.crmSynced
                          ? 'Registro encaminhado automaticamente para atendimento.'
                          : 'Clique abaixo para enviar esta mensagem diretamente no WhatsApp da CS22.'}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <a
                        href={submittedResult.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() =>
                          trackCs22Event(
                            'whatsapp_click',
                            'diagnostic_confirmation',
                            submittedResult.payload.interest.needLabel,
                          )
                        }
                        className="cs22-btn-primary inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg px-5 py-3 text-center text-sm font-semibold sm:w-auto sm:whitespace-nowrap"
                      >
                        <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>Enviar solicitação no WhatsApp</span>
                      </a>

                      <button
                        type="button"
                        onClick={handleReset}
                        className="cs22-btn-secondary inline-flex min-h-[46px] w-full items-center justify-center rounded-lg px-4 py-3 text-center text-sm font-semibold sm:w-auto sm:whitespace-nowrap cursor-pointer"
                      >
                        Editar informações
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-4">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="diag-name"
                          className="block text-xs font-semibold text-[#292B2D]"
                        >
                          Nome <span className="text-[#96552F]">*</span>
                        </label>
                        <input
                          id="diag-name"
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Seu nome completo"
                          autoComplete="name"
                          aria-invalid={Boolean(errors.name)}
                          className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#D9DDE0] bg-white px-3.5 py-2 text-sm text-[#292B2D] placeholder:text-[#4B5259]/65 focus:border-[#3978B9] focus:outline-none"
                        />
                        {errors.name && (
                          <p className="mt-1 text-xs font-medium text-[#96552F]">
                            {errors.name}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="diag-company"
                          className="block text-xs font-semibold text-[#292B2D]"
                        >
                          Nome da empresa <span className="text-[#96552F]">*</span>
                        </label>
                        <input
                          id="diag-company"
                          type="text"
                          value={companyName}
                          onChange={(e) => setCompanyName(e.target.value)}
                          placeholder="Nome da sua empresa"
                          autoComplete="organization"
                          aria-invalid={Boolean(errors.companyName)}
                          className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#D9DDE0] bg-white px-3.5 py-2 text-sm text-[#292B2D] placeholder:text-[#4B5259]/65 focus:border-[#3978B9] focus:outline-none"
                        />
                        {errors.companyName && (
                          <p className="mt-1 text-xs font-medium text-[#96552F]">
                            {errors.companyName}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="diag-segment"
                          className="block text-xs font-semibold text-[#292B2D]"
                        >
                          Segmento <span className="text-[#96552F]">*</span>
                        </label>
                        <input
                          id="diag-segment"
                          type="text"
                          list="cs22-segment-list"
                          value={segment}
                          onChange={(e) => setSegment(e.target.value)}
                          placeholder="Ex.: Comércio, Serviços, Indústria"
                          aria-invalid={Boolean(errors.segment)}
                          className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#D9DDE0] bg-white px-3.5 py-2 text-sm text-[#292B2D] placeholder:text-[#4B5259]/65 focus:border-[#3978B9] focus:outline-none"
                        />
                        <datalist id="cs22-segment-list">
                          {SEGMENT_SUGGESTIONS.map((item) => (
                            <option key={item} value={item} />
                          ))}
                        </datalist>
                        {errors.segment && (
                          <p className="mt-1 text-xs font-medium text-[#96552F]">
                            {errors.segment}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="diag-whatsapp"
                          className="block text-xs font-semibold text-[#292B2D]"
                        >
                          WhatsApp <span className="text-[#96552F]">*</span>
                        </label>
                        <input
                          id="diag-whatsapp"
                          type="tel"
                          inputMode="tel"
                          value={whatsapp}
                          onChange={(e) => setWhatsapp(formatBrazilianPhone(e.target.value))}
                          placeholder="(18) 99999-9999"
                          autoComplete="tel"
                          aria-invalid={Boolean(errors.whatsapp)}
                          className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#D9DDE0] bg-white px-3.5 py-2 text-sm tabular-nums text-[#292B2D] placeholder:text-[#4B5259]/65 focus:border-[#3978B9] focus:outline-none"
                        />
                        {errors.whatsapp && (
                          <p className="mt-1 text-xs font-medium text-[#96552F]">
                            {errors.whatsapp}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="diag-need"
                        className="block text-xs font-semibold text-[#292B2D]"
                      >
                        Plano ou serviço de interesse <span className="text-[#96552F]">*</span>
                      </label>
                      <select
                        id="diag-need"
                        value={need}
                        onChange={(e) => setNeed(e.target.value as DiagnosticNeedValue)}
                        className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#D9DDE0] bg-white px-3.5 py-2 text-sm text-[#292B2D] focus:border-[#3978B9] focus:outline-none"
                      >
                        {DIAGNOSTIC_NEED_OPTIONS.map((option) => (
                          <option key={option.value} value={option.value}>
                            {option.label}
                          </option>
                        ))}
                      </select>
                      {errors.need && (
                        <p className="mt-1 text-xs font-medium text-[#96552F]">
                          {errors.need}
                        </p>
                      )}
                    </div>

                    <div className="pt-2">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="cs22-btn-primary inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg px-5 py-3 text-center text-sm font-semibold tracking-wide leading-snug sm:whitespace-nowrap cursor-pointer disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#292B2D]"
                      >
                        <Send className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>
                          {isSubmitting ? 'Preparando atendimento...' : 'Solicitar atendimento com a CS22'}
                        </span>
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* RODAPÉ INSTITUCIONAL */}
      <footer className="border-t border-[#D9DDE0] bg-[#F5F6F7] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
            {/* Marca e posicionamento */}
            <div className="md:col-span-5">
              <a
                href="#inicio"
                aria-label="CS22 — Voltar ao início"
                className="inline-block"
              >
                <img
                  src={CS22_IMAGES.logoTransparent}
                  alt="CS22 — Tecnologia que impulsiona negócios"
                  referrerPolicy="no-referrer"
                  className="h-9 w-auto object-contain"
                />
              </a>
              <p className="font-display mt-3 text-sm font-bold text-[#292B2D]">
                {CS22_BRAND.slogan}
              </p>
              <p className="mt-2 max-w-sm text-xs leading-relaxed text-[#4B5259]">
                Unidade de Marketing e Presença Digital da CS22: planejamento editorial, comunicação visual, produção de conteúdo, campanhas comerciais e gestão de tráfego pago.
              </p>
            </div>

            {/* Navegação */}
            <div className="md:col-span-4">
              <h3 className="text-xs font-semibold tracking-wide text-[#292B2D]">
                Navegação
              </h3>
              <ul className="mt-3 space-y-2 text-xs font-medium text-[#4B5259]">
                <li>
                  <a href="#inicio" className="hover:text-[#3978B9]">
                    Início
                  </a>
                </li>
                <li>
                  <a href="#marketing-servicos" className="hover:text-[#3978B9]">
                    Serviços
                  </a>
                </li>
                <li>
                  <a href="#marketing-planos" className="hover:text-[#3978B9]">
                    Planos e Comparação
                  </a>
                </li>
                <li>
                  <a href="#marketing-adicionais" className="hover:text-[#3978B9]">
                    Serviços Adicionais
                  </a>
                </li>
                <li>
                  <a href="#como-funciona" className="hover:text-[#3978B9]">
                    Como Funciona
                  </a>
                </li>
                <li>
                  <a href="#marketing-faq" className="hover:text-[#3978B9]">
                    Perguntas Frequentes
                  </a>
                </li>
                <li>
                  <a href="#contato" className="hover:text-[#3978B9]">
                    Contato
                  </a>
                </li>
              </ul>
            </div>

            {/* Canais configurados */}
            <div className="md:col-span-3">
              <h3 className="text-xs font-semibold tracking-wide text-[#292B2D]">
                Atendimento &amp; Canais
              </h3>
              <ul className="mt-3 space-y-2.5 text-xs font-medium text-[#4B5259]">
                <li>
                  <a
                    href={buildDirectWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackCs22Event('whatsapp_click', 'footer', 'contato_rodape')}
                    className="inline-flex items-center gap-2 text-[#292B2D] hover:text-[#3978B9]"
                  >
                    <MessageCircle className="h-3.5 w-3.5 text-[#3978B9]" aria-hidden="true" />
                    <span className="tabular-nums">{CS22_CONTACT_CONFIG.whatsappDisplay}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={CS22_CONTACT_CONFIG.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[#292B2D] hover:text-[#96552F]"
                  >
                    <Instagram className="h-3.5 w-3.5 text-[#96552F]" aria-hidden="true" />
                    <span>{CS22_CONTACT_CONFIG.instagramHandle}</span>
                  </a>
                </li>
                {CS22_CONTACT_CONFIG.email && (
                  <li>
                    <a
                      href={`mailto:${CS22_CONTACT_CONFIG.email}`}
                      className="inline-flex items-center gap-2 text-[#292B2D] hover:text-[#3978B9]"
                    >
                      <Mail className="h-3.5 w-3.5 text-[#3978B9]" aria-hidden="true" />
                      <span>{CS22_CONTACT_CONFIG.email}</span>
                    </a>
                  </li>
                )}
                {CS22_CONTACT_CONFIG.cityState && (
                  <li>{CS22_CONTACT_CONFIG.cityState}</li>
                )}
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-[#D9DDE0] pt-6 text-xs text-[#4B5259] sm:flex-row sm:items-center">
            <p>© {new Date().getFullYear()} CS22. Todos os direitos reservados.</p>

            <div className="flex flex-wrap items-center gap-4">
              {hasTrackersConfigured && (
                <button
                  type="button"
                  onClick={handleToggleConsent}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#292B2D] hover:text-[#3978B9] cursor-pointer"
                >
                  <ShieldCheck className="h-3.5 w-3.5 text-[#3978B9]" aria-hidden="true" />
                  <span>
                    {consent === 'granted'
                      ? 'Métricas de navegação: Ativas'
                      : 'Permitir métricas de navegação'}
                  </span>
                </button>
              )}
              <span>CS22 · Tecnologia que impulsiona negócios</span>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}

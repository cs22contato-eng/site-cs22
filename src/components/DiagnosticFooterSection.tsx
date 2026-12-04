import { FormEvent, useEffect, useState } from 'react';
import {
  CheckCircle2,
  Instagram,
  Mail,
  MessageCircle,
  Send,
  ShieldCheck,
} from 'lucide-react';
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
      {/* DOBRA 11 — CTA FINAL & DIAGNÓSTICO */}
      <section
        id="contato"
        aria-labelledby="contato-title"
        className="relative overflow-hidden border-t border-[#D9DDE1] bg-white py-16 sm:py-24"
      >
        {/* Elemento visual complementar minimalista (Visual 10) */}
        <svg
          aria-hidden="true"
          viewBox="0 0 600 400"
          className="pointer-events-none absolute top-0 right-0 h-[360px] w-[540px] opacity-65"
        >
          <defs>
            <linearGradient id="cs22ClosingCopper" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#D9DDE1" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#D2A17F" stopOpacity="0.22" />
            </linearGradient>
          </defs>
          <path
            d="M120 40 L520 40 L560 220 L240 220 Z"
            fill="none"
            stroke="url(#cs22ClosingCopper)"
            strokeWidth="1.2"
          />
          <path
            d="M220 90 L570 90 L520 310 L170 310 Z"
            fill="none"
            stroke="#D9DDE1"
            strokeWidth="1"
          />
          <line x1="280" y1="20" x2="540" y2="280" stroke="#B87950" strokeOpacity="0.24" strokeWidth="1" />
        </svg>

        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Chamada Final */}
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-wide text-[#8E5532]">
                Diagnóstico Gratuito
              </p>
              <h2
                id="contato-title"
                className="font-display mt-3 text-2xl font-bold leading-tight tracking-tight text-[#25282B] sm:text-4xl"
              >
                Vamos conversar sobre o próximo passo da sua empresa?
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#4B5259]">
                Conte o que sua empresa precisa. Vamos identificar quais soluções fazem sentido para o momento do seu negócio.
              </p>

              <p className="mt-4 text-sm font-semibold text-[#25282B]">
                Sem compromisso. Atendimento direto com a CS22.
              </p>

              <div className="mt-8 space-y-3 border-t border-[#D9DDE1] pt-6">
                <p className="text-xs font-semibold tracking-wide text-[#4B5259]">
                  Canal direto de atendimento
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={buildDirectWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackCs22Event('whatsapp_click', 'closing_cta', 'atendimento_direto')}
                    className="cs22-btn-secondary inline-flex min-h-[44px] items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8E5532]"
                  >
                    <MessageCircle className="h-4 w-4 text-[#8E5532]" aria-hidden="true" />
                    <span className="tabular-nums">
                      WhatsApp {CS22_CONTACT_CONFIG.whatsappDisplay}
                    </span>
                  </a>

                  <a
                    href={CS22_CONTACT_CONFIG.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cs22-btn-secondary inline-flex min-h-[44px] items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8E5532]"
                  >
                    <Instagram className="h-4 w-4 text-[#8E5532]" aria-hidden="true" />
                    <span>{CS22_CONTACT_CONFIG.instagramHandle}</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Formulário de Diagnóstico Validado */}
            <div className="lg:col-span-7">
              <div className="cs22-glass-card rounded-2xl p-6 sm:p-8">
                {submittedResult ? (
                  <div className="space-y-5 py-2" role="status" aria-live="polite">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#8E5532]" aria-hidden="true" />
                      <div>
                        <h3 className="font-display text-xl font-bold text-[#25282B]">
                          Diagnóstico estruturado para atendimento
                        </h3>
                        <p className="mt-1 text-sm leading-relaxed text-[#4B5259]">
                          Os dados da empresa <strong>{submittedResult.payload.company.name}</strong> foram validados para <strong>{submittedResult.payload.interest.needLabel}</strong>.
                        </p>
                      </div>
                    </div>

                    <div className="border-y border-[#D9DDE1] py-3.5 text-xs text-[#4B5259]">
                      <p className="font-semibold text-[#25282B]">
                        Resumo da solicitação:
                      </p>
                      <p className="mt-1">
                        Responsável: {submittedResult.payload.contact.name} · Segmento: {submittedResult.payload.company.segment} · WhatsApp: {submittedResult.payload.contact.whatsappFormatted}
                      </p>
                      <p className="mt-1">
                        {submittedResult.crmSynced
                          ? 'Registro enviado automaticamente para o fluxo de CRM.'
                          : 'Finalize o envio direto pelo WhatsApp para iniciar o atendimento imediato com a CS22.'}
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
                        className="cs22-btn-copper inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold whitespace-nowrap"
                      >
                        <MessageCircle className="h-4 w-4" aria-hidden="true" />
                        <span>Enviar solicitação no WhatsApp</span>
                      </a>

                      <button
                        type="button"
                        onClick={handleReset}
                        className="cs22-btn-secondary inline-flex min-h-[46px] items-center justify-center rounded-lg px-4 py-3 text-sm font-semibold whitespace-nowrap cursor-pointer"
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
                          className="block text-xs font-semibold text-[#25282B]"
                        >
                          Nome <span className="text-[#8E5532]">*</span>
                        </label>
                        <input
                          id="diag-name"
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Seu nome completo"
                          autoComplete="name"
                          aria-invalid={Boolean(errors.name)}
                          className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#D9DDE1] bg-white px-3.5 py-2 text-sm text-[#25282B] placeholder:text-[#4B5259]/65 focus:border-[#B87950] focus:outline-none"
                        />
                        {errors.name && (
                          <p className="mt-1 text-xs font-medium text-[#8E5532]">
                            {errors.name}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="diag-company"
                          className="block text-xs font-semibold text-[#25282B]"
                        >
                          Nome da empresa <span className="text-[#8E5532]">*</span>
                        </label>
                        <input
                          id="diag-company"
                          type="text"
                          value={companyName}
                          onChange={(e) => setCompanyName(e.target.value)}
                          placeholder="Nome da sua empresa"
                          autoComplete="organization"
                          aria-invalid={Boolean(errors.companyName)}
                          className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#D9DDE1] bg-white px-3.5 py-2 text-sm text-[#25282B] placeholder:text-[#4B5259]/65 focus:border-[#B87950] focus:outline-none"
                        />
                        {errors.companyName && (
                          <p className="mt-1 text-xs font-medium text-[#8E5532]">
                            {errors.companyName}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="diag-segment"
                          className="block text-xs font-semibold text-[#25282B]"
                        >
                          Segmento <span className="text-[#8E5532]">*</span>
                        </label>
                        <input
                          id="diag-segment"
                          type="text"
                          list="cs22-segment-list"
                          value={segment}
                          onChange={(e) => setSegment(e.target.value)}
                          placeholder="Ex.: Comércio, Serviços, Automotivo"
                          aria-invalid={Boolean(errors.segment)}
                          className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#D9DDE1] bg-white px-3.5 py-2 text-sm text-[#25282B] placeholder:text-[#4B5259]/65 focus:border-[#B87950] focus:outline-none"
                        />
                        <datalist id="cs22-segment-list">
                          {SEGMENT_SUGGESTIONS.map((item) => (
                            <option key={item} value={item} />
                          ))}
                        </datalist>
                        {errors.segment && (
                          <p className="mt-1 text-xs font-medium text-[#8E5532]">
                            {errors.segment}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="diag-whatsapp"
                          className="block text-xs font-semibold text-[#25282B]"
                        >
                          WhatsApp <span className="text-[#8E5532]">*</span>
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
                          className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#D9DDE1] bg-white px-3.5 py-2 text-sm tabular-nums text-[#25282B] placeholder:text-[#4B5259]/65 focus:border-[#B87950] focus:outline-none"
                        />
                        {errors.whatsapp && (
                          <p className="mt-1 text-xs font-medium text-[#8E5532]">
                            {errors.whatsapp}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="diag-need"
                        className="block text-xs font-semibold text-[#25282B]"
                      >
                        Principal necessidade <span className="text-[#8E5532]">*</span>
                      </label>
                      <select
                        id="diag-need"
                        value={need}
                        onChange={(e) => setNeed(e.target.value as DiagnosticNeedValue)}
                        className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#D9DDE1] bg-white px-3.5 py-2 text-sm text-[#25282B] focus:border-[#B87950] focus:outline-none"
                      >
                        {DIAGNOSTIC_NEED_OPTIONS.map((option) => (
                          <option key={option.value} value={option.value}>
                            {option.label}
                          </option>
                        ))}
                      </select>
                      {errors.need && (
                        <p className="mt-1 text-xs font-medium text-[#8E5532]">
                          {errors.need}
                        </p>
                      )}
                    </div>

                    <div className="pt-2">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="cs22-btn-copper inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg px-6 py-3 text-sm font-bold tracking-wide whitespace-nowrap cursor-pointer disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25282B]"
                      >
                        <Send className="h-4 w-4" aria-hidden="true" />
                        <span>
                          {isSubmitting ? 'Preparando diagnóstico...' : 'Solicitar diagnóstico gratuito'}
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

      {/* RODAPÉ INSTITUCIONAL COMPLETO */}
      <footer className="border-t border-[#D9DDE1] bg-[#F5F6F7] py-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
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
              <p className="font-display mt-3 text-sm font-bold text-[#25282B]">
                {CS22_BRAND.slogan}
              </p>
              <p className="mt-2 max-w-sm text-xs leading-relaxed text-[#4B5259]">
                Soluções digitais conectando marketing, relacionamento (CRM), gestão empresarial (ERP), sites e automações para negócios.
              </p>
            </div>

            {/* Navegação */}
            <div className="md:col-span-3">
              <h3 className="text-xs font-semibold tracking-wide text-[#25282B]">
                Navegação
              </h3>
              <ul className="mt-3 space-y-2 text-xs font-medium text-[#4B5259]">
                <li>
                  <a href="#inicio" className="hover:text-[#8E5532]">
                    Início
                  </a>
                </li>
                <li>
                  <a href="#solucoes" className="hover:text-[#8E5532]">
                    Soluções
                  </a>
                </li>
                <li>
                  <a href="#planos" className="hover:text-[#8E5532]">
                    Planos
                  </a>
                </li>
                <li>
                  <a href="#como-funciona" className="hover:text-[#8E5532]">
                    Como funciona
                  </a>
                </li>
                <li>
                  <a href="#sobre" className="hover:text-[#8E5532]">
                    Sobre
                  </a>
                </li>
                <li>
                  <a href="#contato" className="hover:text-[#8E5532]">
                    Contato
                  </a>
                </li>
              </ul>
            </div>

            {/* Canais configurados (sem inventar dados pendentes) */}
            <div className="md:col-span-4">
              <h3 className="text-xs font-semibold tracking-wide text-[#25282B]">
                Atendimento &amp; Canais
              </h3>
              <ul className="mt-3 space-y-2.5 text-xs font-medium text-[#4B5259]">
                <li>
                  <a
                    href={buildDirectWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackCs22Event('whatsapp_click', 'footer', 'contato_rodape')}
                    className="inline-flex items-center gap-2 text-[#25282B] hover:text-[#8E5532]"
                  >
                    <MessageCircle className="h-3.5 w-3.5 text-[#8E5532]" aria-hidden="true" />
                    <span className="tabular-nums">{CS22_CONTACT_CONFIG.whatsappDisplay}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={CS22_CONTACT_CONFIG.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[#25282B] hover:text-[#8E5532]"
                  >
                    <Instagram className="h-3.5 w-3.5 text-[#8E5532]" aria-hidden="true" />
                    <span>{CS22_CONTACT_CONFIG.instagramHandle}</span>
                  </a>
                </li>
                {CS22_CONTACT_CONFIG.email && (
                  <li>
                    <a
                      href={`mailto:${CS22_CONTACT_CONFIG.email}`}
                      className="inline-flex items-center gap-2 text-[#25282B] hover:text-[#8E5532]"
                    >
                      <Mail className="h-3.5 w-3.5 text-[#8E5532]" aria-hidden="true" />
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

          <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-[#D9DDE1] pt-6 text-xs text-[#4B5259] sm:flex-row sm:items-center">
            <p>© {new Date().getFullYear()} CS22. Todos os direitos reservados.</p>

            <div className="flex flex-wrap items-center gap-4">
              {hasTrackersConfigured && (
                <button
                  type="button"
                  onClick={handleToggleConsent}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#25282B] hover:text-[#8E5532] cursor-pointer"
                >
                  <ShieldCheck className="h-3.5 w-3.5 text-[#8E5532]" aria-hidden="true" />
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

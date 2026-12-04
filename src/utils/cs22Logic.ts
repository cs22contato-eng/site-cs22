import { CS22_CONTACT_CONFIG, CS22_TRACKING_CONFIG } from '../config/siteConfig';

export type MarketingPlanId = 'start' | 'growth' | 'performance';
export type ManagementOfferId = 'erp' | 'crm' | 'combo-gestao-crm';
export type TechServiceId =
  | 'landing-page'
  | 'site-institucional'
  | 'automacao'
  | 'loja-virtual'
  | 'sistemas-personalizados';

export type DiagnosticNeedValue =
  | 'diagnostico-geral'
  | 'marketing-start'
  | 'marketing-growth'
  | 'marketing-performance'
  | 'cs22-gestao-erp'
  | 'cs22-relacionamento-crm'
  | 'combo-gestao-crm'
  | 'landing-page'
  | 'site-institucional'
  | 'automacao-comercial'
  | 'loja-virtual-sistemas';

export interface ProblemSituation {
  number: string;
  title: string;
  detail: string;
}

export interface EcosystemPillar {
  number: string;
  id: 'marketing' | 'relacionamento' | 'gestao' | 'tecnologia';
  title: string;
  summary: string;
  targetHref: string;
}

export interface MarketingPlan {
  id: MarketingPlanId;
  name: string;
  monthlyPrice: string;
  setupFee: string;
  featured: boolean;
  highlightNote?: string;
  deliverables: string[];
  diagnosticValue: DiagnosticNeedValue;
}

export interface ManagementOffer {
  id: ManagementOfferId;
  name: string;
  tag: string;
  monthlyPrice: string;
  pricingCondition?: string;
  setupLabel: string;
  description: string;
  featured?: boolean;
  diagnosticValue: DiagnosticNeedValue;
}

export interface TechServiceOffer {
  id: TechServiceId;
  name: string;
  priceLabel: string;
  description: string;
  diagnosticValue: DiagnosticNeedValue;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface DiagnosticNeedOption {
  value: DiagnosticNeedValue;
  label: string;
  group: string;
}

export interface DiagnosticFormInput {
  name: string;
  companyName: string;
  segment: string;
  whatsapp: string;
  need: DiagnosticNeedValue;
}

export interface DiagnosticValidationErrors {
  name?: string;
  companyName?: string;
  segment?: string;
  whatsapp?: string;
  need?: string;
}

export interface DiagnosticValidationResult {
  isValid: boolean;
  errors: DiagnosticValidationErrors;
}

export interface CrmLeadPayload {
  source: 'cs22-website';
  submittedAt: string;
  contact: {
    name: string;
    whatsappDigits: string;
    whatsappFormatted: string;
  };
  company: {
    name: string;
    segment: string;
  };
  interest: {
    needCode: DiagnosticNeedValue;
    needLabel: string;
  };
}

export const PROBLEM_SITUATIONS: ProblemSituation[] = [
  {
    number: '01',
    title: 'Contatos e oportunidades espalhados.',
    detail:
      'Conversas em diferentes canais sem histórico centralizado dificultam o acompanhamento comercial.',
  },
  {
    number: '02',
    title: 'Comunicação digital sem planejamento.',
    detail:
      'Publicações isoladas sem calendário ou padrão visual reduzem a percepção de valor da marca.',
  },
  {
    number: '03',
    title: 'Processos administrativos desorganizados.',
    detail:
      'Controles paralelos em planilhas tornam a rotina financeira, de vendas e estoque mais lenta.',
  },
  {
    number: '04',
    title: 'Ferramentas que não trabalham em conjunto.',
    detail:
      'Quando marketing, atendimento e gestão operam separados, o negócio perde previsibilidade.',
  },
];

export const ECOSYSTEM_PILLARS: EcosystemPillar[] = [
  {
    number: '1',
    id: 'marketing',
    title: 'Marketing',
    summary: 'Posicionamento, criação visual e presença digital consistente.',
    targetHref: '#planos',
  },
  {
    number: '2',
    id: 'relacionamento',
    title: 'Relacionamento',
    summary: 'CRM para organizar contatos, pipeline comercial e negociações.',
    targetHref: '#sistemas',
  },
  {
    number: '3',
    id: 'gestao',
    title: 'Gestão',
    summary: 'ERP para rotinas empresariais, vendas, cadastros, estoque e financeiro.',
    targetHref: '#sistemas',
  },
  {
    number: '4',
    id: 'tecnologia',
    title: 'Tecnologia',
    summary: 'Sites, landing pages, automações comerciais e desenvolvimento sob medida.',
    targetHref: '#tecnologia',
  },
];

export const MARKETING_PLANS: MarketingPlan[] = [
  {
    id: 'start',
    name: 'START',
    monthlyPrice: 'R$ 597/mês',
    setupFee: 'Implantação: R$ 397',
    featured: false,
    deliverables: [
      '8 peças gráficas mensais.',
      'Planejamento de conteúdo.',
      'Legendas e chamadas comerciais.',
      'Calendário de publicações.',
      'Organização do perfil.',
    ],
    diagnosticValue: 'marketing-start',
  },
  {
    id: 'growth',
    name: 'GROWTH',
    monthlyPrice: 'R$ 897/mês',
    setupFee: 'Implantação: R$ 497',
    featured: true,
    highlightNote: 'Estrutura recomendada',
    deliverables: [
      '12 peças gráficas mensais.',
      '4 vídeos curtos editados.',
      'Planejamento de conteúdo.',
      'Legendas e chamadas comerciais.',
      'Calendário de campanhas.',
      'Relatório mensal.',
    ],
    diagnosticValue: 'marketing-growth',
  },
  {
    id: 'performance',
    name: 'PERFORMANCE',
    monthlyPrice: 'R$ 1.397/mês',
    setupFee: 'Implantação: R$ 697',
    featured: false,
    deliverables: [
      '16 peças gráficas mensais.',
      '8 vídeos curtos editados.',
      'Planejamento estratégico.',
      'Gestão de campanhas Meta Ads.',
      'Acompanhamento de indicadores.',
      'Relatório e reunião mensal.',
    ],
    diagnosticValue: 'marketing-performance',
  },
];

export const MARKETING_NOTES: string[] = [
  'Vídeos dependem de materiais enviados pelo cliente.',
  'Investimento em anúncios não está incluído.',
  'Escopo e revisões são definidos em contrato.',
];

export const MANAGEMENT_OFFERS: ManagementOffer[] = [
  {
    id: 'erp',
    name: 'CS22 Gestão — ERP',
    tag: 'Gestão Empresarial',
    monthlyPrice: 'A partir de R$ 149,90/mês',
    pricingCondition: 'De acordo com o segmento',
    setupLabel: 'Implantação: R$ 297',
    description:
      'Uma solução para organizar rotinas empresariais, vendas, cadastros, estoque e financeiro, conforme módulos disponíveis e segmento da empresa.',
    diagnosticValue: 'cs22-gestao-erp',
  },
  {
    id: 'crm',
    name: 'CS22 Relacionamento — CRM',
    tag: 'Relacionamento Comercial',
    monthlyPrice: 'R$ 179,90/mês',
    setupLabel: 'Implantação: R$ 397',
    description:
      'Organize contatos, acompanhe oportunidades, gerencie negociações e tenha mais clareza sobre seu processo comercial.',
    diagnosticValue: 'cs22-relacionamento-crm',
  },
  {
    id: 'combo-gestao-crm',
    name: 'Combo Gestão + Relacionamento',
    tag: 'Contratação Conjunta',
    monthlyPrice: 'A partir de R$ 299,90/mês',
    pricingCondition: 'De acordo com o segmento',
    setupLabel: 'Implantação conjunta: R$ 597',
    description:
      'Contratação conjunta reunindo o CS22 Gestão (ERP) e o CS22 Relacionamento (CRM) com condição especial na mensalidade e na implantação. Eventual integração técnica entre sistemas é avaliada conforme compatibilidade.',
    featured: true,
    diagnosticValue: 'combo-gestao-crm',
  },
];

export const TECH_SERVICES: TechServiceOffer[] = [
  {
    id: 'landing-page',
    name: 'Landing pages comerciais',
    priceLabel: 'R$ 997',
    description:
      'Páginas de apresentação direta com foco em clareza da oferta, velocidade e conversão de contatos.',
    diagnosticValue: 'landing-page',
  },
  {
    id: 'site-institucional',
    name: 'Sites institucionais',
    priceLabel: 'R$ 1.497',
    description:
      'Estrutura completa para apresentar empresa, soluções, canais de atendimento e posicionamento no Google.',
    diagnosticValue: 'site-institucional',
  },
  {
    id: 'automacao',
    name: 'Automações comerciais',
    priceLabel: 'A partir de R$ 697',
    description:
      'Fluxos automatizados para captação, triagem inicial de contatos e encaminhamento comercial organizado.',
    diagnosticValue: 'automacao-comercial',
  },
  {
    id: 'loja-virtual',
    name: 'Lojas virtuais',
    priceLabel: 'Orçamento conforme escopo',
    description:
      'Catálogos digitais e e-commerce sob medida alinhados ao estoque e ao modelo de vendas da empresa.',
    diagnosticValue: 'loja-virtual-sistemas',
  },
  {
    id: 'sistemas-personalizados',
    name: 'Aplicações e sistemas personalizados',
    priceLabel: 'Orçamento conforme escopo',
    description:
      'Desenvolvimento de ferramentas digitais específicas e projetos sob demanda para rotinas particulares.',
    diagnosticValue: 'loja-virtual-sistemas',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Diagnóstico',
    description: 'Entendemos sua empresa, momento comercial e principais gargalos operacionais.',
  },
  {
    step: '02',
    title: 'Planejamento',
    description: 'Identificamos as soluções adequadas entre marketing, CRM, ERP e tecnologia.',
  },
  {
    step: '03',
    title: 'Implantação',
    description: 'Configuramos e organizamos cada frente contratada com clareza de escopo.',
  },
  {
    step: '04',
    title: 'Acompanhamento',
    description: 'Ajudamos a manter sua estrutura funcionando e evoluindo conforme a operação cresce.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'segmentos',
    question: 'A CS22 atende qualquer segmento?',
    answer:
      'Sim. Atendemos pequenas e médias empresas de diferentes segmentos, como comércio, serviços, saúde, indústria e negócios locais. O mercado automotivo é uma de nossas especialidades comerciais, mas nossas soluções de marketing, CRM, ERP e tecnologia se adaptam a diversos modelos de operação.',
  },
  {
    id: 'tudo-de-uma-vez',
    question: 'Preciso contratar todas as soluções?',
    answer:
      'Não. Você pode iniciar apenas pela solução mais urgente para o momento da sua empresa — seja marketing digital, CRM, ERP ou o desenvolvimento de um site — e incorporar novas frentes gradualmente.',
  },
  {
    id: 'somente-marketing',
    question: 'Posso contratar somente marketing?',
    answer:
      'Sim. Os planos Start, Growth e Performance podem ser contratados de forma independente, com escopo mensal e taxa de implantação definidos em contrato.',
  },
  {
    id: 'implantacao',
    question: 'Como funciona a implantação?',
    answer:
      'Após o diagnóstico inicial e a definição do escopo, realizamos o levantamento de informações, configuração das ferramentas ou do planejamento visual e alinhamento de uso com a equipe antes da operação contínua.',
  },
  {
    id: 'desenvolvimento-erp-crm',
    question: 'O ERP e o CRM são desenvolvidos pela CS22?',
    answer:
      'A CS22 atua na oferta, implantação e estruturação das soluções CS22 Gestão (ERP) e CS22 Relacionamento (CRM) conforme módulos disponíveis. Eventuais integrações técnicas específicas com outros sistemas são analisadas separadamente quanto à compatibilidade.',
  },
  {
    id: 'anuncios-incluidos',
    question: 'Os anúncios estão incluídos?',
    answer:
      'Não. A verba paga diretamente às plataformas de mídia (como Meta Ads) não está incluída no valor mensal dos planos. No plano Performance, realizamos a gestão técnica e estratégica das campanhas utilizando o orçamento definido pelo cliente.',
  },
  {
    id: 'site-separado',
    question: 'Posso contratar um site separadamente?',
    answer:
      'Sim. Landing pages comerciais, sites institucionais, lojas virtuais, automações e sistemas sob medida podem ser contratados em projeto pontual sem obrigatoriedade de assinatura mensal de marketing.',
  },
  {
    id: 'suporte',
    question: 'Como funciona o suporte?',
    answer:
      'O atendimento é realizado diretamente com a equipe da CS22 em horário comercial por canais digitais, com escopo de acompanhamento e prazos de atendimento formalizados de acordo com a solução contratada.',
  },
];

export const SEGMENT_SUGGESTIONS: string[] = [
  'Automotivo',
  'Comércio e Varejo',
  'Prestação de Serviços',
  'Indústria e Distribuição',
  'Saúde e Clínicas',
  'Construção e Imobiliário',
  'Outro segmento',
];

export const DIAGNOSTIC_NEED_OPTIONS: DiagnosticNeedOption[] = [
  {
    value: 'diagnostico-geral',
    label: 'Diagnóstico completo — Quero avaliar o que faz mais sentido',
    group: 'Avaliação Inicial',
  },
  {
    value: 'marketing-start',
    label: 'Marketing Digital — Plano Start (R$ 597/mês)',
    group: 'Marketing Digital',
  },
  {
    value: 'marketing-growth',
    label: 'Marketing Digital — Plano Growth (R$ 897/mês)',
    group: 'Marketing Digital',
  },
  {
    value: 'marketing-performance',
    label: 'Marketing Digital — Plano Performance (R$ 1.397/mês)',
    group: 'Marketing Digital',
  },
  {
    value: 'cs22-gestao-erp',
    label: 'CS22 Gestão — ERP (A partir de R$ 149,90/mês, conforme segmento)',
    group: 'Sistemas de Gestão',
  },
  {
    value: 'cs22-relacionamento-crm',
    label: 'CS22 Relacionamento — CRM (R$ 179,90/mês)',
    group: 'Sistemas de Gestão',
  },
  {
    value: 'combo-gestao-crm',
    label: 'Combo Gestão + Relacionamento (A partir de R$ 299,90/mês, conforme segmento)',
    group: 'Sistemas de Gestão',
  },
  {
    value: 'landing-page',
    label: 'Landing page comercial (R$ 997)',
    group: 'Sites e Tecnologia',
  },
  {
    value: 'site-institucional',
    label: 'Site institucional (R$ 1.497)',
    group: 'Sites e Tecnologia',
  },
  {
    value: 'automacao-comercial',
    label: 'Automação comercial (A partir de R$ 697)',
    group: 'Sites e Tecnologia',
  },
  {
    value: 'loja-virtual-sistemas',
    label: 'Loja virtual ou sistema personalizado (Sob orçamento)',
    group: 'Sites e Tecnologia',
  },
];

export function getNeedLabel(value: DiagnosticNeedValue): string {
  return (
    DIAGNOSTIC_NEED_OPTIONS.find((item) => item.value === value)?.label ??
    'Diagnóstico completo — Quero avaliar o que faz mais sentido'
  );
}

export function stripNonDigits(value: string): string {
  return value.replace(/\D/g, '');
}

export function formatBrazilianPhone(raw: string): string {
  const digits = stripNonDigits(raw).slice(0, 11);
  if (digits.length === 0) return '';
  if (digits.length <= 2) return `(${digits}`;
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  }
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

export function validateDiagnosticForm(
  input: DiagnosticFormInput,
): DiagnosticValidationResult {
  const errors: DiagnosticValidationErrors = {};

  if (!input.name || input.name.trim().length < 2) {
    errors.name = 'Informe seu nome completo.';
  }

  if (!input.companyName || input.companyName.trim().length < 2) {
    errors.companyName = 'Informe o nome da sua empresa.';
  }

  if (!input.segment || input.segment.trim().length < 2) {
    errors.segment = 'Informe o segmento de atuação da empresa.';
  }

  const digits = stripNonDigits(input.whatsapp || '');
  if (digits.length < 10 || digits.length > 11) {
    errors.whatsapp = 'Informe um número de WhatsApp válido com DDD.';
  }

  if (!input.need) {
    errors.need = 'Selecione a principal necessidade da sua empresa.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function buildCrmLeadPayload(input: DiagnosticFormInput): CrmLeadPayload {
  const digits = stripNonDigits(input.whatsapp).slice(0, 11);
  return {
    source: 'cs22-website',
    submittedAt: new Date().toISOString(),
    contact: {
      name: input.name.trim(),
      whatsappDigits: digits,
      whatsappFormatted: formatBrazilianPhone(digits),
    },
    company: {
      name: input.companyName.trim(),
      segment: input.segment.trim(),
    },
    interest: {
      needCode: input.need,
      needLabel: getNeedLabel(input.need),
    },
  };
}

export function buildDiagnosticWhatsAppUrl(
  input: DiagnosticFormInput,
  whatsappNumber: string = CS22_CONTACT_CONFIG.whatsappDigits,
): string {
  const lines = [
    'Olá, equipe CS22! Gostaria de solicitar um diagnóstico para minha empresa.',
    `Nome: ${input.name.trim()}`,
    `Empresa: ${input.companyName.trim()}`,
    `Segmento: ${input.segment.trim()}`,
    `WhatsApp: ${formatBrazilianPhone(input.whatsapp)}`,
    `Principal necessidade: ${getNeedLabel(input.need)}`,
  ];
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export function buildDirectWhatsAppUrl(
  customMessage = 'Olá, equipe CS22! Gostaria de conhecer as soluções digitais para a minha empresa.',
  whatsappNumber: string = CS22_CONTACT_CONFIG.whatsappDigits,
): string {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(customMessage)}`;
}

export interface LeadSubmissionResult {
  payload: CrmLeadPayload;
  whatsappUrl: string;
  crmSynced: boolean;
}

export async function dispatchDiagnosticToCrm(
  input: DiagnosticFormInput,
): Promise<LeadSubmissionResult> {
  const payload = buildCrmLeadPayload(input);
  const whatsappUrl = buildDiagnosticWhatsAppUrl(input);
  const webhookUrl = CS22_TRACKING_CONFIG.crmWebhookUrl;

  if (!webhookUrl) {
    return {
      payload,
      whatsappUrl,
      crmSynced: false,
    };
  }

  try {
    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });
    return {
      payload,
      whatsappUrl,
      crmSynced: response.ok,
    };
  } catch {
    return {
      payload,
      whatsappUrl,
      crmSynced: false,
    };
  }
}

import { CS22_CONTACT_CONFIG, CS22_TRACKING_CONFIG } from '../config/siteConfig';

export type DiagnosticNeedValue =
  | 'marketing-diagnostico-geral'
  | 'marketing-presenca-digital'
  | 'marketing-presenca-conteudo'
  | 'marketing-presenca-comercial'
  | 'marketing-trafego-pago'
  | 'marketing-servicos-adicionais';

export interface MarketingPlan {
  id: 'presenca-digital' | 'presenca-conteudo' | 'presenca-comercial';
  name: string;
  monthlyPrice: string;
  periodicityLabel: string;
  description: string;
  recommendedProfile: string;
  featured?: boolean;
  highlightNote?: string;
  deliverables: string[];
  practicalBenefits: string[];
  limitNote: string;
  ctaLabel: string;
  whatsappMessage: string;
  diagnosticValue: DiagnosticNeedValue;
}

export interface MarketingAddonService {
  id: string;
  name: string;
  priceLabel: string;
  periodicityLabel: string;
  description: string;
  limitNote?: string;
  whatsappMessage: string;
}

export interface MarketingProblemItem {
  number: string;
  title: string;
  problem: string;
  cs22Approach: string;
}

export interface MarketingMethodologyPillar {
  number: string;
  title: string;
  description: string;
}

export interface MarketingServiceCategory {
  id: 'gestao-presenca' | 'producao-conteudo' | 'estrategia-campanhas' | 'trafego-pago';
  code: 'A' | 'B' | 'C' | 'D';
  name: string;
  summary: string;
  items: string[];
  explicitNote?: string;
}

export interface MarketingComparisonRow {
  criterion: string;
  presencaDigital: string;
  presencaConteudo: string;
  presencaComercial: string;
}

export interface MarketingOnboardingStep {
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

export interface LeadSubmissionPayload {
  source: 'cs22-marketing-website';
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

export const MARKETING_CAPABILITIES: string[] = [
  'Construir uma presença digital profissional.',
  'Comunicar produtos e serviços com clareza.',
  'Desenvolver uma identidade de comunicação consistente.',
  'Produzir conteúdos relevantes e visualmente profissionais.',
  'Organizar a comunicação comercial.',
  'Planejar campanhas e ações promocionais.',
  'Fortalecer a apresentação da empresa perante o público.',
];

export const MARKETING_PROBLEMS: MarketingProblemItem[] = [
  {
    number: '01',
    title: 'Presença irregular e comunicação improvisada',
    problem:
      'Publicar apenas quando sobra tempo passa impressão de desorganização e enfraquece a apresentação da marca.',
    cs22Approach:
      'Estruturamos calendário editorial, planejamento mensal e rotina organizada de publicações.',
  },
  {
    number: '02',
    title: 'Identidade visual sem padrão entre canais',
    problem:
      'Artes desconexas, textos confusos e falta de unidade dificultam o reconhecimento da empresa pelo público.',
    cs22Approach:
      'Desenvolvemos comunicação visual consistente, artes alinhadas e legendas claras para produtos e serviços.',
  },
  {
    number: '03',
    title: 'Dificuldade para explicar o que a empresa oferece',
    problem:
      'Sem direcionamento comercial, o perfil publica conteúdo genérico que não apresenta diferenciais nem ofertas.',
    cs22Approach:
      'Organizamos materiais institucionais, promocionais e comerciais com foco em clareza de oferta.',
  },
  {
    number: '04',
    title: 'Campanhas e anúncios sem planejamento prévio',
    problem:
      'Ações promocionais feitas às pressas ou anúncios sem critério técnico desperdiçam tempo e verba.',
    cs22Approach:
      'Planejamos campanhas, lançamentos e acompanhamento técnico de mídia paga com transparência de verba.',
  },
];

export const MARKETING_METHODOLOGY: MarketingMethodologyPillar[] = [
  {
    number: '01',
    title: 'Planejamento antes da produção',
    description:
      'Cada mês começa com definição de temas, calendário editorial e objetivos de comunicação da empresa.',
  },
  {
    number: '02',
    title: 'Consistência visual e institucional',
    description:
      'Padronizamos linguagem, estética e apresentação para que a marca seja compreendida e lembrada.',
  },
  {
    number: '03',
    title: 'Conteúdo conectado às ofertas',
    description:
      'Alternamos conteúdos institucionais, promocionais e vídeos curtos conforme o escopo contratado.',
  },
  {
    number: '04',
    title: 'Acompanhamento com limites claros',
    description:
      'Operação recorrente estruturada, com reuniões e relatórios nos planos aplicáveis, sem promessas irreais.',
  },
];

export const MARKETING_SERVICE_CATEGORIES: MarketingServiceCategory[] = [
  {
    id: 'gestao-presenca',
    code: 'A',
    name: 'Gestão de presença digital',
    summary:
      'Estrutura contínua para manter a comunicação organizada, coerente e ativa ao longo do mês.',
    items: [
      'Planejamento editorial.',
      'Calendário de publicações.',
      'Criação de artes.',
      'Redação de legendas.',
      'Organização da comunicação.',
      'Planejamento de conteúdo.',
    ],
  },
  {
    id: 'producao-conteudo',
    code: 'B',
    name: 'Produção de conteúdo',
    summary:
      'Peças visuais e audiovisuais produzidas para apresentar a empresa, seus serviços e suas ofertas.',
    items: [
      'Vídeos curtos para redes sociais.',
      'Edição de vídeos.',
      'Materiais promocionais.',
      'Conteúdos institucionais.',
      'Conteúdos comerciais.',
    ],
  },
  {
    id: 'estrategia-campanhas',
    code: 'C',
    name: 'Estratégia e campanhas',
    summary:
      'Direcionamento de comunicação para datas comerciais, lançamentos e apresentação de serviços.',
    items: [
      'Planejamento de campanhas.',
      'Divulgação de ofertas.',
      'Comunicação de lançamentos.',
      'Planejamento de ações comerciais.',
      'Orientação de comunicação digital.',
    ],
  },
  {
    id: 'trafego-pago',
    code: 'D',
    name: 'Tráfego pago',
    summary:
      'Estruturação e acompanhamento técnico de campanhas de mídia paga conforme os objetivos do negócio.',
    items: [
      'Planejamento e configuração de campanhas.',
      'Gestão de anúncios.',
      'Monitoramento.',
      'Otimização.',
      'Relatórios.',
    ],
    explicitNote:
      'A verba de anúncios é paga diretamente pelo cliente e não está incluída na mensalidade.',
  },
];

export const MARKETING_PLANS: MarketingPlan[] = [
  {
    id: 'presenca-digital',
    name: 'Presença Digital',
    monthlyPrice: 'R$ 397,00/mês',
    periodicityLabel: 'Assinatura mensal',
    description:
      'Estrutura essencial para manter a comunicação digital organizada, coerente e ativa ao longo do mês.',
    recommendedProfile:
      'Empresas que precisam iniciar ou regularizar sua presença digital com planejamento e padrão visual.',
    deliverables: [
      '8 publicações mensais.',
      'Criação de artes.',
      'Legendas.',
      'Calendário editorial.',
      'Planejamento de conteúdo.',
      'Organização da presença digital.',
    ],
    practicalBenefits: [
      'Comunicação organizada com calendário mensal definido.',
      'Apresentação visual profissional sem depender de improvisos.',
      'Textos claros para explicar produtos, serviços e canais de contato.',
    ],
    limitNote:
      'Produção realizada a partir dos materiais e informações enviados pelo cliente; não inclui vídeos curtos, captação presencial nem gestão de tráfego.',
    ctaLabel: 'Contratar Presença Digital',
    whatsappMessage:
      'Olá, equipe CS22! Quero contratar o plano Presença Digital (R$ 397,00/mês).',
    diagnosticValue: 'marketing-presenca-digital',
  },
  {
    id: 'presenca-conteudo',
    name: 'Presença + Conteúdo',
    monthlyPrice: 'R$ 597,00/mês',
    periodicityLabel: 'Assinatura mensal',
    featured: true,
    highlightNote: 'Equilíbrio em conteúdo e vídeo',
    description:
      'Combina publicações planejadas, vídeos curtos, materiais promocionais e apoio presencial de captação.',
    recommendedProfile:
      'Empresas em crescimento que desejam fortalecer sua marca com conteúdos dinâmicos e acompanhamento mensal.',
    deliverables: [
      '12 publicações mensais.',
      'Até 4 vídeos curtos.',
      'Materiais promocionais.',
      'Planejamento de conteúdo.',
      '1 reunião mensal.',
      'Até 2 horas de captação presencial por mês, mediante agendamento e disponibilidade regional.',
    ],
    practicalBenefits: [
      'Maior frequência e variedade entre artes, materiais promocionais e vídeos curtos.',
      'Alinhamento mensal em reunião para priorizar ações do período.',
      'Captação presencial programada para atualizar o acervo visual da empresa.',
    ],
    limitNote:
      'Limite de até 4 vídeos curtos e até 2 horas de captação presencial por mês, mediante agendamento e disponibilidade regional.',
    ctaLabel: 'Contratar Presença + Conteúdo',
    whatsappMessage:
      'Olá, equipe CS22! Quero contratar o plano Presença + Conteúdo (R$ 597,00/mês).',
    diagnosticValue: 'marketing-presenca-conteudo',
  },
  {
    id: 'presenca-comercial',
    name: 'Presença + Conteúdo + Comercial',
    monthlyPrice: 'R$ 897,00/mês',
    periodicityLabel: 'Assinatura mensal',
    description:
      'Operação mais completa de comunicação digital, campanhas, ofertas, vídeos curtos e acompanhamento próximo.',
    recommendedProfile:
      'Empresas com calendário ativo de ofertas e lançamentos que precisam de maior ritmo de conteúdo e revisões periódicas.',
    deliverables: [
      '16 publicações mensais.',
      'Até 6 vídeos curtos.',
      'Materiais promocionais.',
      'Planejamento de campanhas e ofertas.',
      '2 reuniões mensais.',
      'Relatório de acompanhamento.',
      'Até 2 sessões presenciais mensais de até 2 horas cada, mediante agendamento e disponibilidade regional.',
    ],
    practicalBenefits: [
      'Planejamento estruturado para divulgar campanhas, lançamentos e ofertas comerciais.',
      'Duas reuniões mensais e relatório de acompanhamento para manter clareza sobre a execução.',
      'Duas sessões presenciais mensais para produção contínua de foto e vídeo.',
    ],
    limitNote:
      'Limite de até 6 vídeos curtos e até 2 sessões presenciais de até 2h/mês; não inclui atendimento de mensagens ou fechamento de vendas.',
    ctaLabel: 'Contratar Presença + Conteúdo + Comercial',
    whatsappMessage:
      'Olá, equipe CS22! Quero contratar o plano Presença + Conteúdo + Comercial (R$ 897,00/mês).',
    diagnosticValue: 'marketing-presenca-comercial',
  },
];

export const MARKETING_COMPARISON_ROWS: MarketingComparisonRow[] = [
  {
    criterion: 'Investimento mensal',
    presencaDigital: 'R$ 397,00/mês',
    presencaConteudo: 'R$ 597,00/mês',
    presencaComercial: 'R$ 897,00/mês',
  },
  {
    criterion: 'Publicações mensais',
    presencaDigital: '8 publicações',
    presencaConteudo: '12 publicações',
    presencaComercial: '16 publicações',
  },
  {
    criterion: 'Vídeos curtos editados',
    presencaDigital: 'Não incluído',
    presencaConteudo: 'Até 4 vídeos/mês',
    presencaComercial: 'Até 6 vídeos/mês',
  },
  {
    criterion: 'Materiais promocionais',
    presencaDigital: 'Artes das publicações',
    presencaConteudo: 'Incluído',
    presencaComercial: 'Incluído',
  },
  {
    criterion: 'Planejamento',
    presencaDigital: 'Calendário editorial e conteúdo',
    presencaConteudo: 'Planejamento mensal de conteúdo',
    presencaComercial: 'Conteúdo, campanhas e ofertas',
  },
  {
    criterion: 'Captação presencial',
    presencaDigital: 'Materiais enviados pelo cliente',
    presencaConteudo: 'Até 2h/mês (agendado / regional)',
    presencaComercial: 'Até 2 sessões de até 2h/mês',
  },
  {
    criterion: 'Reuniões e relatório',
    presencaDigital: 'Alinhamento via canal oficial',
    presencaConteudo: '1 reunião mensal',
    presencaComercial: '2 reuniões/mês + relatório',
  },
];

export const MARKETING_ADDONS: MarketingAddonService[] = [
  {
    id: 'captacao-avulsa',
    name: 'Captação presencial avulsa',
    priceLabel: 'R$ 220,00',
    periodicityLabel: 'Sessão avulsa',
    description:
      'Sessão pontual de captação de imagens e vídeos para reforçar o acervo visual da empresa.',
    limitNote: 'Mediante agendamento e disponibilidade regional.',
    whatsappMessage:
      'Olá, equipe CS22! Gostaria de contratar uma Captação presencial avulsa (R$ 220,00).',
  },
  {
    id: 'video-avulso',
    name: 'Vídeo curto avulso',
    priceLabel: 'R$ 100,00',
    periodicityLabel: 'Por unidade',
    description:
      'Produção e edição de vídeo curto para apresentação de produtos, serviços, ofertas ou comunicação institucional.',
    whatsappMessage:
      'Olá, equipe CS22! Tenho interesse em um Vídeo curto avulso (R$ 100,00).',
  },
  {
    id: 'gestao-trafego',
    name: 'Gestão de tráfego pago',
    priceLabel: 'R$ 397,00/mês',
    periodicityLabel: 'Assinatura mensal',
    description:
      'Planejamento, configuração, monitoramento, otimização e relatórios de campanhas de mídia paga.',
    limitNote: 'Verba de anúncios: paga separadamente pelo cliente.',
    whatsappMessage:
      'Olá, equipe CS22! Quero saber mais sobre a Gestão de tráfego pago (R$ 397,00/mês).',
  },
  {
    id: 'identidade-visual',
    name: 'Identidade visual básica',
    priceLabel: 'R$ 597,00',
    periodicityLabel: 'Projeto único',
    description:
      'Estruturação visual inicial com paleta, tipografia e padrões de aplicação para uniformizar a comunicação digital.',
    whatsappMessage:
      'Olá, equipe CS22! Tenho interesse na Identidade visual básica (R$ 597,00).',
  },
];

export const MARKETING_ONBOARDING_STEPS: MarketingOnboardingStep[] = [
  {
    step: '01',
    title: 'Primeiro contato',
    description: 'Recebimento da solicitação pelo WhatsApp ou formulário da CS22.',
  },
  {
    step: '02',
    title: 'Entendimento do negócio',
    description: 'Leitura do segmento, estrutura atual, canais digitais e objetivos da empresa.',
  },
  {
    step: '03',
    title: 'Identificação das necessidades',
    description: 'Mapeamento de demandas entre presença, conteúdo, campanhas ou tráfego pago.',
  },
  {
    step: '04',
    title: 'Apresentação do plano adequado',
    description: 'Indicação clara do plano mensal e de eventuais serviços adicionais compatíveis.',
  },
  {
    step: '05',
    title: 'Aprovação comercial',
    description: 'Alinhamento formal do escopo, entregas, limites e condições de atendimento.',
  },
  {
    step: '06',
    title: 'Contratação e pagamento',
    description: 'Formalização da contratação e confirmação inicial para abertura da operação.',
  },
  {
    step: '07',
    title: 'Coleta de materiais e informações',
    description: 'Envio de logotipo, referências, fotos, informações de ofertas e acessos necessários.',
  },
  {
    step: '08',
    title: 'Planejamento mensal',
    description: 'Estruturação do calendário editorial e definição das pautas de comunicação.',
  },
  {
    step: '09',
    title: 'Produção e aprovação dos conteúdos',
    description: 'Criação de artes, legendas e edição de vídeos conforme o plano para validação.',
  },
  {
    step: '10',
    title: 'Publicação e acompanhamento',
    description: 'Organização das publicações, reuniões previstas e revisão contínua dentro do escopo.',
  },
];

export const MARKETING_LIMITS: string[] = [
  'O cliente precisa fornecer informações, imagens e materiais necessários, conforme o escopo contratado.',
  'A produção respeita estritamente os limites de publicações, vídeos e horas de cada plano.',
  'A captação presencial depende de agendamento prévio e disponibilidade regional.',
  'A verba de anúncios não está incluída na gestão de tráfego pago (R$ 397,00/mês) e é custeada pelo cliente.',
  'Gestão de redes sociais não significa atendimento de mensagens, suporte em chat ou fechamento de vendas.',
  'Gestão de marketing não significa assumir a operação comercial ou administrativa do cliente.',
  'Demandas adicionais fora do pacote contratado são avaliadas e orçadas separadamente.',
];

export const MARKETING_FAQ_ITEMS: FaqItem[] = [
  {
    id: 'mkt-apenas-posts',
    question: 'A CS22 apenas publica artes prontas ou faz planejamento de comunicação?',
    answer:
      'Trabalhamos com planejamento editorial, calendário de publicações, organização da presença digital, redação de legendas e direcionamento visual. O foco é construir consistência e clareza na apresentação da empresa, não apenas publicar peças isoladas.',
  },
  {
    id: 'mkt-materiais',
    question: 'Como funciona o envio de materiais pela empresa contratante?',
    answer:
      'O cliente precisa fornecer informações sobre produtos, serviços, ofertas, identidade e imagens necessárias conforme o escopo do plano. Nos planos com captação presencial, as sessões seguem o limite mensal contratado mediante agendamento e disponibilidade regional.',
  },
  {
    id: 'mkt-trafego-verba',
    question: 'Na gestão de tráfego pago, o valor dos anúncios já está incluído nos R$ 397,00/mês?',
    answer:
      'Não. Os R$ 397,00/mês referem-se exclusivamente ao serviço de planejamento, configuração, gestão, otimização e relatórios das campanhas. A verba investida diretamente nas plataformas de anúncios é paga separadamente pelo cliente.',
  },
  {
    id: 'mkt-vendas-atendimento',
    question: 'A gestão de marketing inclui responder clientes ou fazer fechamento de vendas?',
    answer:
      'Não. Gestão de redes sociais e marketing não significa atendimento de mensagens nem assumir a operação comercial da empresa. Nossa atuação cobre planejamento, conteúdo, campanhas de comunicação e gestão técnica de tráfego.',
  },
  {
    id: 'mkt-resultados',
    question: 'Os planos garantem aumento imediato de seguidores ou faturamento?',
    answer:
      'Não fazemos promessas de faturamento, alcance artificial ou crescimento garantido de seguidores. Entregamos estrutura profissional, constância visual, planejamento de campanhas e execução organizada conforme o escopo contratado.',
  },
  {
    id: 'mkt-adicionais',
    question: 'Posso contratar serviços avulsos ou acrescentar demandas pontuais ao plano?',
    answer:
      'Sim. Oferecemos Captação presencial avulsa (R$ 220,00), Vídeo curto avulso (R$ 100,00), Gestão de tráfego pago (R$ 397,00/mês) e Identidade visual básica (R$ 597,00). Demandas adicionais fora do escopo do plano são orçadas separadamente.',
  },
];

export const SEGMENT_SUGGESTIONS: string[] = [
  'Comércio e Varejo',
  'Prestação de Serviços',
  'Indústria e Distribuição',
  'Saúde e Clínicas',
  'Consultoria e Escritórios',
  'Empreendedor / Negócio Local',
  'Outro segmento',
];

export const DIAGNOSTIC_NEED_OPTIONS: DiagnosticNeedOption[] = [
  {
    value: 'marketing-diagnostico-geral',
    label: 'Avaliação geral — Quero escolher o plano ideal de Marketing e Presença Digital',
  },
  {
    value: 'marketing-presenca-digital',
    label: 'Plano Presença Digital (R$ 397,00/mês)',
  },
  {
    value: 'marketing-presenca-conteudo',
    label: 'Plano Presença + Conteúdo (R$ 597,00/mês)',
  },
  {
    value: 'marketing-presenca-comercial',
    label: 'Plano Presença + Conteúdo + Comercial (R$ 897,00/mês)',
  },
  {
    value: 'marketing-trafego-pago',
    label: 'Gestão de tráfego pago (R$ 397,00/mês — verba de anúncios à parte)',
  },
  {
    value: 'marketing-servicos-adicionais',
    label: 'Serviços adicionais (Captação R$ 220, Vídeo curto R$ 100 ou Identidade visual R$ 597)',
  },
];

export function getNeedLabel(value: DiagnosticNeedValue): string {
  return (
    DIAGNOSTIC_NEED_OPTIONS.find((item) => item.value === value)?.label ??
    'Avaliação geral — Quero escolher o plano ideal de Marketing e Presença Digital'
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
    errors.need = 'Selecione o plano ou serviço de interesse.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function buildMarketingLeadPayload(
  input: DiagnosticFormInput,
): LeadSubmissionPayload {
  const digits = stripNonDigits(input.whatsapp).slice(0, 11);
  return {
    source: 'cs22-marketing-website',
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
    'Olá, equipe CS22! Tenho interesse nos serviços de Marketing e Presença Digital.',
    `Nome: ${input.name.trim()}`,
    `Empresa: ${input.companyName.trim()}`,
    `Segmento: ${input.segment.trim()}`,
    `WhatsApp: ${formatBrazilianPhone(input.whatsapp)}`,
    `Interesse: ${getNeedLabel(input.need)}`,
  ];
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export function buildDirectWhatsAppUrl(
  customMessage = 'Olá, equipe CS22! Gostaria de conhecer os planos de Marketing e Presença Digital para a minha empresa.',
  whatsappNumber: string = CS22_CONTACT_CONFIG.whatsappDigits,
): string {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(customMessage)}`;
}

export function buildServiceWhatsAppUrl(
  serviceMessage: string,
  whatsappNumber: string = CS22_CONTACT_CONFIG.whatsappDigits,
): string {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(serviceMessage)}`;
}

export interface LeadSubmissionResult {
  payload: LeadSubmissionPayload;
  whatsappUrl: string;
  crmSynced: boolean;
}

export async function dispatchDiagnosticToCrm(
  input: DiagnosticFormInput,
): Promise<LeadSubmissionResult> {
  const payload = buildMarketingLeadPayload(input);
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

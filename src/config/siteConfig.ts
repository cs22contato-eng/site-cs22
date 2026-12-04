const env: Record<string, string | undefined> =
  typeof import.meta !== 'undefined' &&
  (import.meta as { env?: Record<string, string | undefined> }).env
    ? (import.meta as { env: Record<string, string | undefined> }).env
    : {};

export const CS22_BRAND = {
  name: 'CS22',
  slogan: 'Tecnologia que impulsiona negócios.',
  title: 'CS22 — Soluções Digitais para Negócios | Marketing, CRM, ERP e Tecnologia',
  description:
    'Marketing digital, CRM, ERP, sites e automações para organizar operações e impulsionar pequenas e médias empresas.',
  locale: 'pt_BR',
} as const;

export const CS22_CONTACT_CONFIG = {
  whatsappDigits: env.VITE_CS22_WHATSAPP_DIGITS || '5518991621455',
  whatsappDisplay: env.VITE_CS22_WHATSAPP_DISPLAY || '(18) 99162-1455',
  instagramHandle: env.VITE_CS22_INSTAGRAM_HANDLE || '@cs22.tech',
  instagramUrl: env.VITE_CS22_INSTAGRAM_URL || 'https://www.instagram.com/cs22.tech/',
  // Campos opcionais via variáveis de ambiente (não inventar dados fictícios)
  email: env.VITE_CS22_EMAIL || '',
  linkedinUrl: env.VITE_CS22_LINKEDIN_URL || '',
  cityState: env.VITE_CS22_CITY_STATE || '',
} as const;

export const CS22_TRACKING_CONFIG = {
  ga4MeasurementId: env.VITE_CS22_GA4_ID || '',
  metaPixelId: env.VITE_CS22_META_PIXEL_ID || '',
  crmWebhookUrl: env.VITE_CS22_CRM_WEBHOOK_URL || '',
  searchConsoleToken: env.VITE_CS22_GSC_VERIFICATION || '',
} as const;

export const CS22_IMAGES = {
  logoTransparent: '/assets/cs22-logo-transparent.png',
  heroStructure: '/src/assets/images/hero_cs22_structure_1796353308999.jpg',
  problemComplexity: '/src/assets/images/problem_digital_complexity_1796353309884.jpg',
  ecosystem3d: '/src/assets/images/ecosystem_cs22_3d_1796353310460.jpg',
  marketingShowcase: '/src/assets/images/marketing_digital_showcase_1796353310956.jpg',
  technologyDev: '/src/assets/images/technology_responsive_dev_1796353311888.jpg',
  aboutStudio: '/src/assets/images/about_cs22_studio_1796353312440.jpg',
} as const;

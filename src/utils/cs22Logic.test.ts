import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildDiagnosticWhatsAppUrl,
  buildDirectWhatsAppUrl,
  buildMarketingLeadPayload,
  buildServiceWhatsAppUrl,
  DIAGNOSTIC_NEED_OPTIONS,
  formatBrazilianPhone,
  MARKETING_ADDONS,
  MARKETING_CAPABILITIES,
  MARKETING_COMPARISON_ROWS,
  MARKETING_FAQ_ITEMS,
  MARKETING_LIMITS,
  MARKETING_METHODOLOGY,
  MARKETING_ONBOARDING_STEPS,
  MARKETING_PLANS,
  MARKETING_PROBLEMS,
  MARKETING_SERVICE_CATEGORIES,
  SEGMENT_SUGGESTIONS,
  validateDiagnosticForm,
} from './cs22Logic';

test('Marketing plans, comparison matrix, and add-ons match exact pricing and structure', () => {
  assert.equal(MARKETING_PLANS.length, 3);
  assert.equal(MARKETING_PLANS[0].name, 'Presença Digital');
  assert.equal(MARKETING_PLANS[0].monthlyPrice, 'R$ 397,00/mês');
  assert.equal(MARKETING_PLANS[0].deliverables.length, 6);

  assert.equal(MARKETING_PLANS[1].name, 'Presença + Conteúdo');
  assert.equal(MARKETING_PLANS[1].monthlyPrice, 'R$ 597,00/mês');
  assert.equal(MARKETING_PLANS[1].deliverables.length, 6);

  assert.equal(MARKETING_PLANS[2].name, 'Presença + Conteúdo + Comercial');
  assert.equal(MARKETING_PLANS[2].monthlyPrice, 'R$ 897,00/mês');
  assert.equal(MARKETING_PLANS[2].deliverables.length, 7);

  MARKETING_PLANS.forEach((plan) => {
    assert.ok(plan.recommendedProfile.length > 20);
    assert.equal(plan.practicalBenefits.length, 3);
    assert.ok(plan.limitNote.length > 20);
    assert.ok(plan.ctaLabel.length > 10);
  });

  assert.equal(MARKETING_COMPARISON_ROWS.length, 7);

  assert.equal(MARKETING_ADDONS.length, 4);
  assert.deepEqual(
    MARKETING_ADDONS.map((a) => [a.name, a.priceLabel]),
    [
      ['Captação presencial avulsa', 'R$ 220,00'],
      ['Vídeo curto avulso', 'R$ 100,00'],
      ['Gestão de tráfego pago', 'R$ 397,00/mês'],
      ['Identidade visual básica', 'R$ 597,00'],
    ],
  );
  assert.match(MARKETING_ADDONS[2].limitNote ?? '', /paga separadamente pelo cliente/i);
});

test('Marketing portfolio categories, methodology, 10-step onboarding, 7 operational rules, and FAQs match spec', () => {
  assert.equal(MARKETING_PROBLEMS.length, 4);
  assert.equal(MARKETING_CAPABILITIES.length, 7);
  assert.equal(MARKETING_METHODOLOGY.length, 4);
  assert.equal(MARKETING_SERVICE_CATEGORIES.length, 4);
  assert.deepEqual(
    MARKETING_SERVICE_CATEGORIES.map((c) => `${c.code}: ${c.name}`),
    [
      'A: Gestão de presença digital',
      'B: Produção de conteúdo',
      'C: Estratégia e campanhas',
      'D: Tráfego pago',
    ],
  );
  assert.match(
    MARKETING_SERVICE_CATEGORIES[3].explicitNote ?? '',
    /verba de anúncios é paga diretamente pelo cliente/i,
  );
  assert.equal(MARKETING_ONBOARDING_STEPS.length, 10);
  assert.equal(MARKETING_LIMITS.length, 7);
  assert.equal(MARKETING_FAQ_ITEMS.length, 6);
});

test('Site excludes ERP, CRM, Gestão Empresarial, sector bias, and ungrounded hype claims', () => {
  const serialized = JSON.stringify({
    MARKETING_PROBLEMS,
    MARKETING_CAPABILITIES,
    MARKETING_METHODOLOGY,
    MARKETING_SERVICE_CATEGORIES,
    MARKETING_PLANS,
    MARKETING_COMPARISON_ROWS,
    MARKETING_ADDONS,
    MARKETING_ONBOARDING_STEPS,
    MARKETING_LIMITS,
    MARKETING_FAQ_ITEMS,
    DIAGNOSTIC_NEED_OPTIONS,
    SEGMENT_SUGGESTIONS,
  }).toLowerCase();

  assert.equal(/\berp\b|\bcrm\b|bpo|diagnóstico empresarial|acompanhamento de gestão/.test(serialized), false);
  assert.equal(/automotiv|ve[ií]culo|concession[aá]ria|garagem/.test(serialized), false);
  assert.equal(/viraliza|faturamento garantido|vendas garantidas/.test(serialized), false);
});

test('formatBrazilianPhone masks 10 and 11 digit phone numbers cleanly', () => {
  assert.equal(formatBrazilianPhone('18991621455'), '(18) 99162-1455');
  assert.equal(formatBrazilianPhone('1836221010'), '(18) 3622-1010');
});

test('validateDiagnosticForm rejects invalid inputs and accepts complete entries', () => {
  const invalid = validateDiagnosticForm({
    name: '',
    companyName: '',
    segment: '',
    whatsapp: '123',
    need: 'marketing-diagnostico-geral',
  });
  assert.equal(invalid.isValid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.companyName);
  assert.ok(invalid.errors.segment);
  assert.ok(invalid.errors.whatsapp);

  const valid = validateDiagnosticForm({
    name: 'Mariana Costa',
    companyName: 'Grupo Horizonte',
    segment: 'Comércio e Varejo',
    whatsapp: '18991621455',
    need: 'marketing-presenca-conteudo',
  });
  assert.equal(valid.isValid, true);
  assert.deepEqual(valid.errors, {});
});

test('Marketing lead payload and contextual WhatsApp URL builders format messages accurately', () => {
  const input = {
    name: 'Mariana Costa',
    companyName: 'Grupo Horizonte',
    segment: 'Prestação de Serviços',
    whatsapp: '18991621455',
    need: 'marketing-presenca-digital' as const,
  };
  const payload = buildMarketingLeadPayload(input);
  assert.equal(payload.source, 'cs22-marketing-website');
  assert.equal(payload.company.name, 'Grupo Horizonte');
  assert.equal(payload.contact.whatsappFormatted, '(18) 99162-1455');
  assert.match(payload.interest.needLabel, /Presença Digital/);

  const waUrl = buildDiagnosticWhatsAppUrl(input);
  assert.match(waUrl, /^https:\/\/wa\.me\/5518991621455\?text=/);
  const decoded = decodeURIComponent(waUrl);
  assert.match(decoded, /Mariana Costa/);
  assert.match(decoded, /Grupo Horizonte/);
  assert.match(decoded, /Marketing e Presença Digital/);

  const serviceUrl = buildServiceWhatsAppUrl(MARKETING_PLANS[0].whatsappMessage);
  assert.match(decodeURIComponent(serviceUrl), /Presença Digital/i);

  const directUrl = buildDirectWhatsAppUrl();
  assert.match(directUrl, /^https:\/\/wa\.me\/5518991621455\?text=/);
});

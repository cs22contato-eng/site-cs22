import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildCrmLeadPayload,
  buildDiagnosticWhatsAppUrl,
  buildDirectWhatsAppUrl,
  ECOSYSTEM_PILLARS,
  FAQ_ITEMS,
  formatBrazilianPhone,
  MANAGEMENT_OFFERS,
  MARKETING_NOTES,
  MARKETING_PLANS,
  PROBLEM_SITUATIONS,
  PROCESS_STEPS,
  TECH_SERVICES,
  validateDiagnosticForm,
} from './cs22Logic';

test('problem situations, ecosystem pillars, and process steps match CS22 specification', () => {
  assert.equal(PROBLEM_SITUATIONS.length, 4);
  assert.equal(ECOSYSTEM_PILLARS.length, 4);
  assert.deepEqual(
    ECOSYSTEM_PILLARS.map((p) => p.title),
    ['Marketing', 'Relacionamento', 'Gestão', 'Tecnologia'],
  );
  assert.equal(PROCESS_STEPS.length, 4);
  assert.deepEqual(
    PROCESS_STEPS.map((s) => s.title),
    ['Diagnóstico', 'Planejamento', 'Implantação', 'Acompanhamento'],
  );
});

test('marketing plans include Start, Growth (featured), Performance, exact pricing, and disclaimers', () => {
  assert.equal(MARKETING_PLANS.length, 3);
  const start = MARKETING_PLANS.find((p) => p.id === 'start');
  const growth = MARKETING_PLANS.find((p) => p.id === 'growth');
  const performance = MARKETING_PLANS.find((p) => p.id === 'performance');

  assert.equal(start?.monthlyPrice, 'R$ 597/mês');
  assert.equal(start?.setupFee, 'Implantação: R$ 397');
  assert.equal(growth?.monthlyPrice, 'R$ 897/mês');
  assert.equal(growth?.setupFee, 'Implantação: R$ 497');
  assert.equal(growth?.featured, true);
  assert.equal(performance?.monthlyPrice, 'R$ 1.397/mês');
  assert.equal(performance?.setupFee, 'Implantação: R$ 697');
  assert.equal(MARKETING_NOTES.length, 3);
});

test('management offers include ERP, CRM, and Combo with exact pricing', () => {
  assert.equal(MANAGEMENT_OFFERS.length, 3);
  const erp = MANAGEMENT_OFFERS.find((o) => o.id === 'erp');
  const crm = MANAGEMENT_OFFERS.find((o) => o.id === 'crm');
  const combo = MANAGEMENT_OFFERS.find((o) => o.id === 'combo-gestao-crm');

  assert.equal(erp?.monthlyPrice, 'A partir de R$ 149,90/mês');
  assert.equal(erp?.pricingCondition, 'De acordo com o segmento');
  assert.equal(erp?.setupLabel, 'Implantação: R$ 297');
  assert.equal(crm?.monthlyPrice, 'R$ 179,90/mês');
  assert.equal(crm?.setupLabel, 'Implantação: R$ 397');
  assert.equal(combo?.monthlyPrice, 'A partir de R$ 299,90/mês');
  assert.equal(combo?.pricingCondition, 'De acordo com o segmento');
  assert.equal(combo?.setupLabel, 'Implantação conjunta: R$ 597');
});

test('tech services and FAQ match all required items', () => {
  assert.equal(TECH_SERVICES.length, 5);
  assert.equal(TECH_SERVICES[0].priceLabel, 'R$ 997');
  assert.equal(TECH_SERVICES[1].priceLabel, 'R$ 1.497');
  assert.equal(TECH_SERVICES[2].priceLabel, 'A partir de R$ 697');
  assert.equal(FAQ_ITEMS.length, 8);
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
    need: 'diagnostico-geral',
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
    need: 'combo-gestao-crm',
  });
  assert.equal(valid.isValid, true);
  assert.deepEqual(valid.errors, {});
});

test('CRM payload and WhatsApp URL builders format structured inquiry cleanly', () => {
  const input = {
    name: 'Mariana Costa',
    companyName: 'Grupo Horizonte',
    segment: 'Automotivo',
    whatsapp: '18991621455',
    need: 'marketing-growth' as const,
  };
  const payload = buildCrmLeadPayload(input);
  assert.equal(payload.source, 'cs22-website');
  assert.equal(payload.company.name, 'Grupo Horizonte');
  assert.equal(payload.contact.whatsappFormatted, '(18) 99162-1455');
  assert.match(payload.interest.needLabel, /Growth/);

  const waUrl = buildDiagnosticWhatsAppUrl(input);
  assert.match(waUrl, /^https:\/\/wa\.me\/5518991621455\?text=/);
  const decoded = decodeURIComponent(waUrl);
  assert.match(decoded, /Mariana Costa/);
  assert.match(decoded, /Grupo Horizonte/);
  assert.match(decoded, /Automotivo/);

  const directUrl = buildDirectWhatsAppUrl();
  assert.match(directUrl, /^https:\/\/wa\.me\/5518991621455\?text=/);
});

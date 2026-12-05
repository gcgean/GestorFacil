import { test } from 'node:test';
import assert from 'node:assert/strict';
import { resumeStage } from '../lib/diagnostic-progress';
import { requestJSON } from '../lib/client-request';
import { analyze } from '../lib/diagnostic-engine';
import { answersSchema } from '../lib/validation';
import { profile, branches, intent, painOptions, cleanAnswers, categoryFor, type Answers } from '../config/questionnaire';

const a: Answers = { city: 'Fortaleza', pain_areas: ['Custos operacionais elevados'], primary_pain: 'Custos operacionais elevados' };
for (const q of [...profile, ...branches.processes, ...intent]) if (q.options) a[q.id] = q.options[0];

test('retoma no primeiro grupo incompleto, sem repetir todo o formulário', () => {
  assert.equal(resumeStage({}), 1);
  assert.equal(resumeStage({ sector: 'Serviços', city: 'Fortaleza', staff_size: '2–5' }), 2);
  assert.equal(resumeStage({ ...a, manual_activity: '' }), 3);
  assert.equal(resumeStage({ ...a, urgency: '' }), 4);
  assert.equal(resumeStage(a), 5);
});
test('segunda área incompleta precisa ser retomada antes do contato', () => {
  assert.equal(resumeStage({ ...a, pain_areas: [...a.pain_areas as string[], 'Vendas sem retorno'], secondary_area: 'Vendas sem retorno' }), 3);
});
test('todas as novas dores são aceitas e seguem para processos', () => {
  for (const p of ['Custos operacionais elevados', 'Custos de mão de obra operacional', 'Retrabalho e processos antigos']) assert.equal(categoryFor(p), 'processes');
  assert.ok(answersSchema.safeParse({ ...a, pain_areas: painOptions }).success);
});
test('análise de custos usa fatos e não inventa economia nem corte de funcionários', () => {
  const result = analyze(cleanAnswers({ ...a, weekly_hours: 'Mais de 20', people_involved: '2–5', cost_pressure: 'Horas extras' }));
  assert.ok(result.opportunities[1].basis.includes('Mais de 20'));
  assert.ok(result.opportunities[1].description.includes('sem presumir cortes'));
  assert.ok(result.opportunities[2].description.includes('implantação, mensalidade e manutenção'));
  assert.ok(!JSON.stringify(result.opportunities).includes('R$'));
});
test('erro de rede é apresentado em português e preserva possibilidade de reenvio', async t => {
  t.mock.method(globalThis, 'fetch', async () => { throw new TypeError('Failed to fetch'); });
  await assert.rejects(requestJSON('/api/test','POST',{}), /Sem conexão.*respostas continuam/);
});
test('resposta de erro não é tratada como sucesso', async t => {
  t.mock.method(globalThis, 'fetch', async () => new Response(JSON.stringify({error:'Revise os dados.'}), {status:422}));
  await assert.rejects(requestJSON('/api/test','POST',{}), /Revise os dados/);
});
test('resposta inesperada permite tentar novamente', async t => {
  t.mock.method(globalThis, 'fetch', async () => new Response('indisponível', {status:502}));
  await assert.rejects(requestJSON('/api/test','POST',{}), /Tente novamente/);
});

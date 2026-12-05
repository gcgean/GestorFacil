import test from 'node:test';
import assert from 'node:assert/strict';
import { visibleAnswers } from '../config/presence-assessment';
import { buildPresencePlan } from '../lib/presence-plan';

test('changing eligibility removes an obsolete Maps answer and does not penalize an online-only business', () => {
  const answers = visibleAnswers({ in_person: 'online', google_profile: 'none' });
  assert.equal(answers.google_profile, undefined);

  const plan = buildPresencePlan(answers);
  const google = plan.areas.find(area => area.id === 'google');
  assert.equal(google?.status, 'Fora do escopo');
  assert.equal(plan.priorities.some(area => area.id === 'google'), false);
});

test('the action plan prioritizes actual gaps across channels and reflects changes to answers', () => {
  const answers = { offer: 'no', details: 'no', site: 'none', in_person: 'online', instagram_profile: 'starting', whatsapp_profile: 'business', whatsapp_routine: 'partly', source: 'unknown', followup: 'yes' };
  const plan = buildPresencePlan(answers);
  assert.deepEqual(plan.priorities.map(area => area.id), ['positioning', 'website', 'instagram']);
  assert.match(plan.priorities[1].action, /domínio próprio/);

  const edited = buildPresencePlan({ ...answers, site: 'current', site_contact: 'yes' });
  assert.equal(edited.priorities.some(area => area.id === 'website'), false);
  assert.equal(edited.areas.find(area => area.id === 'website')?.status, 'Bem encaminhado');
});

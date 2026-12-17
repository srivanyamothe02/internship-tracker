import { test } from 'node:test';
import assert from 'node:assert/strict';
import { validateApplication, isValidDate, escapeRegex } from '../src/validation/application.js';

const valid = { company: 'Acme', role: 'Intern', appliedOn: '2026-12-01' };

test('accepts a valid application and applies defaults', () => {
  const { data, errors } = validateApplication(valid);
  assert.deepEqual(errors, {});
  assert.equal(data.status, 'Applied');
  assert.equal(data.deadline, '');
});

test('trims text and drops unknown fields', () => {
  const { data } = validateApplication({ ...valid, company: '  Acme  ', admin: true });
  assert.equal(data.company, 'Acme');
  assert.equal('admin' in data, false);
});

test('reports missing required fields', () => {
  const { errors } = validateApplication({});
  assert.deepEqual(Object.keys(errors).sort(), ['appliedOn', 'company', 'role']);
});

test('rejects wrong types, long text and unknown status', () => {
  const { errors } = validateApplication({
    ...valid, company: { $gt: '' }, notes: 'x'.repeat(1001), status: 'Ghosted',
  });
  assert.deepEqual(Object.keys(errors).sort(), ['company', 'notes', 'status']);
});

test('rejects impossible dates', () => {
  assert.equal(isValidDate('2026-02-30'), false);
  assert.equal(isValidDate('2026-13-01'), false);
  assert.equal(isValidDate('2028-02-29'), true);
});

test('escapes regex characters in search text', () => {
  assert.ok(new RegExp(escapeRegex('C++ (Dev)')).test('C++ (Dev)'));
});

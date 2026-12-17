export const STATUSES = ['Applied', 'Assessment', 'Interview', 'Offer', 'Rejected'];

const TEXT_FIELDS = {
  company: { required: true, max: 100 },
  role: { required: true, max: 100 },
  notes: { required: false, max: 1000 },
};

// Accepts only real calendar dates in YYYY-MM-DD form (rejects 2026-02-30).
export function isValidDate(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(value);
}

// Returns { data, errors }. Unknown fields are dropped.
export function validateApplication(body) {
  const input = body && typeof body === 'object' ? body : {};
  const data = {};
  const errors = {};

  for (const [field, { required, max }] of Object.entries(TEXT_FIELDS)) {
    const value = input[field] ?? '';
    if (typeof value !== 'string') errors[field] = `${field} must be text`;
    else if (required && !value.trim()) errors[field] = `${field} is required`;
    else if (value.trim().length > max) errors[field] = `${field} must be at most ${max} characters`;
    else data[field] = value.trim();
  }

  const status = input.status ?? 'Applied';
  if (STATUSES.includes(status)) data.status = status;
  else errors.status = `status must be one of: ${STATUSES.join(', ')}`;

  if (isValidDate(input.appliedOn)) data.appliedOn = input.appliedOn;
  else errors.appliedOn = 'appliedOn must be a valid date (YYYY-MM-DD)';

  const deadline = input.deadline ?? '';
  if (deadline === '' || isValidDate(deadline)) data.deadline = deadline;
  else errors.deadline = 'deadline must be a valid date (YYYY-MM-DD)';

  return { data, errors };
}

export const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

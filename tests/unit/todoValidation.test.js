import { createRequire } from 'node:module';
import { describe, expect, it } from 'vitest';

const require = createRequire(import.meta.url);
const { ALLOWED_PRIORITIES, isAllowedPriority } = require('../../server/domain/todoValidation.cjs');

describe('isAllowedPriority', () => {
  it.each(['low', 'medium', 'high'])('accepts the documented value %s', (priority) => {
    expect(isAllowedPriority(priority)).toBe(true);
  });

  it.each(['urgent', '', 'HIGH', null, 2])('rejects unsupported value %s', (priority) => {
    expect(isAllowedPriority(priority)).toBe(false);
  });

  it('exposes the canonical priority set', () => {
    expect(ALLOWED_PRIORITIES).toEqual(['low', 'medium', 'high']);
    expect(Object.isFrozen(ALLOWED_PRIORITIES)).toBe(true);
  });
});

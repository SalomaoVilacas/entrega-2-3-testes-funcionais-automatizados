import { createRequire } from 'node:module';
import { describe, expect, it } from 'vitest';

const require = createRequire(import.meta.url);
const {
  ALLOWED_PRIORITIES,
  isAllowedPriority,
  normalizeCategory,
  normalizeCreateInput,
  normalizeTitle,
  normalizeUpdateInput,
} = require('../../server/domain/todoValidation.cjs');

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

describe('todo input normalization', () => {
  it('trims titles and categories and applies the medium priority default', () => {
    expect(normalizeCreateInput({ title: '  Planejar  ', category: '  Faculdade  ' })).toEqual({
      title: 'Planejar',
      category: 'Faculdade',
      priority: 'medium',
    });
  });

  it('accepts the maximum title and category lengths', () => {
    expect(normalizeTitle('T'.repeat(200))).toHaveLength(200);
    expect(normalizeCategory('C'.repeat(80))).toHaveLength(80);
  });

  it('rejects empty, whitespace-only, or oversized titles', () => {
    for (const title of ['', '   ']) {
      expect(() => normalizeTitle(title)).toThrow('Title is required');
    }
    expect(() => normalizeTitle('T'.repeat(201))).toThrow('at most 200');
  });

  it('trims an empty category and rejects invalid or oversized category values', () => {
    expect(normalizeCategory('   ')).toBe('');
    expect(() => normalizeCategory(4)).toThrow('Category must be a string');
    expect(() => normalizeCategory('C'.repeat(81))).toThrow('at most 80');
  });

  it('rejects non-object payloads and invalid priority values', () => {
    expect(() => normalizeCreateInput(null)).toThrow('JSON object');
    expect(() => normalizeCreateInput([])).toThrow('JSON object');
    expect(() => normalizeCreateInput({ title: 'Tarefa', priority: 'urgent' }))
      .toThrow('Priority must be low, medium, or high');
  });

  it('preserves omitted update values and normalizes boolean completion', () => {
    const existing = { title: 'Atual', completed: 0, category: 'Pessoal', priority: 'low' };
    expect(normalizeUpdateInput(existing, { completed: true })).toEqual({
      ...existing,
      completed: 1,
    });
  });

  it('rejects a blank update title and non-boolean completion values', () => {
    const existing = { title: 'Atual', completed: 0, category: '', priority: 'medium' };
    expect(() => normalizeUpdateInput(existing, { title: '   ' })).toThrow('Title is required');
    expect(() => normalizeUpdateInput(existing, { completed: 'yes' })).toThrow('Completed must be a boolean');
  });
});

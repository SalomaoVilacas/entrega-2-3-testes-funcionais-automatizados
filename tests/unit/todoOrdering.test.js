import { createRequire } from 'node:module';
import { describe, expect, it } from 'vitest';

const require = createRequire(import.meta.url);
const { validateOrderedIds } = require('../../server/domain/todoOrdering.cjs');

describe('validateOrderedIds', () => {
  it('aceita uma sequência ordenada de IDs inteiros positivos', () => {
    expect(validateOrderedIds([7, 2, 9])).toEqual([7, 2, 9]);
  });

  it('aceita uma sequência vazia', () => {
    expect(validateOrderedIds([])).toEqual([]);
  });

  it('rejeita array ausente, IDs não inteiros e IDs duplicados', () => {
    expect(() => validateOrderedIds(undefined)).toThrow('orderedIds array is required');
    expect(() => validateOrderedIds([1, '2'])).toThrow('positive integer ids');
    expect(() => validateOrderedIds([1, 0])).toThrow('positive integer ids');
    expect(() => validateOrderedIds([3, 3])).toThrow('cannot contain duplicates');
  });
});

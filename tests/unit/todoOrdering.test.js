import { createRequire } from 'node:module';
import { describe, expect, it } from 'vitest';

const require = createRequire(import.meta.url);
const { validateOrderedIds } = require('../../server/domain/todoOrdering.cjs');

describe('validateOrderedIds', () => {
  it('accepts an ordered sequence of positive integer IDs', () => {
    expect(validateOrderedIds([7, 2, 9])).toEqual([7, 2, 9]);
  });

  it('accepts an empty sequence', () => {
    expect(validateOrderedIds([])).toEqual([]);
  });

  it('rejects a missing array, non-integer IDs, and duplicate IDs', () => {
    expect(() => validateOrderedIds(undefined)).toThrow('orderedIds array is required');
    expect(() => validateOrderedIds([1, '2'])).toThrow('positive integer ids');
    expect(() => validateOrderedIds([1, 0])).toThrow('positive integer ids');
    expect(() => validateOrderedIds([3, 3])).toThrow('cannot contain duplicates');
  });
});

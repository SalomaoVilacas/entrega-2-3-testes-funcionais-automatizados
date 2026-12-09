import { createRequire } from 'node:module';
import { describe, expect, it } from 'vitest';

const require = createRequire(import.meta.url);
const { buildTodoListQuery } = require('../../server/domain/todoFiltering.cjs');

describe('buildTodoListQuery', () => {
  it('returns the stable default ordering without filters', () => {
    const query = buildTodoListQuery();
    expect(query.params).toEqual([]);
    expect(query.sql).toContain('ORDER BY sort_order ASC, created_at DESC');
    expect(query.sql).not.toContain('category = ?');
  });

  it('combines category, priority, and partial title search with parameters', () => {
    expect(buildTodoListQuery({
      category: 'Faculdade',
      priority: 'high',
      search: 'Projeto',
    })).toEqual({
      sql: 'SELECT * FROM todos WHERE 1 = 1 AND category = ? AND priority = ? AND title LIKE ? ORDER BY sort_order ASC, created_at DESC',
      params: ['Faculdade', 'high', '%Projeto%'],
    });
  });

  it('keeps SQL metacharacters in user input bound as values', () => {
    const query = buildTodoListQuery({ search: "%' OR 1=1 --" });
    expect(query.sql).not.toContain("%' OR 1=1");
    expect(query.params).toEqual(["%%' OR 1=1 --%"]);
  });
});

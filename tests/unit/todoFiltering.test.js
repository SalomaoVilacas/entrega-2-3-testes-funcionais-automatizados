import { createRequire } from 'node:module';
import { describe, expect, it } from 'vitest';

const require = createRequire(import.meta.url);
const { buildTodoListQuery } = require('../../server/domain/todoFiltering.cjs');

describe('buildTodoListQuery', () => {
  it('retorna a ordenação padrão estável sem filtros', () => {
    const query = buildTodoListQuery();
    expect(query.params).toEqual([]);
    expect(query.sql).toContain('ORDER BY sort_order ASC, created_at DESC');
    expect(query.sql).not.toContain('category = ?');
  });

  it('combina categoria, prioridade e busca parcial por título usando parâmetros', () => {
    expect(buildTodoListQuery({
      category: 'Faculdade',
      priority: 'high',
      search: 'Projeto',
    })).toEqual({
      sql: 'SELECT * FROM todos WHERE 1 = 1 AND category = ? AND priority = ? AND title LIKE ? ORDER BY sort_order ASC, created_at DESC',
      params: ['Faculdade', 'high', '%Projeto%'],
    });
  });

  it('mantém metacaracteres SQL da entrada do usuário como valores parametrizados', () => {
    const query = buildTodoListQuery({ search: "%' OR 1=1 --" });
    expect(query.sql).not.toContain("%' OR 1=1");
    expect(query.params).toEqual(["%%' OR 1=1 --%"]);
  });
});

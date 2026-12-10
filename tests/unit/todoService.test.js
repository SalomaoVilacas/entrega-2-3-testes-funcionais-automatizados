import { createRequire } from 'node:module';
import { describe, expect, it, vi } from 'vitest';

const require = createRequire(import.meta.url);
const { createTodoService } = require('../../server/services/todoService.cjs');

function makeDatabaseStub(initialTodos = []) {
  const todos = new Map(initialTodos.map((todo) => [todo.id, { ...todo }]));
  const calls = [];
  let nextId = Math.max(0, ...todos.keys()) + 1;

  const db = {
    prepare(sql) {
      return {
        all(...params) {
          calls.push({ method: 'all', sql, params });
          return [...todos.values()];
        },
        get(...params) {
          calls.push({ method: 'get', sql, params });
          if (sql.includes('COALESCE(MAX(sort_order)')) {
            return { max: Math.max(0, ...[...todos.values()].map((todo) => todo.sort_order)) };
          }
          return todos.get(Number(params[0])) || null;
        },
        run(...params) {
          calls.push({ method: 'run', sql, params });
          if (sql.startsWith('INSERT INTO todos')) {
            const [title, category, priority, sort_order] = params;
            todos.set(nextId, {
              id: nextId,
              title,
              category,
              priority,
              sort_order,
              completed: 0,
              created_at: '2026-12-09 00:00:00',
            });
            return { lastInsertRowid: nextId++ };
          }
          if (sql.startsWith('UPDATE todos SET title')) {
            const [title, completed, category, priority, id] = params;
            Object.assign(todos.get(Number(id)), { title, completed, category, priority });
          }
          if (sql.startsWith('UPDATE todos SET sort_order')) {
            const [sort_order, id] = params;
            const todo = todos.get(Number(id));
            if (todo) todo.sort_order = sort_order;
          }
          if (sql.startsWith('DELETE FROM todos')) todos.delete(Number(params[0]));
          return { changes: 1 };
        },
      };
    },
    transaction(callback) {
      return (...args) => {
        calls.push({ method: 'transaction' });
        return callback(...args);
      };
    },
  };

  return { db, calls, todos };
}

describe('createTodoService com stub SQLite', () => {
  it('cria uma tarefa normalizada com valores padrão simulados e consulta o resultado', () => {
    const { db, calls } = makeDatabaseStub();
    const service = createTodoService(db);

    const result = service.create({ title: '  Ler  ', category: ' Casa ' });

    expect(result).toMatchObject({
      id: 1,
      title: 'Ler',
      category: 'Casa',
      priority: 'medium',
      completed: 0,
      sort_order: 1,
    });
    expect(calls.map((call) => call.method)).toEqual(['get', 'run', 'get']);
  });

  it('não acessa o banco quando a validação rejeita o conteúdo enviado', () => {
    const db = { prepare: vi.fn() };
    const service = createTodoService(db);

    expect(() => service.create({ title: '  ' })).toThrow('Title is required');
    expect(db.prepare).not.toHaveBeenCalled();
  });

  it('envia os valores de busca e filtro como parâmetros SQL', () => {
    const { db, calls } = makeDatabaseStub();
    createTodoService(db).list({ category: 'Faculdade', priority: 'high', search: 'Projeto' });

    expect(calls[0]).toMatchObject({
      method: 'all',
      params: ['Faculdade', 'high', '%Projeto%'],
    });
  });

  it('atualiza campos existentes e preserva os valores omitidos', () => {
    const original = {
      id: 4, title: 'Antes', category: 'Pessoal', priority: 'low', completed: 0,
      sort_order: 2, created_at: '2026-12-09 00:00:00',
    };
    const { db } = makeDatabaseStub([original]);
    const result = createTodoService(db).update(4, { title: 'Depois', completed: true });

    expect(result).toMatchObject({
      id: 4, title: 'Depois', category: 'Pessoal', priority: 'low', completed: 1,
    });
  });

  it('retorna nulo ao atualizar ou excluir um ID inexistente', () => {
    const { db, calls } = makeDatabaseStub();
    const service = createTodoService(db);

    expect(service.update(99, { title: 'Nada' })).toBeNull();
    expect(service.remove(99)).toBeNull();
    expect(calls.filter((call) => call.method === 'run')).toHaveLength(0);
  });

  it('exclui uma tarefa existente e informa sucesso', () => {
    const { db, todos } = makeDatabaseStub([{
      id: 2, title: 'Remover', category: '', priority: 'medium', completed: 0, sort_order: 1,
    }]);

    expect(createTodoService(db).remove(2)).toEqual({ success: true });
    expect(todos.has(2)).toBe(false);
  });

  it('reordena IDs em uma transação e propaga falhas do banco', () => {
    const { db, calls, todos } = makeDatabaseStub([
      { id: 1, title: 'A', category: '', priority: 'medium', completed: 0, sort_order: 1 },
      { id: 2, title: 'B', category: '', priority: 'medium', completed: 0, sort_order: 2 },
    ]);
    const service = createTodoService(db);

    expect(service.reorder([2, 1])).toEqual({ success: true });
    expect(calls.some((call) => call.method === 'transaction')).toBe(true);
    expect(todos.get(2).sort_order).toBe(0);
    expect(todos.get(1).sort_order).toBe(1);

    const brokenDb = { prepare: () => { throw new Error('simulated SQLite failure'); } };
    expect(() => createTodoService(brokenDb).create({ title: 'Falha' }))
      .toThrow('simulated SQLite failure');
  });
});

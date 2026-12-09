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

describe('createTodoService with a SQLite stub', () => {
  it('creates a normalized todo using simulated defaults and reads it back', () => {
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

  it('does not touch the database when validation rejects a payload', () => {
    const db = { prepare: vi.fn() };
    const service = createTodoService(db);

    expect(() => service.create({ title: '  ' })).toThrow('Title is required');
    expect(db.prepare).not.toHaveBeenCalled();
  });

  it('passes all search and filter values as SQL parameters', () => {
    const { db, calls } = makeDatabaseStub();
    createTodoService(db).list({ category: 'Faculdade', priority: 'high', search: 'Projeto' });

    expect(calls[0]).toMatchObject({
      method: 'all',
      params: ['Faculdade', 'high', '%Projeto%'],
    });
  });

  it('updates existing fields and preserves omitted values', () => {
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

  it('returns null for an update or deletion of a missing ID', () => {
    const { db, calls } = makeDatabaseStub();
    const service = createTodoService(db);

    expect(service.update(99, { title: 'Nada' })).toBeNull();
    expect(service.remove(99)).toBeNull();
    expect(calls.filter((call) => call.method === 'run')).toHaveLength(0);
  });

  it('deletes a present todo and reports success', () => {
    const { db, todos } = makeDatabaseStub([{
      id: 2, title: 'Remover', category: '', priority: 'medium', completed: 0, sort_order: 1,
    }]);

    expect(createTodoService(db).remove(2)).toEqual({ success: true });
    expect(todos.has(2)).toBe(false);
  });

  it('reorders IDs in a transaction and propagates database failures', () => {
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

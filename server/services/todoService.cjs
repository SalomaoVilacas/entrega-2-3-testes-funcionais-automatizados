const { buildTodoListQuery } = require('../domain/todoFiltering.cjs');
const { normalizeCreateInput, normalizeUpdateInput } = require('../domain/todoValidation.cjs');
const { validateOrderedIds } = require('../domain/todoOrdering.cjs');

function createTodoService(db) {
  function findById(id) {
    return db.prepare('SELECT * FROM todos WHERE id = ?').get(id);
  }

  return {
    list(filters) {
      const { sql, params } = buildTodoListQuery(filters);
      return db.prepare(sql).all(...params);
    },

    create(payload) {
      const todo = normalizeCreateInput(payload);
      const currentOrder = db.prepare('SELECT COALESCE(MAX(sort_order), 0) AS max FROM todos').get();
      const sortOrder = currentOrder.max + 1;
      const inserted = db.prepare(
        'INSERT INTO todos (title, category, priority, sort_order) VALUES (?, ?, ?, ?)',
      ).run(todo.title, todo.category, todo.priority, sortOrder);
      return findById(inserted.lastInsertRowid);
    },

    update(id, payload) {
      const existing = findById(id);
      if (!existing) return null;

      const updated = normalizeUpdateInput(existing, payload);
      db.prepare(
        'UPDATE todos SET title = ?, completed = ?, category = ?, priority = ? WHERE id = ?',
      ).run(updated.title, updated.completed, updated.category, updated.priority, id);
      return findById(id);
    },

    remove(id) {
      if (!findById(id)) return null;
      db.prepare('DELETE FROM todos WHERE id = ?').run(id);
      return { success: true };
    },

    reorder(orderedIds) {
      const ids = validateOrderedIds(orderedIds);
      const updateOrder = db.prepare('UPDATE todos SET sort_order = ? WHERE id = ?');
      const transaction = db.transaction((items) => {
        items.forEach((id, index) => updateOrder.run(index, id));
      });
      transaction(ids);
      return { success: true };
    },
  };
}

module.exports = { createTodoService };

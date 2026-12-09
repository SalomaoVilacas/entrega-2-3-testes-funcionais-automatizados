function buildTodoListQuery(filters = {}) {
  const clauses = ['1 = 1'];
  const params = [];

  if (filters.category) {
    clauses.push('category = ?');
    params.push(filters.category);
  }
  if (filters.priority) {
    clauses.push('priority = ?');
    params.push(filters.priority);
  }
  if (filters.search) {
    clauses.push('title LIKE ?');
    params.push(`%${filters.search}%`);
  }

  return {
    sql: `SELECT * FROM todos WHERE ${clauses.join(' AND ')} ORDER BY sort_order ASC, created_at DESC`,
    params,
  };
}

module.exports = { buildTodoListQuery };

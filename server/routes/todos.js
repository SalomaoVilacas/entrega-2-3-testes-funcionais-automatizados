const express = require('express');
const db = require('../db');
const { createTodoService } = require('../services/todoService.cjs');

const router = express.Router();
const todos = createTodoService(db);

// GET /api/todos - list with optional filters
router.get('/', (req, res) => {
  res.json(todos.list(req.query));
});

// POST /api/todos - create
router.post('/', (req, res, next) => {
  try {
    res.status(201).json(todos.create(req.body));
  } catch (error) {
    next(error);
  }
});

// PUT /api/todos/reorder - batch update sort order
router.put('/reorder', (req, res, next) => {
  try {
    res.json(todos.reorder(req.body?.orderedIds));
  } catch (error) {
    next(error);
  }
});

// PUT /api/todos/:id - update
router.put('/:id', (req, res, next) => {
  try {
    const updated = todos.update(req.params.id, req.body);
    if (!updated) return res.status(404).json({ error: 'Todo not found' });
    res.json(updated);
  } catch (error) {
    next(error);
  }
});

// DELETE /api/todos/:id - delete
router.delete('/:id', (req, res) => {
  const result = todos.remove(req.params.id);
  if (!result) return res.status(404).json({ error: 'Todo not found' });
  res.json(result);
});

module.exports = router;

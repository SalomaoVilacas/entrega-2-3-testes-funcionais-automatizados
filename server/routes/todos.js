const express = require('express');
const db = require('../db');
const { createTodoService } = require('../services/todoService.cjs');

const router = express.Router();
const todos = createTodoService(db);

// Lista tarefas com filtros opcionais.
router.get('/', (req, res) => {
  res.json(todos.list(req.query));
});

// Cadastra uma tarefa.
router.post('/', (req, res, next) => {
  try {
    res.status(201).json(todos.create(req.body));
  } catch (error) {
    next(error);
  }
});

// Atualiza a ordem das tarefas em lote.
router.put('/reorder', (req, res, next) => {
  try {
    res.json(todos.reorder(req.body?.orderedIds));
  } catch (error) {
    next(error);
  }
});

// Atualiza uma tarefa pelo identificador.
router.put('/:id', (req, res, next) => {
  try {
    const updated = todos.update(req.params.id, req.body);
    if (!updated) return res.status(404).json({ error: 'Todo not found' });
    res.json(updated);
  } catch (error) {
    next(error);
  }
});

// Exclui uma tarefa pelo identificador.
router.delete('/:id', (req, res) => {
  const result = todos.remove(req.params.id);
  if (!result) return res.status(404).json({ error: 'Todo not found' });
  res.json(result);
});

module.exports = router;

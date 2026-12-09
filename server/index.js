const express = require('express');
const cors = require('cors');
const todosRouter = require('./routes/todos');
const { TodoValidationError } = require('./domain/todoValidation.cjs');

const app = express();
const PORT = Number(process.env.PORT || 3001);

app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', mode: process.env.NODE_ENV === 'test' ? 'test' : 'app' });
});

app.use('/api/todos', todosRouter);

app.use((error, req, res, next) => {
  if (res.headersSent) return next(error);
  if (error instanceof TodoValidationError) {
    return res.status(400).json({ error: error.message });
  }
  const status = error.status || error.statusCode || 500;
  const message = status === 400 ? 'Invalid JSON payload' : 'Internal server error';
  res.status(status).json({ error: message });
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

module.exports = app;

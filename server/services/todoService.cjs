const { isAllowedPriority } = require('../domain/todoValidation.cjs');

const MAX_TITLE_LENGTH = 200;
const MAX_CATEGORY_LENGTH = 80;
const INVALID_PRIORITY_MESSAGE = 'Priority must be low, medium, or high';

class TodoValidationError extends Error {
  constructor(message) {
    super(message);
    this.name = 'TodoValidationError';
  }
}

function requireObject(payload) {
  if (payload === null || typeof payload !== 'object' || Array.isArray(payload)) {
    throw new TodoValidationError('Request body must be a JSON object');
  }
}

function normalizeTitle(title) {
  if (typeof title !== 'string' || title.trim().length === 0) {
    throw new TodoValidationError('Title is required');
  }

  const normalized = title.trim();
  if (normalized.length > MAX_TITLE_LENGTH) {
    throw new TodoValidationError(`Title must contain at most ${MAX_TITLE_LENGTH} characters`);
  }
  return normalized;
}

function normalizeCategory(category = '') {
  if (typeof category !== 'string') {
    throw new TodoValidationError('Category must be a string');
  }

  const normalized = category.trim();
  if (normalized.length > MAX_CATEGORY_LENGTH) {
    throw new TodoValidationError(`Category must contain at most ${MAX_CATEGORY_LENGTH} characters`);
  }
  return normalized;
}

function normalizePriority(priority = 'medium') {
  if (!isAllowedPriority(priority)) {
    throw new TodoValidationError(INVALID_PRIORITY_MESSAGE);
  }
  return priority;
}

function normalizeCreateInput(payload) {
  requireObject(payload);
  return {
    title: normalizeTitle(payload.title),
    category: normalizeCategory(payload.category),
    priority: normalizePriority(payload.priority),
  };
}

function normalizeUpdateInput(existing, payload) {
  requireObject(payload);
  const completed = payload.completed === undefined
    ? existing.completed
    : typeof payload.completed === 'boolean'
      ? Number(payload.completed)
      : payload.completed;

  if (completed !== 0 && completed !== 1) {
    throw new TodoValidationError('Completed must be a boolean');
  }

  return {
    title: payload.title === undefined ? existing.title : normalizeTitle(payload.title),
    completed,
    category: payload.category === undefined ? existing.category : normalizeCategory(payload.category),
    priority: payload.priority === undefined ? existing.priority : normalizePriority(payload.priority),
  };
}

module.exports = {
  INVALID_PRIORITY_MESSAGE,
  MAX_CATEGORY_LENGTH,
  MAX_TITLE_LENGTH,
  TodoValidationError,
  normalizeCategory,
  normalizeCreateInput,
  normalizePriority,
  normalizeTitle,
  normalizeUpdateInput,
};

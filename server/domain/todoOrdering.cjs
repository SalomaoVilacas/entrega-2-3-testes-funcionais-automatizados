const { TodoValidationError } = require('./todoValidation.cjs');

function validateOrderedIds(orderedIds) {
  if (!Array.isArray(orderedIds)) {
    throw new TodoValidationError('orderedIds array is required');
  }
  if (orderedIds.some((id) => !Number.isInteger(id) || id <= 0)) {
    throw new TodoValidationError('orderedIds must contain positive integer ids');
  }
  if (new Set(orderedIds).size !== orderedIds.length) {
    throw new TodoValidationError('orderedIds cannot contain duplicates');
  }
  return orderedIds;
}

module.exports = { validateOrderedIds };

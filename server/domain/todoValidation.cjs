const ALLOWED_PRIORITIES = Object.freeze(['low', 'medium', 'high']);

function isAllowedPriority(priority) {
  return typeof priority === 'string' && ALLOWED_PRIORITIES.includes(priority);
}

module.exports = { ALLOWED_PRIORITIES, isAllowedPriority };

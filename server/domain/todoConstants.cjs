const ALLOWED_PRIORITIES = Object.freeze(['low', 'medium', 'high']);
const MAX_TITLE_LENGTH = 200;
const MAX_CATEGORY_LENGTH = 80;
const PRIORITY_ERROR = 'Priority must be low, medium, or high';

module.exports = {
  ALLOWED_PRIORITIES,
  MAX_CATEGORY_LENGTH,
  MAX_TITLE_LENGTH,
  PRIORITY_ERROR,
};

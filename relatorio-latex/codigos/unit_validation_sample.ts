const ALLOWED_PRIORITIES = new Set(['low', 'medium', 'high']);

export function isAllowedPriority(value: unknown): boolean {
  return typeof value === 'string' && ALLOWED_PRIORITIES.has(value);
}

// Examples: accepts the three canonical values and rejects "urgent".

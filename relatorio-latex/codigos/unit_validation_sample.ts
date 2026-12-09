const ALLOWED_PRIORITIES = new Set(['low', 'medium', 'high']);

export function isAllowedPriority(value: unknown): boolean {
  return typeof value === 'string' && ALLOWED_PRIORITIES.has(value);
}

// Exemplos da suíte: aceita os três valores canônicos e rejeita "urgent".

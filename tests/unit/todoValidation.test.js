import { createRequire } from 'node:module';
import { describe, expect, it } from 'vitest';

const require = createRequire(import.meta.url);
const {
  ALLOWED_PRIORITIES,
  isAllowedPriority,
  normalizeCategory,
  normalizeCreateInput,
  normalizeTitle,
  normalizeUpdateInput,
} = require('../../server/domain/todoValidation.cjs');

describe('isAllowedPriority', () => {
  it.each(['low', 'medium', 'high'])('aceita o valor documentado %s', (priority) => {
    expect(isAllowedPriority(priority)).toBe(true);
  });

  it.each(['urgent', '', 'HIGH', null, 2])('rejeita o valor não permitido %s', (priority) => {
    expect(isAllowedPriority(priority)).toBe(false);
  });

  it('expõe o conjunto canônico de prioridades', () => {
    expect(ALLOWED_PRIORITIES).toEqual(['low', 'medium', 'high']);
    expect(Object.isFrozen(ALLOWED_PRIORITIES)).toBe(true);
  });
});

describe('normalização dos dados da tarefa', () => {
  it('remove espaços externos de título e categoria e aplica prioridade média padrão', () => {
    expect(normalizeCreateInput({ title: '  Planejar  ', category: '  Faculdade  ' })).toEqual({
      title: 'Planejar',
      category: 'Faculdade',
      priority: 'medium',
    });
  });

  it('aceita os comprimentos máximos de título e categoria', () => {
    expect(normalizeTitle('T'.repeat(200))).toHaveLength(200);
    expect(normalizeCategory('C'.repeat(80))).toHaveLength(80);
  });

  it('rejeita títulos vazios, compostos por espaços ou acima do limite', () => {
    for (const title of ['', '   ']) {
      expect(() => normalizeTitle(title)).toThrow('Title is required');
    }
    expect(() => normalizeTitle('T'.repeat(201))).toThrow('at most 200');
  });

  it('normaliza categoria vazia e rejeita tipo inválido ou valor acima do limite', () => {
    expect(normalizeCategory('   ')).toBe('');
    expect(() => normalizeCategory(4)).toThrow('Category must be a string');
    expect(() => normalizeCategory('C'.repeat(81))).toThrow('at most 80');
  });

  it('rejeita conteúdos que não sejam objetos e prioridades inválidas', () => {
    expect(() => normalizeCreateInput(null)).toThrow('JSON object');
    expect(() => normalizeCreateInput([])).toThrow('JSON object');
    expect(() => normalizeCreateInput({ title: 'Tarefa', priority: 'urgent' }))
      .toThrow('Priority must be low, medium, or high');
  });

  it('preserva valores omitidos na atualização e normaliza a conclusão booleana', () => {
    const existing = { title: 'Atual', completed: 0, category: 'Pessoal', priority: 'low' };
    expect(normalizeUpdateInput(existing, { completed: true })).toEqual({
      ...existing,
      completed: 1,
    });
  });

  it('rejeita título de atualização vazio e valores de conclusão não booleanos', () => {
    const existing = { title: 'Atual', completed: 0, category: '', priority: 'medium' };
    expect(() => normalizeUpdateInput(existing, { title: '   ' })).toThrow('Title is required');
    expect(() => normalizeUpdateInput(existing, { completed: 'yes' })).toThrow('Completed must be a boolean');
  });
});

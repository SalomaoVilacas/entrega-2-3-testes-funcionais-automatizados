import { test, expect } from './fixtures';

const titleInput = (page) => page.getByPlaceholder('What needs to be done?');
const categoryInput = (page) => page.getByPlaceholder('Category');
const prioritySelect = (page) => page.getByRole('combobox', { name: 'Task priority' });
const cards = (page) => page.getByTestId('todo-item');
const titles = (page) => page.getByTestId('todo-title');

async function addTask(page, { title, category = '', priority = 'medium' }) {
  await titleInput(page).fill(title);
  if (category) await categoryInput(page).fill(category);
  await prioritySelect(page).selectOption(priority);
  await page.getByRole('button', { name: 'Add', exact: true }).click();
  const card = cards(page).filter({ hasText: title });
  await expect(card).toHaveCount(1);
  return card;
}

async function editTask(page, oldTitle, newTitle, newPriority) {
  const card = cards(page).filter({ hasText: oldTitle });
  await card.getByRole('button', { name: `Edit ${oldTitle}` }).click();
  await titleInput(page).fill(newTitle);
  if (newPriority) await prioritySelect(page).selectOption(newPriority);
  await page.getByRole('button', { name: 'Update', exact: true }).click();
  return cards(page).filter({ hasText: newTitle });
}

test('CT-001 cadastra tarefa válida pela interface', async ({ page }) => {
  await page.goto('/');
  const card = await addTask(page, {
    title: 'CT001 - Estudar testes',
    category: 'Faculdade',
    priority: 'high',
  });

  await expect(card.getByText('Faculdade', { exact: true })).toBeVisible();
  await expect(card.getByText('High', { exact: true })).toBeVisible();
});

test('CT-003 impede cadastro com título vazio ou só espaços', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Add', exact: true }).click();
  await titleInput(page).fill('   ');
  await page.getByRole('button', { name: 'Add', exact: true }).click();

  await expect(cards(page)).toHaveCount(0);
  await expect(page.getByText('No todos yet. Add one above!', { exact: true })).toBeVisible();
});

test('CT-005 edita título e prioridade preservando a tarefa', async ({ page }) => {
  await page.goto('/');
  const original = await addTask(page, {
    title: 'CT005 - Tarefa original',
    category: 'Faculdade',
    priority: 'high',
  });
  const id = await original.getAttribute('data-todo-id');

  const updated = await editTask(page, 'CT005 - Tarefa original', 'CT005 - Tarefa atualizada', 'low');
  await expect(updated).toHaveCount(1);
  await expect(updated).toHaveAttribute('data-todo-id', id);
  await expect(updated.getByText('Faculdade', { exact: true })).toBeVisible();
  await expect(updated.getByText('Low', { exact: true })).toBeVisible();
});

test('CT-006 exclui tarefa e mantém a exclusão após recarregar', async ({ page }) => {
  await page.goto('/');
  const title = 'CT006 - Remover tarefa';
  await addTask(page, { title });
  await cards(page).filter({ hasText: title }).getByRole('button', { name: `Delete ${title}` }).click();

  await expect(cards(page)).toHaveCount(0);
  await page.reload();
  await expect(page.getByText(title, { exact: true })).toHaveCount(0);
});

test('CT-007 e CT-008 conclui e reabre uma tarefa com persistência', async ({ page }) => {
  await page.goto('/');
  const title = 'CT007 - Transição de estado';
  let card = await addTask(page, { title });
  let checkbox = card.getByRole('checkbox', { name: `Complete ${title}` });

  await checkbox.check();
  await expect(checkbox).toBeChecked();
  await page.reload();
  card = cards(page).filter({ hasText: title });
  checkbox = card.getByRole('checkbox', { name: `Complete ${title}` });
  await expect(checkbox).toBeChecked();

  await checkbox.uncheck();
  await expect(checkbox).not.toBeChecked();
  await page.reload();
  await expect(cards(page).filter({ hasText: title }).getByRole('checkbox')).not.toBeChecked();
});

test('CT-009 cadastra categoria personalizada', async ({ page }) => {
  await page.goto('/');
  const card = await addTask(page, {
    title: 'CT009 - Nova categoria',
    category: 'Projetos',
    priority: 'medium',
  });

  await expect(card.getByText('Projetos', { exact: true })).toBeVisible();
});

test('CT-010 altera prioridade de High para Low em duas gravações', async ({ page }) => {
  await page.goto('/');
  const title = 'CT010 - Prioridade sequencial';
  await addTask(page, { title, priority: 'medium' });

  let card = await editTask(page, title, title, 'high');
  await expect(card.getByText('High', { exact: true })).toBeVisible();
  card = await editTask(page, title, title, 'low');
  await expect(card.getByText('Low', { exact: true })).toBeVisible();
});

test('CT-011 pesquisa título por trecho e oculta os demais', async ({ page }) => {
  await page.goto('/');
  await addTask(page, { title: 'CT011 - Projeto Alpha' });
  await addTask(page, { title: 'CT011 - Comprar alimentos' });
  await page.getByPlaceholder('Search...').fill('Projeto');

  await expect(titles(page)).toHaveText(['CT011 - Projeto Alpha']);
  await expect(page.getByText('CT011 - Comprar alimentos', { exact: true })).toHaveCount(0);
});

test('CT-012 aplica filtros simultâneos de categoria e prioridade', async ({ page }) => {
  await page.goto('/');
  await addTask(page, { title: 'CT012 - Faculdade High', category: 'CT012-Faculdade', priority: 'high' });
  await addTask(page, { title: 'CT012 - Faculdade Low', category: 'CT012-Faculdade', priority: 'low' });
  await addTask(page, { title: 'CT012 - Pessoal High', category: 'CT012-Pessoal', priority: 'high' });
  await addTask(page, { title: 'CT012 - Pessoal Low', category: 'CT012-Pessoal', priority: 'low' });

  await page.getByRole('combobox', { name: 'Category filter' }).selectOption('CT012-Faculdade');
  await page.getByRole('combobox', { name: 'Priority filter' }).selectOption('high');

  await expect(titles(page)).toHaveText(['CT012 - Faculdade High']);
});

test('CT-013 retorna lista vazia quando os filtros combinados não coincidem', async ({ page }) => {
  await page.goto('/');
  await addTask(page, { title: 'CT013 - Faculdade Low', category: 'CT013-Faculdade', priority: 'low' });
  await addTask(page, { title: 'CT013 - Pessoal High', category: 'CT013-Pessoal', priority: 'high' });

  await page.getByRole('combobox', { name: 'Category filter' }).selectOption('CT013-Faculdade');
  await page.getByRole('combobox', { name: 'Priority filter' }).selectOption('high');

  await expect(cards(page)).toHaveCount(0);
  await expect(page.getByText('No todos yet. Add one above!', { exact: true })).toBeVisible();
});

test('CT-014 reordena tarefas e preserva a ordem após recarregar a página', async ({ page }) => {
  await page.goto('/');
  await addTask(page, { title: 'CT014 - Primeira' });
  await addTask(page, { title: 'CT014 - Segunda' });
  await addTask(page, { title: 'CT014 - Terceira' });

  await cards(page).nth(2).dragTo(cards(page).nth(0));
  await expect(titles(page)).toHaveText([
    'CT014 - Terceira', 'CT014 - Primeira', 'CT014 - Segunda',
  ]);
  await page.reload();
  await expect(titles(page)).toHaveText([
    'CT014 - Terceira', 'CT014 - Primeira', 'CT014 - Segunda',
  ]);
});

test('CT-015 persiste edição de título e prioridade após recarregar a página', async ({ page }) => {
  await page.goto('/');
  const title = 'CT015 - Estado inicial';
  await addTask(page, { title, category: 'Pessoal', priority: 'medium' });
  const updated = await editTask(page, title, 'CT015 - Persistência', 'high');

  await expect(updated.getByText('High', { exact: true })).toBeVisible();
  await page.reload();
  const persisted = cards(page).filter({ hasText: 'CT015 - Persistência' });
  await expect(persisted).toHaveCount(1);
  await expect(persisted.getByText('Pessoal', { exact: true })).toBeVisible();
  await expect(persisted.getByText('High', { exact: true })).toBeVisible();
});

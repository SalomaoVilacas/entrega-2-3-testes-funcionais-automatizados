test('CT-006 exclui tarefa e mantem a exclusao apos recarregar', async ({ page, createTodo }) => {
  const title = 'CT006 - tarefa para excluir';
  await createTodo({ title });
  const task = page.getByRole('listitem').filter({ hasText: title });
  await task.getByRole('button', { name: /excluir/i }).click();
  await expect(page.getByText(title)).toHaveCount(0);
  await page.reload();
  await expect(page.getByText(title)).toHaveCount(0);
});

import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { test as base, expect } from '@playwright/test';

const root = process.cwd();
const databasePath = process.env.UI_TEST_DB_PATH || path.join(root, 'test-data', 'ui.sqlite');

export const test = base;
export { expect };

test.beforeEach(() => {
  execFileSync('python3', [path.join(root, 'scripts', 'reset-test-db.py'), databasePath], {
    cwd: root,
    stdio: 'pipe',
  });
});

test.afterEach(async ({ page }, testInfo) => {
  const outputDirectory = path.join(root, 'evidencias', 'ui');
  fs.mkdirSync(outputDirectory, { recursive: true });
  const slug = testInfo.title
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
  await page.screenshot({
    path: path.join(outputDirectory, `${slug}.png`),
    fullPage: true,
    animations: 'disabled',
  });
});

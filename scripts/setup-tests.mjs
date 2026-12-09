import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import os from 'node:os';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const python = process.env.PYTHON || 'python3';

function run(command, args, extraEnv = {}) {
  const result = spawnSync(command, args, {
    cwd: root,
    stdio: 'inherit',
    env: { ...process.env, ...extraEnv },
  });
  if (result.error) throw result.error;
  if (result.status !== 0) process.exit(result.status ?? 1);
}

run(process.execPath, [
  'node_modules/@playwright/test/cli.js',
  'install',
  ...(process.env.CI === 'true' ? ['--with-deps'] : []),
  'chromium',
], {
  PLAYWRIGHT_BROWSERS_PATH: path.join(os.tmpdir(), 'codex-playwright-browsers'),
});
run(python, ['-m', 'venv', '.venv']);
run(path.join(root, '.venv', 'bin', 'python'), [
  '-m', 'pip', 'install', '--no-cache-dir', '--disable-pip-version-check', '-r', 'tests/api/requirements.txt',
]);
console.log('Ambiente de testes pronto: Chromium e dependências Python instalados.');

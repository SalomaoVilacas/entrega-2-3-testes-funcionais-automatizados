import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const python = process.env.PYTHON || 'python3';

function run(command, args) {
  const result = spawnSync(command, args, { cwd: root, stdio: 'inherit' });
  if (result.error) throw result.error;
  if (result.status !== 0) process.exit(result.status ?? 1);
}

run(process.execPath, ['node_modules/@playwright/test/cli.js', 'install', 'chromium']);
run(python, ['-m', 'venv', '.venv']);
run(path.join(root, '.venv', 'bin', 'python'), [
  '-m', 'pip', 'install', '--disable-pip-version-check', '-r', 'tests/api/requirements.txt',
]);
console.log('Ambiente de testes pronto: Chromium e dependências Python instalados.');

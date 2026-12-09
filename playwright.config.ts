import { defineConfig } from '@playwright/test';
import path from 'node:path';

const root = process.cwd();
const testDatabase = path.join(root, 'test-data', 'ui.sqlite');
const nodeBinary = process.env.TEST_NODE_BIN || 'node';

process.env.UI_TEST_DB_PATH = testDatabase;

export default defineConfig({
  testDir: './tests/ui',
  fullyParallel: false,
  workers: 1,
  timeout: 30_000,
  reporter: [
    ['list'],
    ['html', { outputFolder: 'reports/ui/html', open: 'never' }],
    ['junit', { outputFile: 'reports/ui/junit.xml' }],
  ],
  outputDir: 'reports/ui/test-output',
  use: {
    baseURL: 'http://127.0.0.1:5173',
    headless: true,
    screenshot: 'off',
    trace: 'retain-on-failure',
  },
  webServer: [
    {
      command: `${JSON.stringify(nodeBinary)} server/index.js`,
      cwd: root,
      url: 'http://127.0.0.1:3101/api/health',
      env: { DB_PATH: testDatabase, NODE_ENV: 'test', PORT: '3101' },
      reuseExistingServer: false,
      timeout: 30_000,
      name: 'API de teste',
      stdout: 'ignore',
      stderr: 'pipe',
      gracefulShutdown: { signal: 'SIGTERM', timeout: 5000 },
    },
    {
      command: `${JSON.stringify(nodeBinary)} node_modules/vite/bin/vite.js --host 127.0.0.1 --port 5173 --strictPort`,
      cwd: path.join(root, 'client'),
      url: 'http://127.0.0.1:5173',
      env: { VITE_API_BASE_URL: 'http://127.0.0.1:3101/api/todos' },
      reuseExistingServer: false,
      timeout: 30_000,
      name: 'Frontend Vite',
      stdout: 'ignore',
      stderr: 'pipe',
      gracefulShutdown: { signal: 'SIGTERM', timeout: 5000 },
    },
  ],
});

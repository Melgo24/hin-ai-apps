import { defineConfig } from '@playwright/test';
import os from 'node:os';
import path from 'node:path';
import { randomUUID } from 'node:crypto';
export default defineConfig({
  testDir: './tests/browser', workers: 1,
  use: { baseURL: 'http://127.0.0.1:3001', headless: true, viewport: { width: 1440, height: 1000 },
    launchOptions: { executablePath: process.env.BOOTH_CHROMIUM || (process.platform === 'linux' ? '/usr/bin/chromium' : undefined), args: ['--no-sandbox'] } },
  webServer: { command: 'node dist/server/index.js', url: 'http://127.0.0.1:3001/api/state', reuseExistingServer: false,
    env: { PHOTOBOOTH_PORT: '3001', PHOTOBOOTH_DATA_DIR: process.env.BOOTH_E2E_DATA || path.join(os.tmpdir(), `photo-booth-e2e-${randomUUID()}`) } }
});

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const root = path.resolve('.');
const powershell = process.env.BOOTH_POWERSHELL || (process.platform === 'win32'
  ? path.join(process.env.SystemRoot ?? 'C:\\Windows', 'System32', 'WindowsPowerShell', 'v1.0', 'powershell.exe') : 'pwsh');
const available = spawnSync(powershell, ['-NoLogo', '-NoProfile', '-NonInteractive', '-Command', 'exit 0'], { windowsHide: true }).status === 0;
const args = ['-NoLogo', '-NoProfile', '-NonInteractive', '-ExecutionPolicy', 'Bypass', '-File'];

test('CMD launchers remain ASCII-safe under both UTF-8 and legacy Windows code pages', () => {
  for (const name of ['啟動PhotoBooth.bat', '準備程式_負責人.bat']) {
    const bytes = readFileSync(path.join(root, name));
    assert.ok(bytes.every(byte => byte < 128), `${name}: CMD bootstrap must not depend on the active Chinese code page`);
    assert.ok(!/(?<!\r)\n/.test(bytes.toString('ascii')), `${name}: use Windows CRLF`);
  }
});

test('Windows runtime discovery works without PATH, prefers portable Node, and handles spaces', { skip: !available }, () => {
  const result = spawnSync(powershell, [...args, path.join(root, 'tests', 'windows-runtime.test.ps1'), '-NodePath', process.execPath, '-ProjectRoot', root], {
    encoding: 'utf8', windowsHide: true, timeout: 30_000
  });
  assert.equal(result.status, 0, `${result.stdout}\n${result.stderr}`);
  assert.match(result.stdout, /Runtime discovery checks passed/);
});

test('missing Node exits cleanly with readable Chinese installation guidance', { skip: !available }, () => {
  const result = spawnSync(powershell, [...args, path.join(root, 'scripts', 'windows-entry.ps1'), '-Mode', 'Prepare'], {
    encoding: 'utf8', windowsHide: true, timeout: 20_000,
    env: { ...process.env, PATH: '', ProgramFiles: '', ProgramW6432: '', 'ProgramFiles(x86)': '', LOCALAPPDATA: '' }
  });
  assert.equal(result.status, 1);
  assert.match(result.stdout, /Node\.js/);
  assert.match(result.stdout, /https:\/\/nodejs\.org\/en\/download/);
  assert.match(result.stdout, /請/);
  assert.ok(!result.stdout.includes('\uFFFD'), 'Chinese output must be valid UTF-8');
  assert.equal(result.stderr.trim(), '', 'Missing Node must not emit an invalid-command stack trace');
});

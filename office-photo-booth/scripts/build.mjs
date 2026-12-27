import { spawnSync } from 'node:child_process';
import { cp, mkdir, readdir } from 'node:fs/promises';
const result = spawnSync(process.execPath, ['node_modules/typescript/bin/tsc'], { stdio: 'inherit' });
if (result.status !== 0) process.exit(result.status ?? 1);
await mkdir('dist/public', { recursive: true });
for (const name of await readdir('src/public')) {
  if (!name.endsWith('.ts')) await cp(`src/public/${name}`, `dist/public/${name}`, { recursive: true });
}
console.log('V0.2 編譯完成；所有前端資源均位於本機。');
for (const name of ['shoot.html','simple.html','shoot.css','heic-worker.cjs']) {
  await cp('src/mobile/'+name, 'dist/mobile/'+name);
}

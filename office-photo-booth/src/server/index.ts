import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createApp } from './app.js';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const port = Number(process.env.PHOTOBOOTH_PORT ?? 8080);
if (!Number.isInteger(port) || port < 1024 || port > 65535) throw new Error('PHOTOBOOTH_PORT must be 1024–65535');
const booth = await createApp(root, path.resolve(process.env.PHOTOBOOTH_DATA_DIR ?? path.join(root, 'data')));
const server = booth.app.listen(port, '0.0.0.0', () => console.log(`Office Photo Booth V0.2：http://127.0.0.1:${port}（預設 Mock Printer）`));
server.on('error', error => { console.error('無法啟動，請檢查通訊埠是否已被使用。', error.message); process.exitCode = 1; });
let stopping = false;
for (const signal of ['SIGINT', 'SIGTERM'] as const) process.on(signal, () => {
  if (stopping) return; stopping = true;
  console.log('正在停止；未完成的列印不會在重啟後自動重印。');
  booth.closeUpdates(); server.close();
  void booth.queue.idle().then(() => process.exit(0));
});

import { readdir, stat, realpath, readFile } from 'node:fs/promises';
import path from 'node:path';
import { Store, AppError, atomicJson } from '../storage/store.js';

type Target = { eventId: string; folder: string };
type ImportPhoto = (id: string, name: string, bytes: Buffer, fingerprint: string) => Promise<unknown>;
export class CameraFolder {
  target: Target | null = null;
  message = '';
  private observed = new Map<string, string>();
  private running: Promise<void> | null = null;
  private timer?: NodeJS.Timeout;
  constructor(private store: Store, private ingest: ImportPhoto, private changed: () => void) {}
  private get settingsFile() { return path.join(this.store.root, 'camera-folder.json'); }
  async start() {
    try { this.target = JSON.parse(await readFile(this.settingsFile, 'utf8')); }
    catch (e) { if ((e as NodeJS.ErrnoException).code !== 'ENOENT') throw e; }
    this.timer = setInterval(() => {
      if (!this.running && this.target) this.running = this.scan(this.target).catch(() => {
        this.report('暫時讀不到收相資料夾，會自動再試。');
      }).finally(() => { this.running = null; });
    }, 750);
    this.timer.unref();
  }
  stop() { clearInterval(this.timer); }
  async configure(eventId: string, folder: string) {
    let target: Target | null = null;
    if (folder) {
      if (!path.isAbsolute(folder)) throw new AppError(400, '請貼上收相資料夾的完整路徑。');
      try {
        folder = await realpath(folder);
        await readdir(folder);
      } catch { throw new AppError(400, '找不到或無法讀取這個資料夾，請檢查路徑。'); }
      const relative = path.relative(await realpath(this.store.root), folder);
      if (!relative.startsWith('..' + path.sep) && relative !== '..' && !path.isAbsolute(relative)
          && folder !== path.join(this.store.eventDir(eventId), 'inbox_camera'))
        throw new AppError(400, '請選相機收相資料夾，避免重新匯入工作站的成品。');
      target = { eventId, folder };
    }
    await atomicJson(this.settingsFile, target);
    this.target = target;
    this.observed.clear();
    this.message = '';
    this.changed();
  }
  async refreshPool(eventId: string) {
    const target = this.target;
    if (!target || target.eventId !== eventId)
      throw new AppError(409, '請先為這個活動啟用 A7 III 自動收相。');

    // Snapshot imported IDs first so photos arriving during this read stay in the pool.
    const event = await this.store.read(eventId);
    const candidates = event.photos.filter(photo => photo.fingerprint?.startsWith(
      '[' + JSON.stringify(target.folder) + ','
    ));
    const present = new Set<string>();
    try {
      const entries = await readdir(target.folder, { withFileTypes: true });
      for (const entry of entries) {
        if (!entry.isFile() || !/\.jpe?g$/i.test(entry.name)) continue;
        const info = await stat(path.join(target.folder, entry.name));
        present.add(JSON.stringify([target.folder, entry.name, info.size, info.mtimeMs]));
      }
    } catch {
      throw new AppError(409, '未能完整讀取收相資料夾。請檢查路徑，再撳重新整理。');
    }
    const visibility = new Map(candidates.map(photo => [photo.id, present.has(photo.fingerprint!)]));
    let hidden = 0;
    await this.store.update(eventId, saved => {
      if (this.target !== target) throw new AppError(409, '收相設定已更改，請再撳重新整理。');
      for (const photo of saved.photos) {
        const visible = visibility.get(photo.id);
        if (visible === undefined) continue;
        if (!visible && !photo.hiddenFromPool) { photo.hiddenFromPool = true; hidden++; }
        if (visible) delete photo.hiddenFromPool;
      }
    });
    this.changed();
    return { hidden };
  }
  private report(message: string) {
    if (message !== this.message) { this.message = message; this.changed(); }
  }
  private async scan(target: Target) {
    const entries = await readdir(target.folder, { withFileTypes: true });
    const imported = new Set((await this.store.read(target.eventId)).photos.map(p => p.fingerprint));
    const current = new Map<string, string>();
    let message = '';
    for (const entry of entries.sort((a,b) => a.name.localeCompare(b.name))) {
      if (this.target !== target) return;
      if (!entry.isFile() || !/\.jpe?g$/i.test(entry.name)) continue;
      const file = path.join(target.folder, entry.name);
      try {
        const before = await stat(file);
        const signature = JSON.stringify([target.folder, entry.name, before.size, before.mtimeMs]);
        current.set(file, signature);
        if (imported.has(signature) || this.observed.get(file) !== signature) continue;
        if (before.size > 25 * 1024 * 1024) { message = entry.name + ' 超過 25 MB。'; continue; }
        const bytes = await readFile(file);
        const after = await stat(file);
        if (after.size !== before.size || after.mtimeMs !== before.mtimeMs) continue;
        if (bytes[0] !== 255 || bytes[1] !== 216) { message = entry.name + ' 未能辨認為 JPEG。'; continue; }
        if (this.target !== target) return;
        await this.ingest(target.eventId, entry.name, bytes, signature);
      } catch { message = '暫未能匯入 ' + entry.name + '，會自動再試。'; }
    }
    if (this.target === target) { this.observed = current; this.report(message); }
  }
}

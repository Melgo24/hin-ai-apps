import { randomUUID } from 'node:crypto';
import { mkdir, readFile, writeFile, rename, rm, readdir, open, lstat } from 'node:fs/promises';
import path from 'node:path';
import type { BoothEvent, Config } from './types.js';

export class AppError extends Error {
  constructor(public status: number, message: string) { super(message); }
}
export function validId(value: unknown): string {
  if (typeof value !== 'string' || !/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/.test(value))
    throw new AppError(404, '找不到這個項目。');
  return value;
}
export async function atomicJson(file: string, value: unknown) {
  await mkdir(path.dirname(file), { recursive: true });
  const temp = `${file}.${randomUUID()}.tmp`;
  try {
    const handle = await open(temp, 'wx', 0o600);
    try { await handle.writeFile(JSON.stringify(value, null, 2)); await handle.sync(); }
    finally { await handle.close(); }
    await rename(temp, file);
  } finally { await rm(temp, { force: true }); }
}

export class Store {
  private locks = new Map<string, Promise<unknown>>();
  constructor(public readonly root: string) {}
  eventDir(id: string) { return path.join(this.root, 'events', validId(id)); }
  async init() {
    await mkdir(path.join(this.root, 'events'), { recursive: true });
    // A power loss may leave our own unfinished JSON staging files. Never read them as records.
    for (const entry of await readdir(this.root)) {
      if (/^config\.json\.[0-9a-f-]+\.tmp$/.test(entry)) await rm(path.join(this.root, entry), { force: true });
    }
    try { await this.config(); } catch (e) {
      if ((e as NodeJS.ErrnoException).code !== 'ENOENT') throw e;
      await atomicJson(path.join(this.root, 'config.json'), { printerMode: 'mock', printerName: '' });
    }
  }
  private async locked<T>(id: string, fn: () => Promise<T>): Promise<T> {
    const prior = this.locks.get(id) ?? Promise.resolve();
    const next = prior.catch(() => {}).then(fn);
    this.locks.set(id, next);
    try { return await next; } finally { if (this.locks.get(id) === next) this.locks.delete(id); }
  }
  async config(): Promise<Config> {
    return JSON.parse(await readFile(path.join(this.root, 'config.json'), 'utf8'));
  }
  async setConfig(value: Config) {
    return this.locked('config', () => atomicJson(path.join(this.root, 'config.json'), value));
  }
  async read(id: string): Promise<BoothEvent> {
    try {
      const event: BoothEvent = JSON.parse(await readFile(path.join(this.eventDir(id), 'event.json'), 'utf8'));
      event.photos.forEach((photo, index) => { photo.ticket ??= index + 1; });
      return event;
    }
    catch (e) {
      if ((e as NodeJS.ErrnoException).code === 'ENOENT') throw new AppError(404, '找不到這個活動。');
      throw e;
    }
  }
  async update(id: string, fn: (event: BoothEvent) => void): Promise<BoothEvent> {
    return this.locked(id, async () => {
      const event = await this.read(id); fn(event);
      await atomicJson(path.join(this.eventDir(id), 'event.json'), event);
      return event;
    });
  }
  async list(): Promise<BoothEvent[]> {
    const entries = await readdir(path.join(this.root, 'events'), { withFileTypes: true });
    const events: BoothEvent[] = [];
    for (const entry of entries) {
      if (!entry.isDirectory() || !/^[0-9a-f-]{36}$/.test(entry.name)) continue;
      try { events.push(await this.read(entry.name)); } catch (e) { if (!(e instanceof AppError && e.status === 404)) throw e; }
    }
    return events.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }
  async create(name: string, frames: Record<string, Buffer>, layouts: unknown): Promise<BoothEvent> {
    const id = randomUUID(); const dir = this.eventDir(id);
    const event: BoothEvent = {
      id, name, createdAt: new Date().toISOString(),
      frames: { landscape: !!frames.landscape, portrait: !!frames.portrait }, photos: [], jobs: []
    };
    try {
      for (const folder of ['raw', 'framed', 'thumbs', 'frames', 'inbox_camera', 'print_jobs'])
        await mkdir(path.join(dir, folder), { recursive: true });
      for (const orientation of ['landscape', 'portrait']) {
        if (frames[orientation]) await writeFile(path.join(dir, 'frames', `frame-${orientation}.png`), frames[orientation], { mode: 0o600 });
      }
      await atomicJson(path.join(dir, 'frames', 'layout.json'), layouts);
      await atomicJson(path.join(dir, 'event.json'), event);
      return event;
    } catch (e) { await rm(dir, { recursive: true, force: true }); throw e; }
  }
  async recoverPrints() {
    for (const event of await this.list()) {
      if (event.jobs.some(j => j.status === 'queued' || j.status === 'printing'))
        await this.update(event.id, e => {
          for (const job of e.jobs) if (job.status === 'queued' || job.status === 'printing') {
            job.status = 'interrupted'; job.error = '程式曾中斷。請先檢查實際出紙，避免重複列印。';
          }
        });
      // These copies are immutable snapshots used only while printing; never keep orphan image files.
      const dir = path.join(this.eventDir(event.id), 'print_jobs');
      await mkdir(dir, { recursive: true });
      for (const file of await readdir(dir)) {
        if ((await lstat(path.join(dir, file))).isFile()) await rm(path.join(dir, file), { force: true });
      }
    }
  }
}

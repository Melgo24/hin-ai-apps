import { randomUUID } from 'node:crypto';
import { writeFile, rm } from 'node:fs/promises';
import path from 'node:path';
import { Store, AppError } from '../storage/store.js';
import type { Config, Orientation, PrintJob } from '../storage/types.js';
import type { PrintAdapter } from './adapter.js';
interface Pending { eventId: string; job: PrintJob; file: string }
export class PrintQueue {
  private pending: Pending[] = [];
  private running = false;
  held = false;
  private waiters: (() => void)[] = [];
  constructor(private store: Store, private adapters: Record<Config['printerMode'], PrintAdapter>, private changed: () => void = () => {}) {}
  async enqueue(eventId: string, photoId: string | null, kind: PrintJob['kind'], orientation: Orientation, image: Buffer, config: Config, sheetName?:string, original?:PrintJob) {
    if (this.held) throw new AppError(409, '列印已暫停。請先檢查出紙及印表機狀態，再解除暫停。');
    const job: PrintJob = {
      id: randomUUID(), sheetName, photoId, kind, orientation, printer: config.printerName,
      mode: config.printerMode, status: 'queued', createdAt: new Date().toISOString()
    };
    const file = path.join(this.store.eventDir(eventId), 'print_jobs', `${job.id}.jpg`);
    await writeFile(file, image, { flag: 'wx', mode: 0o600 });
    try { await this.store.update(eventId, event => {
      const photo = event.photos.find(p => p.id === photoId);
      if (photo) { job.ticket = photo.ticket; job.composition=original?.composition??photo.composition; job.unit = original?.unit??photo.unit ?? ''; }
      event.jobs.push(job);
    }); }
    catch (e) { await rm(file, { force: true }); throw e; }
    this.pending.push({ eventId, job, file }); this.changed();
    void this.drain(); return job;
  }
  private async drain() {
    if (this.running || this.held) return;
    this.running = true;
    try {
      while (this.pending.length && !this.held) {
        const current = this.pending.shift()!;
        try {
          await this.store.update(current.eventId, e => { e.jobs.find(j => j.id === current.job.id)!.status = 'printing'; });
          this.changed();
          await this.adapters[current.job.mode].print(current.file, current.job);
          await this.store.update(current.eventId, e => {
            const job = e.jobs.find(j => j.id === current.job.id)!;
            job.status = 'submitted'; job.completedAt = new Date().toISOString();
          });
        } catch (e) {
          this.held = true;
          console.error('列印工作未能確認完成：', e instanceof Error ? e.message : e);
          await this.store.update(current.eventId, event => {
            const job = event.jobs.find(j => j.id === current.job.id)!;
            job.status = 'failed';
            job.error = '未能確認出紙；請檢查缺紙、色帶、USB 及 Windows 列印佇列。程式不會自動重印。';
          });
        } finally { await rm(current.file, { force: true }); this.changed(); }
      }
    } finally { this.running = false; this.waiters.splice(0).forEach(done => done()); }
  }
  resume() { this.held = false; void this.drain(); this.changed(); }
  get busy() { return this.running || this.pending.length > 0; }
  async idle() {
    if (!this.running) return;
    await new Promise<void>(resolve => this.waiters.push(resolve));
  }
}

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, rm, readdir, readFile, access, writeFile } from 'node:fs/promises';
import { randomUUID } from 'node:crypto';
import os from 'node:os';
import path from 'node:path';
import { Store, validId } from '../src/storage/store.js';
import { PrintQueue } from '../src/printing/queue.js';
import { WindowsPrinter, MockPrinter } from '../src/printing/adapter.js';
import { singleLayout } from '../src/imaging/layout.js';
import { phonePhoto } from './fixtures.js';
const mock = { printerMode: 'mock' as const, printerName: '' };
async function setup(t: { after: (fn: () => Promise<void>) => void }) {
  const dir = await mkdtemp(path.join(os.tmpdir(), 'booth-test-')); t.after(() => rm(dir, { recursive: true, force: true }));
  const store = new Store(dir); await store.init();
  const event = await store.create('測試活動', {}, [singleLayout('landscape', false), singleLayout('portrait', false)]);
  return { dir, store, event };
}
test('concurrent atomic event updates do not lose records or leave temp files', async t => {
  const { store, event } = await setup(t);
  await Promise.all(Array.from({ length: 30 }, (_, i) => store.update(event.id, e => { e.name += `|${i}`; })));
  const saved = await store.read(event.id); assert.equal(saved.name.split('|').length, 31);
  assert.ok(!(await readdir(store.eventDir(event.id))).some(f => f.endsWith('.tmp')));
  const previous = await readFile(path.join(store.eventDir(event.id), 'event.json'), 'utf8');
  await assert.rejects(store.update(event.id, () => { throw new Error('simulated mutation failure'); }));
  assert.equal(await readFile(path.join(store.eventDir(event.id), 'event.json'), 'utf8'), previous);
  assert.throws(() => validId('../secrets'));
});
test('queue serializes jobs, preserves immutable image snapshots, removes snapshots when done', async t => {
  const { store, event } = await setup(t); const order: string[] = []; const calls: Buffer[] = []; let active = 0; let max = 0;
  const adapter = { async print(file: string, job: { id: string }) {
    active++; max = Math.max(max, active); order.push(job.id); calls.push(await readFile(file));
    await new Promise(resolve => setTimeout(resolve, 15)); active--;
  } };
  const queue = new PrintQueue(store, { mock: adapter, windows: adapter });
  const input = await phonePhoto(); const ids: string[] = [];
  for (let i = 0; i < 4; i++) ids.push((await queue.enqueue(event.id, null, 'calibration', 'landscape', input, mock)).id);
  await queue.idle(); assert.equal(max, 1); assert.deepEqual(order, ids); assert.ok(calls.every(c => c.equals(input)));
  assert.ok((await store.read(event.id)).jobs.every(j => j.status === 'submitted'));
  assert.deepEqual(await readdir(path.join(store.eventDir(event.id), 'print_jobs')), []);
});
test('printer error holds subsequent jobs until operator explicitly resumes, failed job is not retried', async t => {
  const { store, event } = await setup(t); let attempts = 0;
  let rejectFirst!: (error: Error) => void;
  const first = new Promise<void>((_resolve, reject) => { rejectFirst = reject; });
  const adapter = { async print() { attempts++; if (attempts === 1) await first; } };
  const queue = new PrintQueue(store, { mock: adapter, windows: adapter }); const input = await phonePhoto();
  await queue.enqueue(event.id, null, 'calibration', 'landscape', input, mock);
  await queue.enqueue(event.id, null, 'calibration', 'landscape', input, mock);
  rejectFirst(new Error('paper out')); await queue.idle();
  assert.equal(queue.held, true); assert.equal(attempts, 1);
  assert.deepEqual((await store.read(event.id)).jobs.map(j => j.status), ['failed', 'queued']);
  await assert.rejects(queue.enqueue(event.id, null, 'calibration', 'landscape', input, mock), /暫停/);
  queue.resume(); await queue.idle(); assert.equal(attempts, 2);
  assert.deepEqual((await store.read(event.id)).jobs.map(j => j.status), ['failed', 'submitted']);
});
test('restart marks pending prints interrupted and never silently reprints', async t => {
  const { store, event } = await setup(t); const input = await phonePhoto();
  const job = { id: randomUUID(), photoId: null, kind: 'calibration' as const, orientation: 'landscape' as const,
    printer: '', mode: 'mock' as const, status: 'printing' as const, createdAt: new Date().toISOString() };
  await writeFile(path.join(store.eventDir(event.id), 'print_jobs', `${job.id}.jpg`), input);
  await store.update(event.id, e => { e.jobs.push(job, { ...job, id: randomUUID(), status: 'queued' }); });
  await store.recoverPrints();
  assert.ok((await store.read(event.id)).jobs.every(j => j.status === 'interrupted'));
  await assert.rejects(access(path.join(store.eventDir(event.id), 'print_jobs', `${job.id}.jpg`)));
});
test('mock writes only a local receipt, Windows adapter refuses non-Windows', async t => {
  const { store, event } = await setup(t);
  const queue = new PrintQueue(store, { mock: new MockPrinter(), windows: new WindowsPrinter('/not-used') });
  const job = await queue.enqueue(event.id, null, 'calibration', 'portrait', await phonePhoto(), mock);
  await queue.idle();
  const receipt = JSON.parse(await readFile(path.join(store.eventDir(event.id), `mock-${job.id}.json`), 'utf8'));
  assert.equal(receipt.jobId, job.id); assert.equal(receipt.mode, 'mock'); assert.equal(receipt.orientation, 'portrait');
  if (process.platform !== 'win32') await assert.rejects(new WindowsPrinter('').print('x', job), /Windows/);
});

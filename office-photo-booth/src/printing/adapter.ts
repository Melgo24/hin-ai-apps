import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import path from 'node:path';
import { atomicJson, AppError } from '../storage/store.js';
import type { PrintJob } from '../storage/types.js';
const exec = promisify(execFile);
export interface PrintAdapter { print(file: string, job: PrintJob): Promise<void> }
export class MockPrinter implements PrintAdapter {
  async print(file: string, job: PrintJob) {
    // A receipt, never a second image copy. Both live inside this event's directory.
    await atomicJson(path.join(path.dirname(file), '..', `mock-${job.id}.json`), {
      jobId: job.id, mode: 'mock', orientation: job.orientation, submittedAt: new Date().toISOString()
    });
  }
}
export class WindowsPrinter implements PrintAdapter {
  constructor(private projectRoot: string) {}
  async print(file: string, job: PrintJob) {
    if (process.platform !== 'win32') throw new AppError(400, '實機列印只適用於 Windows；請先選用 Mock Printer。');
    await exec('powershell.exe', [
      '-NoLogo', '-NoProfile', '-NonInteractive', '-ExecutionPolicy', 'Bypass',
      '-File', path.join(this.projectRoot, 'scripts', 'print-photo.ps1'),
      '-ImagePath', path.resolve(file), '-PrinterName', job.printer,
      '-Orientation', job.orientation
    ], { timeout: 240_000, windowsHide: true, maxBuffer: 256 * 1024 });
  }
}
export async function listPrinters(projectRoot: string): Promise<string[]> {
  if (process.platform !== 'win32') return [];
  const { stdout } = await exec('powershell.exe', [
    '-NoLogo', '-NoProfile', '-NonInteractive', '-ExecutionPolicy', 'Bypass',
    '-File', path.join(projectRoot, 'scripts', 'list-printers.ps1')
  ], { windowsHide: true, timeout: 15_000 });
  const result = JSON.parse(stdout.replace(/^\uFEFF/, '').trim() || '[]');
  return Array.isArray(result) ? result : [result];
}

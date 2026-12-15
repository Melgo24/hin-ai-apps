export type Orientation = 'landscape' | 'portrait';
export interface Crop { x: number; y: number; zoom: number }
export interface Slot { index: number; x: number; y: number; width: number; height: number; fit: 'cover' }
export interface Layout {
  id: string; name: string; orientation: Orientation;
  canvasWidth: number; canvasHeight: number; safeMarginPx: number;
  framePng: string | null; slots: Slot[];
}
export interface Photo {
  id: string; name: string; width: number; height: number; createdAt: string;
  staff?: string; captureOrientation?: Orientation;
  ticket?: number; unit?: string; fingerprint?: string; hiddenFromPool?: boolean;
  composition?: { sheet?:string; orientation: Orientation; frame: boolean; crop: Crop; revision: string };
}
export interface PrintJob {
  sheetName?:string; confirmedAt?:string; composition?:Photo['composition'];
  id: string; photoId: string | null; kind: 'photo' | 'calibration';
  orientation: Orientation; printer: string; mode: 'mock' | 'windows';
  ticket?: number; unit?: string;
  status: 'queued' | 'printing' | 'submitted' | 'failed' | 'interrupted';
  createdAt: string; completedAt?: string; error?: string;
}
export interface BoothEvent {
  id: string; name: string; createdAt: string;
  frames: Record<Orientation, boolean>; photos: Photo[]; jobs: PrintJob[];
}
export interface Config { printerMode: 'mock' | 'windows'; printerName: string }

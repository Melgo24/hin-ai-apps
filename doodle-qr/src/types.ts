export type LookMode = 'doodle' | 'icons';

export type InkId = 'black' | 'blue' | 'red' | 'green' | 'purple';

export interface InkTheme {
  id: InkId;
  label: string;
  labelZh: string;
  ink: string;
  desk: string;
  tint: string;
  secondary: string;
}

export interface DoodleAsset {
  id: string;
  name: string;
  /** Paths drawn in primary ink color, in local 0..100 viewBox coordinates */
  strokePaths: string[];
  /** Optional fill paths drawn in pastel --tint in icons mode, in 0..100 viewBox */
  tintPaths?: string[];
  /** Optional filled ink accents (e.g. eyes, dots) in 0..100 viewBox */
  fillPaths?: string[];
  /** Whether this icon is specially designed to frame a 5x5 QR alignment pattern */
  alignmentFrame?: boolean;
}

export interface CustomDoodle {
  id: string;
  name: string;
  kind: 'strokes' | 'image';
  /** Normalized SVG paths for 'strokes' kind */
  paths?: string[];
  /** Square viewBox string e.g. '0 0 100 100' */
  viewBox: string;
  /** Monochrome alpha-mask PNG data URL for 'image' kind */
  imageDataUrl?: string;
  /** Raw monochrome mask width/height for recoloring */
  enabled: boolean;
  pinned: boolean;
  createdAt: number;
}

export interface PlacedDoodle {
  id: string;
  name: string;
  /** Position and size in QR module coordinates */
  x: number;
  y: number;
  width: number;
  height: number;
  rotation?: number;
  isCustom?: boolean;
  isAlignmentFrame?: boolean;
  /** Source asset for built-in doodles */
  asset?: DoodleAsset;
  /** Source asset for custom doodles */
  custom?: CustomDoodle;
}

export interface PlacedMessage {
  text: string;
  x: number;
  y: number;
  width: number;
  height: number;
  isCjk: boolean;
}

export type ModuleRole =
  | 'finder'
  | 'separator'
  | 'timing'
  | 'alignment'
  | 'format'
  | 'version'
  | 'darkModule'
  | 'data';

export interface QrMatrix {
  version: number;
  size: number;
  modules: boolean[][];
  roles: ModuleRole[][];
  alignmentCenters: Array<{ row: number; col: number }>;
}

export type EncodeResult =
  | { ok: true; matrix: QrMatrix }
  | { ok: false; reason: 'empty' | 'too-long'; byteLength: number; maxBytes: number };

export type QrLayoutResult =
  | {
      ok: true;
      link: string;
      look: LookMode;
      seed: number;
      matrix: QrMatrix;
      quietZone: number;
      /** Boolean mask matching matrix.size: true means data module is cleared for artwork/text */
      clearedMask: boolean[][];
      placedDoodles: PlacedDoodle[];
      placedMessage: PlacedMessage | null;
      truncatedMessage: string | null;
      verified: boolean;
    }
  | {
      ok: false;
      reason: 'empty' | 'too-long';
      byteLength: number;
      maxBytes: number;
    };

export type QrStatus = 'idle' | 'generating' | 'scans' | 'empty' | 'too-long';

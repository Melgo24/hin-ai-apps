import type { CustomDoodle } from '../types';

const STORAGE_KEY = 'doodle-qr:custom-doodles:v1';

function isValidCustomDoodle(item: unknown): item is CustomDoodle {
  if (!item || typeof item !== 'object') return false;
  const d = item as Record<string, unknown>;
  if (typeof d.id !== 'string' || typeof d.name !== 'string') return false;
  if (d.kind !== 'strokes' && d.kind !== 'image') return false;
  if (typeof d.viewBox !== 'string') return false;
  if (typeof d.enabled !== 'boolean' || typeof d.pinned !== 'boolean') return false;
  if (typeof d.createdAt !== 'number' || !Number.isFinite(d.createdAt)) return false;
  if (d.kind === 'strokes') {
    return Array.isArray(d.paths) && d.paths.every((p) => typeof p === 'string');
  }
  return typeof d.imageDataUrl === 'string' && /^data:image\/png;base64,[A-Za-z0-9+/=]+$/.test(d.imageDataUrl);
}

export function loadCustomDoodles(): CustomDoodle[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isValidCustomDoodle);
  } catch {
    return [];
  }
}

export function saveCustomDoodles(items: CustomDoodle[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // QuotaExceededError or private browsing: keep in-memory state working
  }
}

export function exportCustomDoodlesJson(items: CustomDoodle[]): string {
  return JSON.stringify(
    {
      version: 1,
      app: 'doodle-qr',
      exportedAt: new Date().toISOString(),
      items,
    },
    null,
    2,
  );
}

export function importCustomDoodlesJson(
  jsonText: string,
): { ok: true; items: CustomDoodle[] } | { ok: false; error: string } {
  try {
    const parsed: unknown = JSON.parse(jsonText);
    const list = Array.isArray(parsed)
      ? parsed
      : parsed && typeof parsed === 'object' && Array.isArray((parsed as { items?: unknown }).items)
        ? (parsed as { items: unknown[] }).items
        : null;
    if (!list) {
      return { ok: false, error: 'JSON 格式不正確（缺少圖案清單）。' };
    }
    const valid = list.filter(isValidCustomDoodle);
    if (list.length > 0 && valid.length === 0) {
      return { ok: false, error: '檔案入面搵唔到有效嘅自訂圖案資料。' };
    }
    return { ok: true, items: valid };
  } catch {
    return { ok: false, error: '無法解析 JSON 檔案，請確認檔案冇損毀。' };
  }
}

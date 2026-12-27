import type { Layout, Orientation } from '../storage/types.js';
import { AppError } from '../storage/store.js';
export function singleLayout(orientation: Orientation, hasFrame: boolean): Layout {
  const [width, height] = orientation === 'landscape' ? [1800, 1200] : [1200, 1800];
  return {
    id: `single-${orientation}-4r`, name: orientation === 'landscape' ? '單張橫向 4R' : '單張直向 4R',
    orientation, canvasWidth: width!, canvasHeight: height!, safeMarginPx: 60,
    framePng: hasFrame ? `frame-${orientation}.png` : null,
    slots: [{ index: 0, x: 0, y: 0, width: width!, height: height!, fit: 'cover' }]
  };
}
export function validateLayout(layout: Layout): Layout {
  if (!layout || !['landscape', 'portrait'].includes(layout.orientation) ||
      !Number.isInteger(layout.canvasWidth) || !Number.isInteger(layout.canvasHeight) ||
      layout.canvasWidth < 1 || layout.canvasHeight < 1 || layout.canvasWidth * layout.canvasHeight > 10_000_000 ||
      !Array.isArray(layout.slots) || !layout.slots.length || layout.slots.length > 16 ||
      !Number.isInteger(layout.safeMarginPx) || layout.safeMarginPx < 0 ||
      layout.safeMarginPx * 2 >= Math.min(layout.canvasWidth, layout.canvasHeight) ||
      (layout.framePng !== null && !/^frame-(landscape|portrait)\.png$/.test(layout.framePng)))
    throw new AppError(400, '版型資料無效。');
  const indexes = new Set<number>();
  for (const slot of layout.slots) {
    if (!slot || ![slot.index, slot.x, slot.y, slot.width, slot.height].every(Number.isInteger) ||
        slot.index < 0 || indexes.has(slot.index) || slot.fit !== 'cover' || slot.x < 0 || slot.y < 0 ||
        slot.width < 1 || slot.height < 1 || slot.x + slot.width > layout.canvasWidth || slot.y + slot.height > layout.canvasHeight)
      throw new AppError(400, '版型相片位置無效。');
    indexes.add(slot.index);
  }
  return layout;
}

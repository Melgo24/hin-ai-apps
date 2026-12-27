import sharp from 'sharp';
export async function phonePhoto() {
  return sharp(Buffer.from('<svg width="1200" height="900" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="900" fill="#ed735f"/><rect x="400" width="400" height="900" fill="#75b98a"/><rect x="800" width="400" height="900" fill="#6c9bce"/><circle cx="600" cy="420" r="200" fill="#f4dfb8"/><path d="M410 900 Q600 300 790 900" fill="#245849"/></svg>')).jpeg().toBuffer();
}
export async function frame(width: number, height: number) {
  return sharp(Buffer.from(`<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg"><path d="M0 0H${width}V${height}H0Z M70 70V${height - 70}H${width - 70}V70Z" fill="#176951" fill-rule="evenodd"/><rect x="0" y="${height - 140}" width="${width}" height="140" fill="#176951"/></svg>`)).png().toBuffer();
}

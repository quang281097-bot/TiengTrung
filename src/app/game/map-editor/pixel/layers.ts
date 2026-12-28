import { atlas, width, height, type Asset } from './atlas';

export const source = '/game/dodo-city-v2.jpg';
const plate = '/game/map-editor/pixel-ground.png';
export const storageKey = 'dodo:city-pixel-home:v1';
export type Layer = { id: string; asset: string; x: number; y: number; scale: number; hidden: boolean };
export const assets = new Map(atlas.map(a => [a.id, a]));
export const original: Layer[] = atlas.map(({ id, x, y }) => ({ id, asset: id, x, y, scale: 1, hidden: false }));
export const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));
export const title = (l: Layer) => assets.get(l.asset)!.title;
export function bounds(l: Layer) {
  const a = assets.get(l.asset)!;
  return { x: l.x, y: l.y, w: Math.round(a.w * l.scale), h: Math.round(a.h * l.scale) };
}
export function box(list: Layer[]) {
  const all = list.map(bounds);
  const x = Math.min(...all.map(a => a.x)), y = Math.min(...all.map(a => a.y));
  const w = Math.max(...all.map(a => a.x + a.w)) - x, h = Math.max(...all.map(a => a.y + a.h)) - y;
  return { x, y, w, h };
}
export function translate(list: Layer[], ids: Set<string>, dx: number, dy: number) {
  const { x, y, w, h } = box(list.filter(l => ids.has(l.id)));
  const mx = clamp(Math.round(dx), -x, width - w - x);
  const my = clamp(Math.round(dy), -y, height - h - y);
  return list.map(l => ids.has(l.id) ? { ...l, x: l.x + mx, y: l.y + my } : l);
}
export function resize(l: Layer, scale: number) {
  const before = bounds(l);
  const { w, h } = bounds({ ...l, scale });
  return { ...l, scale, x: clamp(l.x + Math.round((before.w - w) / 2), 0, width - w),
    y: clamp(l.y + before.h - h, 0, height - h) };
}

export function serialize(layers: Layer[]) {
  return JSON.stringify({ format: 'city-pixel-home', version: 1, width, height, layers });
}
export function parse(text: string): Layer[] {
  const data = JSON.parse(text);
  if (data?.format !== 'city-pixel-home' || data.version !== 1 || data.width !== width || data.height !== height
    || !Array.isArray(data.layers) || data.layers.length > 1000) throw new Error('Sai định dạng');
  const seen = new Set<string>();
  return data.layers.map(({ id, asset, x, y, scale, hidden }: Layer) => {
    const l = { id, asset, x, y, scale, hidden };
    if (typeof id !== 'string' || !/^[a-zA-Z0-9_-]{1,80}$/.test(id) || seen.has(id) || !assets.has(asset)
      || !Number.isInteger(x) || !Number.isInteger(y) || x < 0 || y < 0 || !Number.isFinite(scale)
      || scale < .25 || scale > 2 || typeof hidden !== 'boolean'
      || x + bounds(l).w > width || y + bounds(l).h > height) throw new Error('Lớp không hợp lệ');
    seen.add(id);
    return l;
  });
}

function surface(w: number, h: number) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}
function sprite(atlasImage: HTMLImageElement, a: Asset) {
  const canvas = surface(a.w, a.h);
  const ctx = canvas.getContext('2d')!;
  ctx.translate(-a.sourceX, -a.sourceY);
  if (a.mask) ctx.clip(new Path2D(a.mask));
  ctx.drawImage(atlasImage, 0, 0);
  for (const [sx, sy, sw, sh, dx, dy, dw, dh] of a.patches ?? []) {
    ctx.drawImage(atlasImage, sx, sy, sw, sh, dx, dy, dw ?? sw, dh ?? sh);
  }
  const bitmap = ctx.getImageData(0, 0, a.w, a.h);
  const pixels = bitmap.data;
  // The thin bars have irregular spacing. Retain the dark metal and remove
  // pavement and foliage between bars using the source colours.
  if (a.metal) {
    for (let i = 0; i < pixels.length; i += 4) {
      const light = Math.max(pixels[i], pixels[i+1], pixels[i+2]);
      const green = pixels[i+1] - pixels[i+2];
      pixels[i+3] = clamp(Math.min((146 - light) * 5, (36 - green) * 10), 0, 255);
    }
    ctx.putImageData(bitmap, 0, 0);
  }
  return { canvas, url: canvas.toDataURL(), hit: (x: number, y: number) => pixels[(y * a.w + x) * 4 + 3] > 40 };
}
export async function loadArt() {
  const [image, background] = await Promise.all([source, plate].map(async src => {
    const img = new Image();
    img.src = src;
    await img.decode();
    return img;
  }));
  if (image.naturalWidth !== width || image.naturalHeight !== height) throw new Error('Sai kích thước');
  const ground = surface(width, height);
  ground.getContext('2d')!.drawImage(background, 0, 0, width, height);
  return { ground, sprites: new Map(atlas.map(a => [a.id, sprite(image, a)])) };
}
export type Art = Awaited<ReturnType<typeof loadArt>>;
export function hit(art: Art, list: Layer[], x: number, y: number) {
  for (let i = list.length - 1; i >= 0; i--) {
    const l = list[i];
    if (l.hidden || x < l.x || y < l.y) continue;
    const { w, h } = bounds(l);
    if (x >= l.x + w || y >= l.y + h) continue;
    const s = art.sprites.get(l.asset)!;
    if (s.hit(Math.floor((x - l.x) * s.canvas.width / w), Math.floor((y - l.y) * s.canvas.height / h))) return l;
  }
}
export function draw(canvas: HTMLCanvasElement, art: Art, list: Layer[]) {
  const c = canvas.getContext('2d')!;
  c.imageSmoothingEnabled = false;
  c.drawImage(art.ground, 0, 0);
  for (const l of list) {
    if (l.hidden) continue;
    const { x, y, w, h } = bounds(l);
    c.drawImage(art.sprites.get(l.asset)!.canvas, x, y, w, h);
  }
}
export function save(blob: Blob, filename: string) {
  const a = document.createElement('a');
  a.download = filename;
  a.href = URL.createObjectURL(blob);
  a.click();
  window.setTimeout(() => URL.revokeObjectURL(a.href), 30000);
}

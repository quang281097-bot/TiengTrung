import { isRoad, plants, plantScale, roads, tile, within, type Ground, type Plant, type Point, type Tree, type World } from './map';

type Ctx = CanvasRenderingContext2D;
export type Sprites = Record<Plant, HTMLImageElement>;
const textures = new Map<Ground, HTMLCanvasElement>();

// Repeat a small deterministic texture so the palette, brush, and PNG use identical art.
function texture(kind: Ground) {
  const cached = textures.get(kind);
  if (cached) return cached;
  const canvas = document.createElement('canvas');
  const side = tile * 8;
  canvas.width = canvas.height = side;
  const c = canvas.getContext('2d')!;
  let state = 123;
  function random(n: number) {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return Math.floor(state / 4294967296 * n);
  }
  function rect(x: number, y: number, w: number, h: number, color: string) {
    c.fillStyle = color;
    c.fillRect(x, y, w, h);
  }
  if (isRoad(kind)) {
    const [joint, top, face, shade] = {
      sand: ['#e2ae6d','#ffe2a3','#f6ca86','#eeba74'],
      stone: ['#979288','#f7efda','#d5cebb','#b6b2a7'],
      brick: ['#ac6445','#ffbc87','#eb9464','#d57a50'],
    }[kind];
    rect(0, 0, side, side, joint);
    const w = kind === 'sand' ? 32 : kind === 'brick' ? 16 : 32;
    const h = kind === 'brick' ? 8 : 16;
    for (let y = 0; y < side; y += h) for (let x = -((y / h) % 2) * w / 2; x < side; x += w) {
      if (kind === 'sand') {
        rect(x, y, w, h, face);
        rect(x, y, w, h, random(2) ? '#fff5bc1a' : '#d88c4212');
        rect(x + 1, y, w - 2, 1, '#d792412e');
      } else {
        rect(x + 1, y, w - 1, h - 1, shade);
        rect(x + 1, y, w - 1, h - 3, face);
        rect(x + 2, y, w - 3, 1, top);
        rect(x + 1, y, w - 1, h - 1, random(2) ? '#fff6bd25' : '#67341211');
      }
    }
    for (let i = 0; i < 510; i++) {
      rect(random(side), random(side), 2 + random(4), 2, random(2) ? top + '80' : shade + '88');
    }
  } else {
    const dark = kind === 'meadow';
    rect(0, 0, side, side, dark ? '#82bf58' : '#a9da69');
    for (let i = 0; i < 2800; i++) {
      rect(random(side), random(side), 2 + random(6), 2 + random(3), random(2) ? '#638d2412' : '#fff68520');
    }
    for (let i = 0; i < (dark ? 62 : 34); i++) {
      const x = random(side - 12), y = random(side - 9);
      const ink = dark ? '#559746' : '#81bd53';
      rect(x, y + 2, 3, 2, ink);
      rect(x + 2, y + 4, 2, 2, ink);
      rect(x + 5, y, 2, 5, ink);
      rect(x + 8, y + 3, 3, 2, ink);
      rect(x + 4, y + 6, 4, 2, '#e6f77888');
    }
    if (kind === 'bloom') for (let i = 0; i < 64; i++) {
      const x = i % 8 * tile + 4 + random(14), y = Math.floor(i / 8) * tile + 5 + random(12);
      const petal = ['#fffbea','#fffde3','#ffaf99','#fff192'][random(4)];
      rect(x - 2, y + 3, 10, 4, '#69b347');
      rect(x + 1, y - 3, 4, 10, petal);
      rect(x - 2, y, 10, 4, petal);
      rect(x + 1, y, 4, 4, '#ffb530');
      rect(x + 8, y + 8, 4, 4, '#fff9c9');
    }
  }
  textures.set(kind, canvas);
  return canvas;
}

export function swatch(canvas: HTMLCanvasElement, kind: Ground) {
  const c = canvas.getContext('2d')!;
  c.drawImage(texture(kind), 0, 0, canvas.width, canvas.height, 0, 0, canvas.width, canvas.height);
}

// Follow the perimeter of each connected patch clockwise, with the painted
// cells on the right. Interior holes run in reverse. A right turn at a shared
// vertex keeps two diagonally touching patches separate.
function shape(m: World, indices: number[], match: (g: Ground) => boolean) {
  const path = new Path2D();
  const stride = m.cols + 1;
  const steps = [1, stride, -1, -stride];
  const edges = new Set<number>();
  const has = (x: number, y: number) => within(m, { x, y }) && match(m.cells[y * m.cols + x]);
  for (const i of indices) {
    const x = i % m.cols, y = Math.floor(i / m.cols);
    const v = y * stride + x;
    if (!has(x, y - 1)) edges.add(v * 4);
    if (!has(x + 1, y)) edges.add((v + 1) * 4 + 1);
    if (!has(x, y + 1)) edges.add((v + stride + 1) * 4 + 2);
    if (!has(x - 1, y)) edges.add((v + stride) * 4 + 3);
  }
  const px = (v: number) => v % stride * tile;
  const py = (v: number) => Math.floor(v / stride) * tile;
  for (const start of edges) {
    let edge = start;
    const points: number[] = [];
    do {
      edges.delete(edge);
      const direction = edge % 4;
      const end = Math.floor(edge / 4) + steps[direction];
      points.push(end);
      const right = end * 4 + (direction + 1) % 4;
      const straight = end * 4 + direction;
      if (edges.has(right) || right === start) edge = right;
      else if (edges.has(straight) || straight === start) edge = straight;
      else edge = end * 4 + (direction + 3) % 4;
    } while (edges.has(edge));
    // Round from one edge midpoint to the next, including inside corners.
    const last = points[points.length - 1];
    path.moveTo((px(last) + px(points[0])) / 2, (py(last) + py(points[0])) / 2);
    points.forEach((v, i) => {
      const next = points[(i + 1) % points.length];
      path.quadraticCurveTo(px(v), py(v), (px(v) + px(next)) / 2, (py(v) + py(next)) / 2);
    });
    path.closePath();
  }
  return path;
}

export function terrain(c: Ctx, map: World) {
  const paths: number[] = [], deep: number[] = [];
  const pattern = (g: Ground) => c.createPattern(texture(g), 'repeat')!;
  c.fillStyle = pattern('grass');
  c.fillRect(0, 0, map.cols * tile, map.rows * tile);
  c.fillStyle = pattern('bloom');
  map.cells.forEach((id, i) => {
    if (isRoad(id)) paths.push(i);
    else if (id === 'meadow') deep.push(i);
    else if (id === 'bloom') c.fillRect(i % map.cols * tile, Math.floor(i / map.cols) * tile, tile, tile);
  });
  if (deep.length) {
    c.fillStyle = pattern('meadow');
    c.fill(shape(map, deep, g => g === 'meadow'));
  }
  if (!paths.length) return;
  const edge = shape(map, paths, isRoad);
  c.save();
  c.lineCap = 'round';
  c.lineWidth = 8;
  c.strokeStyle = '#5688319c';
  c.stroke(edge);
  c.clip(edge);
  for (const id of Object.keys(roads) as (keyof typeof roads)[]) {
    c.fillStyle = pattern(id);
    for (const i of paths) {
      if (map.cells[i] !== id) continue;
      c.fillRect(i % map.cols * tile - 1, Math.floor(i / map.cols) * tile - 1, tile + 2, tile + 2);
    }
  }
  c.lineWidth = 9;
  c.strokeStyle = '#b78152';
  c.stroke(edge);
  c.lineWidth = 7;
  c.strokeStyle = '#ffe0a3';
  c.stroke(edge);
  c.restore();
  c.lineCap = 'round';
  c.lineWidth = 2;
  c.strokeStyle = '#927037';
  c.stroke(edge);
}

export function treeBounds(t: Tree) {
  const factor = tile * plantScale(t.size);
  const w = plants[t.kind].width * factor, h = plants[t.kind].height * factor;
  return { w, h, left: (t.x + .5) * tile - w / 2, top: (t.y + .85) * tile - h };
}
export function drawTree(c: Ctx, t: Tree, sprites: Sprites) {
  const { w, h, left, top } = treeBounds(t);
  c.fillStyle = '#355c2861';
  c.beginPath();
  c.ellipse(left + w * .56, top + h * .94, w * .43, h * .104, 0, 0, Math.PI * 2);
  c.fill();
  c.drawImage(sprites[t.kind], left, top, w, h);
}

export function byDepth(a: Tree, b: Tree) {
  return a.y - b.y || a.x - b.x;
}

export function hitTree(m: World, point: Point) {
  let result: Tree | undefined;
  for (const t of m.trees) {
    const { w, h, left, top } = treeBounds(t);
    const x = (point.x * tile - left) / w, y = (point.y * tile - top) / h;
    if (x < 0 || y < 0 || x > 1 || y > 1 || (y > .82 && Math.abs(x - .5) > .29)) continue;
    if (!result || byDepth(t, result) > 0) result = t;
  }
  return result;
}

export async function loadSprites(): Promise<Sprites> {
  const entries = await Promise.all(Object.keys(plants).map(async id => {
    const img = new Image();
    img.src = '/game/map-editor/' + id + '.png';
    await img.decode();
    return [id, img] as const;
  }));
  return Object.fromEntries(entries) as Sprites;
}

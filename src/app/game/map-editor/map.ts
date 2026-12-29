export const tile = 32;
export const minSide = 8;
export const maxSide = 128;
export const landscape = { cols: 96, rows: 64 };
export const portraitSize = { cols: landscape.rows, rows: landscape.cols };
export const plants = {
  oak: { name: 'Sồi', width: 3.45, height: 3.5 },
  cypress: { name: 'Bách', width: 1.78, height: 4.1 },
  peach: { name: 'Anh đào', width: 3.35, height: 3.35 },
  apple: { name: 'Táo', width: 3.18, height: 3.27 },
  bush: { name: 'Bụi cây', width: 1.82, height: 1.35 },
  flowers: { name: 'Khóm hoa', width: 1.35, height: 1 },
};
export const roads = { sand: 'Đường đất', stone: 'Đá lát', brick: 'Gạch đỏ' };
export const grasses = { grass: 'Cỏ non', meadow: 'Cỏ đậm', bloom: 'Cỏ hoa' };
export type Ground = keyof typeof grasses | keyof typeof roads;
export type Plant = keyof typeof plants;
export type Material = Ground | Plant;
export type Point = { x: number; y: number };
export type Tree = Point & { kind: Plant; size: number };
export type World = { version: 1; cols: number; rows: number; cells: Ground[]; trees: Tree[] };
export const isPlant = (id: string): id is Plant => Object.hasOwn(plants, id);
export const isRoad = (id: string): id is keyof typeof roads => Object.hasOwn(roads, id);
export const clamp = (n: number, min: number, max: number) => Math.max(min, Math.min(n, max));
export const plantScale = (size: number) => 0.55 + size * 0.15;
export const within = (m: World, p: Point) => p.x >= 0 && p.y >= 0 && p.x < m.cols && p.y < m.rows;
export const copyWorld = (m: World): World => ({ ...m, cells: m.cells.slice(), trees: m.trees.slice() });
export function emptyWorld(cols: number, rows: number): World {
  return { version: 1, cols, rows, cells: Array(cols * rows).fill('grass'), trees: [] };
}

function integer(n: unknown, low: number, high: number): n is number {
  return typeof n === 'number' && Number.isInteger(n) && n >= low && n <= high;
}

// Keep each cell and plant intact. Any odd extra row or column goes at the far edge.
export function expandWorld(m: World, cols: number, rows: number): World {
  if (!integer(cols, m.cols, maxSide) || !integer(rows, m.rows, maxSide)) {
    throw new RangeError('Kích thước mở rộng không hợp lệ');
  }
  const dx = Math.floor((cols - m.cols) / 2), dy = Math.floor((rows - m.rows) / 2);
  const next = emptyWorld(cols, rows);
  for (let y = 0; y < m.rows; y++) {
    const offset = (y + dy) * cols + dx;
    for (let x = 0; x < m.cols; x++) next.cells[offset + x] = m.cells[y * m.cols + x];
  }
  next.trees = m.trees.map(t => ({ ...t, x: t.x + dx, y: t.y + dy }));
  return next;
}

// Reconstruct the supported fields only. Imported files use the same format as local drafts.
export function readWorld(raw: string): World {
  const m = JSON.parse(raw);
  if (!m || m.version !== 1 || !integer(m.cols, minSide, maxSide) || !integer(m.rows, minSide, maxSide)
    || !Array.isArray(m.cells) || m.cells.length !== m.cols * m.rows
    || !m.cells.every((id: unknown) => typeof id === 'string' && (isRoad(id) || Object.hasOwn(grasses, id)))
    || !Array.isArray(m.trees) || m.trees.length > m.cells.length) throw new Error('Bản đồ không hợp lệ');
  const map = emptyWorld(m.cols, m.rows);
  map.cells = m.cells;
  const used = new Set<number>();
  for (const t of m.trees) {
    if (!t || typeof t.kind !== 'string' || !isPlant(t.kind) || !integer(t.size, 1, 5)
      || !integer(t.x, 0, map.cols - 1) || !integer(t.y, 0, map.rows - 1)
      || used.has(t.y * map.cols + t.x)) throw new Error('Cây không hợp lệ');
    used.add(t.y * map.cols + t.x);
    map.trees.push({ x: t.x, y: t.y, kind: t.kind, size: t.size });
  }
  return map;
}

// Interpolate even when a fast pointer skips cells. Bridge diagonal gaps in narrow roads.
export function trace(a: Point, b: Point, visit: (p: Point) => void, connect = false) {
  const dx = b.x - a.x, dy = b.y - a.y;
  const steps = Math.max(Math.abs(dx), Math.abs(dy), 1);
  let last = a;
  for (let i = 1; i <= steps; i++) {
    const p = { x: Math.round(a.x + dx * i / steps), y: Math.round(a.y + dy * i / steps) };
    if (connect && p.x !== last.x && p.y !== last.y) visit({ x: p.x, y: last.y });
    visit(p);
    last = p;
  }
}

export function paint(m: World, pos: Point, kind: Ground, size: number) {
  const start = Math.floor((size - 1) / 2);
  for (let y = pos.y - start; y < pos.y - start + size; y++) {
    for (let x = pos.x - start; x < pos.x - start + size; x++) {
      if (within(m, { x, y })) m.cells[y * m.cols + x] = kind;
    }
  }
}

export function place(m: World, tree: Tree) {
  if (!within(m, tree)) return;
  const i = m.trees.findIndex(t => t.x === tree.x && t.y === tree.y);
  if (i === -1) m.trees.push(tree);
  else m.trees[i] = tree;
}

// A buildable street plan. Each path is ordinary editable ground, including the plaza.
export function roadPlan96(): World {
  const m = emptyWorld(96, 96);
  // Half-open rectangles keep the centre lines between cells on an even grid.
  function pave(x: number, y: number, w: number, h: number, material: Ground = 'sand') {
    for (let row = y; row < y + h; row++) {
      m.cells.fill(material, row * m.cols + x, row * m.cols + x + w);
    }
  }
  // North gate, market street, café street, and the south gate.
  pave(46, 0, 4, 66);
  pave(0, 24, 96, 4);
  pave(16, 50, 64, 4);
  pave(46, 84, 4, 12);

  // Return lanes around the two middle blocks, with rounded southern corners.
  for (const x of [9, 84]) pave(x, 26, 3, 20);
  for (let k = 0; k < 8; k++) {
    const outer = Math.round(Math.sqrt(64 - (k + .5) ** 2));
    const inner = Math.round(Math.sqrt(Math.max(0, 16 - (k + .5) ** 2)));
    pave(17 - outer, 46 + k, outer - inner, 1);
    pave(79 + inner, 46 + k, outer - inner, 1);
  }

  // A short path and a paved threshold at each of the four northern lots.
  for (const x of [24, 72]) {
    for (const y of [19, 45]) {
      pave(x - 2, y, 4, 5);
      pave(x - 4, y, 8, 2, 'stone');
      pave(x - 2, y, 4, 1, 'brick');
    }
  }

  // The two sides of the promenade meet at the entrance to the fifth lot.
  for (let y = 63; y < 88; y++) {
    const dy = Math.max(0, 70 - y, y - 80);
    const outer = Math.round(Math.sqrt(8 ** 2 - dy ** 2));
    const inner = Math.round(Math.sqrt(Math.max(0, 4 ** 2 - dy ** 2)));
    if (inner) {
      pave(34 - outer, y, outer - inner, 1);
      pave(62 + inner, y, outer - inner, 1);
    } else {
      pave(34 - outer, y, 28 + outer * 2, 1);
    }
  }
  pave(43, 82, 10, 2, 'stone');
  pave(46, 82, 4, 1, 'brick');

  // The plaza and main crossing share a stone edge and a terracotta inlay.
  for (const [cy, radius] of [[52, 10], [26, 5]]) {
    for (let y = cy - radius; y < cy + radius; y++) {
      for (let x = 48 - radius; x < 48 + radius; x++) {
        const dx = Math.abs(x + .5 - 48), dy = Math.abs(y + .5 - cy);
        const d = Math.hypot(dx, dy);
        if (d > radius) continue;
        const edge = radius - d;
        const diamond = dx + dy;
        let kind: Ground = 'sand';
        if (edge < 1.1) kind = 'stone';
        else if (radius === 10 && edge < 2.1) kind = 'brick';
        else if (diamond === Math.round(radius / 2)) kind = 'stone';
        else if (diamond <= radius / 4) kind = 'brick';
        pave(x, y, 1, 1, kind);
      }
    }
  }
  return m;
}

export function starter(portrait = false): World {
  const { cols, rows } = portrait ? portraitSize : landscape;
  const m = emptyWorld(cols, rows);
  const column = (x: number) => Math.round(x * (cols - 1) / 47);
  const row = (y: number) => Math.round(y * (rows - 1) / 31);
  // Keep the walkways narrow relative to the five larger plots.
  function line(x: number, y: number, u: number, v: number) {
    const start = { x: column(x), y: row(y) };
    trace(start, { x: column(u), y: row(v) }, p => paint(m, p, 'sand', 3));
    paint(m, start, 'sand', 3);
  }
  const loop = 22;
  line(23, 0, 23, loop);
  line(0, 9, 47, 9);
  for (const x of [11, 35]) {
    line(x, 7, x, 9);
    line(x, 16, x, 18);
  }
  line(11, 18, 35, 18);
  const cx = column(23), cy = row(18);
  for (let x = -6; x <= 6; x++) for (let y = -6; y <= 6; y++) {
    if (Math.hypot(x, y) <= 6.2) paint(m, { x: cx + x, y: cy + y }, 'sand', 1);
  }
  line(14, loop, 32, loop);
  line(14, loop, 14, 28);
  line(32, loop, 32, 28);
  line(14, 28, 32, 28);
  line(23, 28, 23, 31);

  let seed = 1281;
  function roll() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  }
  for (let y = 0; y < m.rows; y++) for (let x = 0; x < m.cols; x++) {
    const d = Math.min(x, y, m.cols - x - 1, m.rows - y - 1);
    const i = y * m.cols + x;
    if (m.cells[i] === 'sand') continue;
    if (d < 1.6 + Math.sin(x * .57 + y * .63) * .95) m.cells[i] = 'meadow';
    else if (roll() < .075) m.cells[i] = 'bloom';
  }
  function add(x: number, y: number, kind: Plant, size = 3) {
    if (m.cells[y * cols + x] !== 'sand') place(m, { x, y, kind, size });
  }
  const forest: Plant[] = ['oak', 'oak', 'cypress', 'bush', 'oak', 'apple'];
  function wild(x: number, y: number) {
    add(x, y, forest[Math.floor(roll() * forest.length)], 2 + Math.floor(roll() * 4));
  }
  for (let x = 0; x < cols; x += 2) {
    if (Math.abs(x - cx) <= 4) continue;
    wild(x, 1 + Math.floor(roll() * 3));
    wild(x + 1, rows - 1 - Math.floor(roll() * 2));
  }
  for (let y = 3; y < rows; y += 2) {
    if (y >= row(9) - 2 && y <= row(9) + 4) continue;
    wild(Math.floor(roll() * 4), y);
    wild(cols - 1 - Math.floor(roll() * 4), y);
  }
  for (const [u, v] of [[5,6],[18,4],[29,5],[42,6],[6,16],[17,14],[31,15],[42,16],[6,24],[9,28],[38,25],[43,27]]) {
    const x = column(u), y = row(v);
    wild(x - 2, y);
    add(x, y, 'oak', 4);
    add(x + 1, y + 1, 'bush', 2);
    add(x - 1, y + 1, 'flowers');
  }
  for (const [u,v] of [[8,4],[41,5],[18,15],[29,15],[10,24],[37,26]]) add(column(u),row(v),'peach',4);
  for (const [u,v] of [[20,7],[27,7],[5,20],[42,20],[12,27],[35,27]]) {
    add(column(u),row(v),'cypress',3);
    add(column(u) + 1,row(v),'flowers',3);
  }
  return m;
}

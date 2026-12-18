export type Point = { x: number; y: number };
export const mapSize = { width: 1536, height: 1024 };
export type Rect = [number, number, number, number];
export const distance = (a: Point, b: Point) => Math.hypot(a.x - b.x, a.y - b.y);
export const clamp = (x: number, low: number, high: number) => Math.min(high, Math.max(low, x));

export function walkableArea(
  bounds: { width: number; height: number }, paths: Rect[], cell = 8, turnAssist?: (p: Point) => number,
) {
  const onPath = ({ x, y }: Point) => paths.some(([l, t, r, b]) => x >= l && x <= r && y >= t && y <= b);
  function pavement(p: Point) {
    if (onPath(p)) return p;
    let best: Point = { x: paths[0][0], y: paths[0][1] };
    for (const [l, t, r, b] of paths) {
      const q = { x: clamp(p.x, l, r), y: clamp(p.y, t, b) };
      if (distance(p, q) < distance(p, best)) best = q;
    }
    return best;
  }

  // Walk along one axis if a diagonal input hits the edge of a sidewalk.
  function slide(p: Point, dx: number, dy: number): Point {
    const q = { x: p.x + dx, y: p.y + dy };
    if (onPath(q)) return q;
    if (dx && onPath({ x: q.x, y: p.y })) return { x: q.x, y: p.y };
    if (dy && onPath({ x: p.x, y: q.y })) return { x: p.x, y: q.y };
    // At a narrow turn, steer a slightly mistimed key press towards the opening.
    // Approach the corner one normal step at a time, never snap through the wall.
    const reach = turnAssist?.(p) ?? 18;
    let offset = Infinity;
    for (const [l, t, r, b] of paths) {
      if (dx ? q.x < l || q.x > r : q.y < t || q.y > b) continue;
      const delta = dx ? clamp(p.y, t, b) - p.y : clamp(p.x, l, r) - p.x;
      if (Math.abs(delta) > reach || Math.abs(delta) >= Math.abs(offset)) continue;
      // Ignore openings separated by a wall, even if they are within steering range.
      const corner = dx ? { x: p.x, y: p.y + delta } : { x: p.x + delta, y: p.y };
      if (visible(p, corner)) offset = delta;
    }
    if (!Number.isFinite(offset)) return p;
    const step = Math.hypot(dx, dy);
    const shift = clamp(offset, -step, step);
    const side = dx ? { x: p.x, y: p.y + shift } : { x: p.x + shift, y: p.y };
    return onPath(side) ? side : p;
  }

  const columns = bounds.width / cell;
  const size = columns * (bounds.height / cell);
  const point = (id: number) => ({ x: (id % columns) * cell, y: Math.floor(id / columns) * cell });
  let grid: Uint8Array | undefined;
  // Rasterize only the walkable rectangles. Each cell caches the edges that lie
  // entirely inside a rectangle. At seams we still check the union below.
  const floor = 1, right = 2, down = 4;
  function makeGrid() {
    const cells = new Uint8Array(size);
    for (const [l, t, r, b] of paths) {
      for (let y = Math.ceil(t / cell); y * cell <= b; y++) {
        for (let x = Math.ceil(l / cell); x * cell <= r; x++) {
          cells[y * columns + x] |= floor | ((x + 1) * cell <= r ? right : 0) | ((y + 1) * cell <= b ? down : 0);
        }
      }
    }
    return cells;
  }
  function closest(p: Point, walkable: Uint8Array) {
    const base = Math.round(p.y / cell) * columns + Math.round(p.x / cell);
    let best = -1;
    for (const y of [-columns, 0, columns])
      for (const x of [-1, 0, 1]) {
        const id = base + x + y;
        if (walkable[id] && (best < 0 || distance(point(id), p) < distance(point(best), p))) best = id;
      }
    return best;
  }
  // Clip a segment to each walkable rectangle. Their union must cover the whole
  // segment, including narrow corners that sampling every few pixels can miss.
  function visible(a: Point, b: Point) {
    const dx = b.x - a.x,
      dy = b.y - a.y;
    const spans: [number, number][] = [];
    for (const [l, t, r, bottom] of paths) {
      if (!dx && (a.x < l || a.x > r)) continue;
      if (!dy && (a.y < t || a.y > bottom)) continue;
      const start = Math.max(
        0,
        dx ? ((dx > 0 ? l : r) - a.x) / dx : 0,
        dy ? ((dy > 0 ? t : bottom) - a.y) / dy : 0,
      );
      const end = Math.min(
        1,
        dx ? ((dx > 0 ? r : l) - a.x) / dx : 1,
        dy ? ((dy > 0 ? bottom : t) - a.y) / dy : 1,
      );
      if (start <= end) spans.push([start, end]);
    }
    let covered = 0;
    for (const [start, end] of spans.sort((a, b) => a[0] - b[0])) {
      if (start > covered) return false;
      covered = Math.max(covered, end);
      if (covered === 1) return true;
    }
    return false;
  }

  // Smooth the grid path so the avatar can walk diagonally.
  function routeTo(start: Point, destination: Point): Point[] {
    const goal = pavement(destination);
    if (visible(start, goal)) return [goal];
    const walkable = (grid ??= makeGrid());
    const from = closest(start, walkable),
      to = closest(goal, walkable);
    if (from < 0 || to < 0) return [];
    const prev = new Int32Array(size).fill(-1);
    const queue = [from];
    prev[from] = from;
    for (let i = 0; i < queue.length && prev[to] === -1; i++) {
      const id = queue[i];
      for (const n of [id - 1, id + 1, id - columns, id + columns]) {
        if (!walkable[n] || prev[n] !== -1) continue;
        const startCell = Math.min(n, id);
        const direction = Math.abs(id - n) === 1 ? right : down;
        if ((walkable[startCell] & direction) || visible(point(id), point(n))) {
          walkable[startCell] |= direction;
          prev[n] = id;
          queue.push(n);
        }
      }
    }
    if (prev[to] === -1) return [];
    const waypoints = [goal];
    for (let id = to; id !== from; id = prev[id]) waypoints.push(point(id));
    waypoints.push(point(from));
    const path: Point[] = [];
    let last = start;
    for (let i = waypoints.length - 1; i >= 0; ) {
      let next = 0;
      while (next < i && !visible(last, waypoints[next])) next++;
      last = waypoints[next];
      path.push(last);
      i = next - 1;
    }
    return path;
  }
  return { bounds, onPath, pavement, slide, routeTo };
}
export type WalkArea = ReturnType<typeof walkableArea>;

// Only expose drawing data to the atlas. The walking controller owns its own route.
export function mapPreview(area: WalkArea, start: Point, destination: Point) {
  const route = area.routeTo(start, destination);
  const points = route.length ? [start, ...route].map(p => p.x + ',' + p.y).join(' ') : '';
  const first = route.find(p => distance(start, p) > 12);
  if (!first) return { points, direction: '' };
  const dx = first.x - start.x;
  const dy = first.y - start.y;
  const direction = Math.abs(dx) >= Math.abs(dy)
    ? dx < 0 ? 'sang trái' : 'sang phải'
    : dy < 0 ? 'lên trên' : 'xuống dưới';
  return { points, direction };
}

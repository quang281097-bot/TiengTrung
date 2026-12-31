export type Pin = { x: number; y: number; width: number; height: number };

// Sprite coordinates are at the feet. Leave space above for the diamond
// or quest star, and on either side for movement within a 16 px grid cell.
export function actorBounds(x: number, y: number, kind: 'hero' | 'resident' | 'dodo'): Pin {
  const width = kind === 'hero' ? 56 : kind === 'resident' ? 38 : 80;
  const top = kind === 'hero' ? 64 : kind === 'resident' ? 54 : 72;
  return { x, y: y + (8 - top) / 2, width: width + 16, height: top + 8 + 16 };
}

// Only labels move. The obstacles, doors and walking targets stay in place.
export function arrangePins(pins: Pin[], width: number, height: number, obstacles: Pin[] = []) {
  const placed = [...obstacles];
  const gap = 3;
  for (const pin of pins) {
    const w = pin.width / 2, h = pin.height / 2;
    const x = Math.max(w, Math.min(width - w, pin.x));
    const y = Math.max(h, Math.min(height - h, pin.y));
    if (!placed.some(p => Math.abs(x - p.x) < w + p.width / 2 + gap && Math.abs(y - p.y) < h + p.height / 2 + gap)) {
      placed.push({ ...pin, x, y });
      continue;
    }
    // On a wide city map a whole column can fill up on a phone. Search the
    // edges of nearby labels in both directions, keeping the closest free spot.
    const rows = [y, ...placed.flatMap(p => [p.y - p.height / 2 - h - gap, p.y + p.height / 2 + h + gap])];
    let best = { ...pin, x, y };
    let distance = Infinity;
    for (const row of rows) {
      const dy = (row - y) ** 2;
      if (row < h || row > height - h || dy >= distance) continue;
      const neighbors = placed.filter(p => Math.abs(row - p.y) < h + p.height / 2 + gap - 1e-6);
      const columns = [x, ...neighbors.flatMap(p => [p.x - p.width / 2 - w - gap, p.x + p.width / 2 + w + gap])];
      for (const col of columns) {
        const score = (col - x) ** 2 + dy;
        if (col < w || col > width - w || score >= distance) continue;
        if (neighbors.some(p => Math.abs(col - p.x) < w + p.width / 2 + gap - 1e-6)) continue;
        best = { ...pin, x: col, y: row };
        distance = score;
      }
    }
    placed.push(best);
  }
  return placed.slice(obstacles.length);
}

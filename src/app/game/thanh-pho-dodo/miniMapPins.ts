type Pin = { x: number; y: number; width: number; height: number };

// Coordinates are centers in CSS pixels. Only the diagram moves labels,
// never the storefronts or the walking targets in the city.
export function arrangePins(pins: Pin[], width: number, height: number) {
  const placed: Pin[] = [];
  const gap = 3;
  for (const pin of pins) {
    const w = pin.width / 2, h = pin.height / 2;
    const x = Math.max(w, Math.min(width - w, pin.x));
    const y = Math.max(h, Math.min(height - h, pin.y));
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
  return placed;
}

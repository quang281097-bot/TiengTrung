import { clamp, distance, walkableArea, type Point, type Rect } from '../life/walkMap';
import { assets, bounds, draw, loadArt, parse, serialize, type Layer } from '../map-editor/pixel/layers';
import {
  CORE_RESIDENT_SPOTS, DODO_SPOT, DYNAMIC_RESIDENT_SLOTS, EAST_SITE_IDS, HERO_RADIUS, NEW_MAP_H, NEW_MAP_IMAGE, NEW_MAP_W,
  PRIMARY_SITE_IDS, SITE_ANCHORS, WEST_MAP_W, eastPaths, spawnFor, type SiteAnchor,
} from './newCityLayout';

// IDs in saved games are stable. Only their presentation and walk targets move.
const buildings: Record<string, string> = {
  home: 'home', cafe: 'cafe', market: 'market', tea: 'tea', bakery: 'bakery', florist: 'florist',
  books: 'books', park: 'park-fountain', station: 'shelter', store: 'tea-neighbor', restaurant: 'cafe-red',
  pets: 'cafe-side', teashop: 'tea', fashion: 'yellow-house', stationery: 'green-shop',
  bikes: 'bicycle', tech: 'market-side', gifts: 'green-shop', fruit: 'market', candy: 'bakery',
};
const neighbors: Record<string, string> = {
  '389': 'home', '633': 'market', '1155': 'tea', '1388': 'cafe',
  '1906': 'bakery', '2180': 'books', '2703': 'florist', '606': 'park',
};

// Keep the fixed terrace walls and stairs, and carve the visible buildings,
// tree trunks and fountain out of the rest of the ground.
function walkingArea(layers: Layer[]) {
  const edge = HERO_RADIUS;
  const obstacles: Rect[] = [[0, 70, 337, 142], [419, 70, 756, 142], [0, 1244, 337, 1344], [419, 1286, 756, 1344]];
  for (const l of layers) {
    const { x, y, w, h } = bounds(l);
    const group = assets.get(l.asset)!.group;
    if (group === 'buildings') {
      obstacles.push([x + 2, y + Math.min(h * .3, 26), x + w - 2, y + h - Math.min(h * .2, 12)]);
    } else if (l.asset === 'park-fountain') {
      obstacles.push([x, y + h * .28, x + w, y + h]);
    } else if (group === 'trees') {
      obstacles.push([x + w * .3, y + h * .75, x + w * .7, y + h]);
    }
  }
  // Align boundaries to walkMap's grid so thin strips never form phantom paths.
  const cell = 4;
  const floor = (n: number) => Math.floor(n / cell) * cell;
  const ceil = (n: number) => Math.ceil(n / cell) * cell;
  let paths: Rect[] = [[ceil(edge), ceil(edge), floor(WEST_MAP_W - edge), floor(NEW_MAP_H - edge)]];
  for (const [left, top, right, bottom] of obstacles) {
    const x1 = floor(left), x2 = ceil(right), y1 = floor(top), y2 = ceil(bottom);
    const next: Rect[] = [];
    for (const r of paths) {
      const [l,t,bx,by] = r;
      if (l >= x2 || bx <= x1 || t >= y2 || by <= y1) { next.push(r); continue; }
      if (t < y1) next.push([l,t,bx,y1]);
      if (by > y2) next.push([l,y2,bx,by]);
      if (l < x1) next.push([l,Math.max(t,y1),x1,Math.min(by,y2)]);
      if (bx > x2) next.push([x2,Math.max(t,y1),bx,Math.min(by,y2)]);
    }
    paths = next;
  }
  if (!paths.length) throw new Error('Bản đồ không còn chỗ đi bộ.');
  paths.push(...eastPaths(floor(WEST_MAP_W - edge)));
  return walkableArea({ width: NEW_MAP_W, height: NEW_MAP_H }, paths, cell);
}

export function previewGeometry(layers: Layer[]) {
  const visible = layers.filter(l => !l.hidden);
  const area = walkingArea(visible);
  const placed = new Map<string, Layer>();
  for (const l of visible) {
    if (!placed.has(l.asset) || l.id === l.asset) placed.set(l.asset, l);
  }
  function move(site: string, p: Point): Point {
    const l = placed.get(buildings[site]);
    if (!l) return p;
    const base = assets.get(l.asset)!;
    return { x: l.x + (p.x - base.x) * l.scale, y: l.y + (p.y - base.y) * l.scale };
  }
  const sites: Record<string, SiteAnchor> = {};
  for (const [id, a] of Object.entries(SITE_ANCHORS)) {
    const marker = move(id, a);
    const door = area.pavement(move(id, { x: a.doorX, y: a.doorY }));
    // Keep the label close enough to the walkable door for interaction.
    const p = distance(marker, door) > a.radius - 6 ? door : marker;
    const x = clamp(p.x, 12, NEW_MAP_W - 12), y = clamp(p.y, 20, NEW_MAP_H - 12);
    sites[id] = { ...a, x, y, doorX: door.x, doorY: door.y,
      cropX: Math.round(100*x/NEW_MAP_W), cropY: Math.round(100*Math.max(40,y-55)/NEW_MAP_H) };
  }
  const home = sites.home;
  const homeDoor = { x: home.doorX, y: home.doorY };
  const spawn = (at: string) => {
    const a = sites[at];
    if (at === 'home') {
      const gate = area.pavement(move('home', spawnFor('home')));
      return area.routeTo(homeDoor,gate).length ? gate : homeDoor;
    }
    return a ? { x: a.doorX, y: a.doorY } : area.pavement(spawnFor(at));
  };
  const residents: Record<string, Point> = {};
  for (const [key, pt] of Object.entries(CORE_RESIDENT_SPOTS)) {
    residents[key] = area.pavement(move(neighbors[key], pt));
  }
  // Dodo stays full size even when the house is scaled down. Keep the
  // conversation radius clear of doors so interaction can still enter a shop.
  const dx = DODO_SPOT.x - SITE_ANCHORS.home.doorX;
  const dy = DODO_SPOT.y - SITE_ANCHORS.home.doorY;
  const offsets = [[dx,dy], [-dx,dy], [0,90], [90,0], [-90,0], [0,-90], [90,90], [-90,90]];
  const spot = offsets.map(([x,y]) => area.pavement({ x: homeDoor.x+x, y: homeDoor.y+y }))
    .find(p => PRIMARY_SITE_IDS.every(id => Math.hypot(sites[id].doorX-p.x, sites[id].doorY-p.y) > DODO_SPOT.radius + 4)
      && Object.values(residents).every(pt => distance(pt,p) > 25)
      && area.routeTo(homeDoor,p).length);
  if (!spot) throw new Error('Không còn chỗ đứng cho Dodo. Hãy chừa khoảng trống quanh cửa nhà.');
  const dodo = { ...spot, radius: DODO_SPOT.radius };
  // Reject an impassable layout before replacing a working preview.
  for (const id of PRIMARY_SITE_IDS) {
    const a = sites[id];
    if (!area.routeTo(homeDoor, { x: a.doorX, y: a.doorY }).length) {
      throw new Error('Không có đường từ nhà đến ' + assets.get(buildings[id])!.title + '. Hãy chừa lối đi trong trình chỉnh sửa.');
    }
  }
  const gate = SITE_ANCHORS.farm;
  if (!area.onPath(gate) || !area.routeTo(homeDoor, gate).length) {
    throw new Error('Hãy chừa lối xuống nông trại ở cầu thang giữa công viên và tiệm hoa.');
  }
  if (EAST_SITE_IDS.some(id => !area.routeTo(homeDoor, { x: sites[id].doorX, y: sites[id].doorY }).length)) {
    throw new Error('Không có đường từ nhà sang khu phố phía đông. Hãy chừa lối đi ở mép phải bản đồ.');
  }
  return {
    sites, residents, dodo, slots: DYNAMIC_RESIDENT_SLOTS.map(area.pavement),
    siteAnchor: (id: string) => sites[id] ?? sites.street,
    spawnFor: spawn, isWalkable: (x: number, y: number) => area.onPath({ x, y }),
    routeTo: area.routeTo, slide: area.slide, pavement: area.pavement,
    missing: PRIMARY_SITE_IDS.filter(id => !placed.has(buildings[id])).length,
    visible: visible.length,
  };
}

export async function renderPreview(text: string) {
  let layers: Layer[];
  try { layers = parse(text); }
  catch { throw new Error('Tệp không hợp lệ. Hãy dùng Xuất → Bố cục JSON trong City Pixel Map With Home.'); }
  const geometry = previewGeometry(layers);
  const whole = new Image();
  whole.src = NEW_MAP_IMAGE;
  const [art] = await Promise.all([loadArt(), whole.decode()]);
  const west = document.createElement('canvas');
  west.width = WEST_MAP_W;
  west.height = NEW_MAP_H;
  draw(west, art, layers);
  const canvas = document.createElement('canvas');
  canvas.width = NEW_MAP_W;
  canvas.height = NEW_MAP_H;
  const ctx = canvas.getContext('2d')!;
  ctx.drawImage(whole, 0, 0);
  ctx.drawImage(west, 0, 0);
  const blob = await new Promise<Blob | null>(resolve => canvas.toBlob(resolve, 'image/png'));
  if (!blob) throw new Error('Không tạo được ảnh bản đồ.');
  return { geometry, blob, text: serialize(layers) };
}

import { walkableArea, type Rect as WalkRect, type Point } from '../life/walkMap';
import type { Quest } from './quests';

export const NEW_MAP_W = 756;
export const NEW_MAP_H = 1344;
export const NEW_MAP_IMAGE = '/game/dodo-city-v2.jpg';
export const HERO_RADIUS = 10;

export type Rect = readonly [x1: number, y1: number, x2: number, y2: number];

export const WALKABLE_RECTS: Rect[] = [
  // Top terrace sidewalk & landing above upper stairs
  [18, 28, 738, 66],
  [334, 0, 422, 74],
  // Upper stone staircase
  [340, 62, 416, 350],
  // Central stone pedestrian avenue
  [328, 336, 428, 1228],
  // Lower stone staircase
  [340, 1220, 416, 1344],
  // Home (家) front yard path + open gate + doorstep
  [162, 294, 200, 354],
  [154, 276, 224, 304],
  // Sidewalk in front of Home, Tea House, Bus Stop, Store
  [18, 340, 738, 378],
  [468, 326, 618, 348],
  // Upper horizontal road + crosswalks
  [18, 374, 738, 434],
  // Sidewalk in front of Restaurant, Café & Supermarket
  [18, 686, 738, 720],
  [208, 674, 260, 692],
  [544, 672, 616, 692],
  // Sidewalk in front of Bakery & Bookstore
  [18, 938, 738, 978],
  [190, 928, 240, 944],
  [522, 928, 578, 944],
  // Lower horizontal road + crosswalks
  [18, 974, 738, 1044],
  // Pocket park (lower left) around fountain
  [212, 1036, 260, 1086],
  [276, 1110, 334, 1178],
  [34, 1068, 286, 1218],
  // Flower shop (lower right) garden path
  [424, 1138, 512, 1188],
  [474, 1166, 736, 1222],
  [554, 1040, 616, 1180],
  [638, 1158, 690, 1196],
];

export const SOLID_RECTS: Rect[] = [
  [114, 1094, 198, 1178], // park fountain
  [144, 1042, 186, 1102], // park tree trunk
  [514, 1140, 560, 1196], // flower garden tree trunk
];

export function isWalkable(x: number, y: number) {
  if (x < HERO_RADIUS || x > NEW_MAP_W - HERO_RADIUS || y < HERO_RADIUS || y > NEW_MAP_H - HERO_RADIUS) {
    return false;
  }
  return (
    WALKABLE_RECTS.some((r) => x >= r[0] && x <= r[2] && y >= r[1] && y <= r[3]) &&
    !SOLID_RECTS.some((r) => x >= r[0] && x <= r[2] && y >= r[1] && y <= r[3])
  );
}

// The same sidewalks and obstacles must be used for both manual movement and
// mission directions. Split rectangles at obstacles before building the route grid.
function buildSidewalks() {
  let paths: WalkRect[] = WALKABLE_RECTS.map(([l, t, r, b]) =>
    [l, Math.max(t, HERO_RADIUS), r, Math.min(b, NEW_MAP_H - HERO_RADIUS)]);
  for (const [left, top, right, bottom] of SOLID_RECTS) {
    const next: WalkRect[] = [];
    for (const [l, t, r, b] of paths) {
      if (left > r || right < l || top > b || bottom < t) {
        next.push([l, t, r, b]);
        continue;
      }
      if (t < top) next.push([l, t, r, top - 1]);
      if (b > bottom) next.push([l, bottom + 1, r, b]);
      if (l < left) next.push([l, Math.max(top - 1, t), left - 1, Math.min(bottom + 1, b)]);
      if (r > right) next.push([right + 1, Math.max(top - 1, t), r, Math.min(bottom + 1, b)]);
    }
    paths = next;
  }
  return walkableArea({ width: NEW_MAP_W, height: NEW_MAP_H }, paths, 4);
}
export const sidewalks = buildSidewalks();

export type SiteAnchor = {
  id: string;
  x: number;
  y: number;
  doorX: number;
  doorY: number;
  radius: number;
  /** Crop focal point (0..100%) on dodo-city-v2.jpg for headers/scenes */
  cropX: number;
  cropY: number;
};

// Always visible on the new city map, aligned directly with drawn storefronts & landmarks.
export const PRIMARY_SITE_IDS = [
  'home',
  'tea',
  'station',
  'cafe',
  'market',
  'bakery',
  'books',
  'florist',
  'park',
  'restaurant',
  'store',
] as const;

const anchor = (
  id: string,
  x: number,
  y: number,
  doorX = x,
  doorY = y + 4,
  radius = 58,
): SiteAnchor => ({
  id,
  x,
  y,
  doorX,
  doorY,
  radius,
  cropX: Math.round((x / NEW_MAP_W) * 100),
  cropY: Math.round((Math.max(40, y - 55) / NEW_MAP_H) * 100),
});

// Every single game location & venue anchored onto a real storefront or landmark on dodo-city-v2.jpg.
export const SITE_ANCHORS: Record<string, SiteAnchor> = {
  // Core 11 primary landmarks
  home: anchor('home', 190, 294, 190, 304, 56),
  tea: anchor('tea', 540, 342, 540, 352, 62),
  station: anchor('station', 628, 354, 628, 360, 52),
  store: anchor('store', 706, 344, 706, 354, 54),
  restaurant: anchor('restaurant', 128, 694, 128, 700, 56),
  cafe: anchor('cafe', 234, 694, 234, 700, 62),
  market: anchor('market', 580, 694, 580, 700, 72),
  bakery: anchor('bakery', 214, 948, 214, 954, 60),
  books: anchor('books', 548, 948, 548, 954, 62),
  florist: anchor('florist', 662, 1184, 662, 1190, 64),
  park: anchor('park', 156, 1190, 156, 1194, 66),

  // Central avenue / crossings / square
  road: anchor('road', 378, 404, 378, 404, 60),
  street: anchor('street', 378, 704, 378, 704, 60),
  plaza: anchor('plaza', 378, 1006, 378, 1006, 68),

  // Secondary venues mapped to real neighboring storefronts along the 3 streets
  pets: anchor('pets', 44, 694, 48, 700, 56),
  teashop: anchor('teashop', 540, 342, 540, 352, 62),
  fashion: anchor('fashion', 128, 948, 128, 954, 56),
  stationery: anchor('stationery', 666, 948, 666, 954, 58),
  post: anchor('post', 48, 948, 52, 954, 56),
  bank: anchor('bank', 686, 344, 686, 354, 58),
  clinic: anchor('clinic', 68, 356, 68, 360, 56),
  school: anchor('school', 120, 48, 120, 50, 58),
  library: anchor('library', 624, 48, 624, 50, 58),
  cinema: anchor('cinema', 250, 48, 250, 50, 58),
  ice: anchor('ice', 128, 694, 128, 700, 56),
  bikes: anchor('bikes', 268, 356, 268, 360, 56),
  tech: anchor('tech', 710, 694, 704, 700, 56),
  music: anchor('music', 494, 48, 494, 50, 58),
  sports: anchor('sports', 74, 1188, 74, 1190, 58),
  buns: anchor('buns', 128, 694, 128, 700, 56),
  hotel: anchor('hotel', 706, 344, 706, 354, 58),
  gifts: anchor('gifts', 666, 948, 666, 954, 58),
  museum: anchor('museum', 624, 48, 624, 50, 58),
  pottery: anchor('pottery', 494, 48, 494, 50, 58),
  fruit: anchor('fruit', 496, 694, 496, 700, 58),
  opera: anchor('opera', 250, 48, 250, 50, 58),
  candy: anchor('candy', 214, 948, 214, 954, 58),
};

// A storefront can host several stops. Check the tour itself, independently
// of which label wins the map's nearest-interaction prompt.
export function tourStop(p: Point, sites: Record<string, SiteAnchor>, tour?: Quest) {
  if (tour?.id !== 'places' || tour.status !== 'active') return;
  return tour.targets.find(({ key, done }) => {
    const site = sites[key];
    return !done && site && (Math.hypot(p.x - site.doorX, p.y - site.doorY) <= site.radius ||
      Math.hypot(p.x - site.x, p.y - site.y) <= site.radius);
  })?.key;
}

// Stand between the bicycle and the lamppost, clear of the path to the front door.
export const DODO_SPOT = { x: 293, y: 371, radius: 52 };

export function canMeetDodo(p: Point, dodo: typeof DODO_SPOT, sites: SiteAnchor[]) {
  const distance = Math.hypot(p.x - dodo.x, p.y - dodo.y);
  return distance <= dodo.radius && !sites.some(site =>
    Math.hypot(p.x - site.doorX, p.y - site.doorY) < distance,
  );
}

// Leave room for both sprites. Imported layouts may block either side of Dodo.
export function dodoApproach(dodo: typeof DODO_SPOT, sites: SiteAnchor[], reachable: (p: Point) => boolean) {
  const offsets = [[-38, 6], [42, 0], [32, 26], [-32, 26], [32, -26], [-32, -26]];
  return offsets.map(([dx, dy]) => ({ x: dodo.x + dx, y: dodo.y + dy }))
    .find(p => canMeetDodo(p, dodo, sites) && reachable(p)) ?? dodo;
}

// 8 permanent neighborhood residents placed naturally along the sidewalks.
export const CORE_RESIDENT_SPOTS: Record<string, Point> = {
  '389': { x: 126, y: 358 }, // Bà Lâm near Home (家)
  '633': { x: 484, y: 704 }, // Tiểu Châu beside Supermarket (超市)
  '1155': { x: 472, y: 356 }, // Chị Phương beside Tea House (茶馆)
  '1388': { x: 294, y: 704 }, // Khả Khả beside Café (咖啡店)
  '1906': { x: 162, y: 958 }, // Bác Ngô beside Bakery (面包店)
  '2180': { x: 482, y: 958 }, // Tiểu Văn beside Bookstore (书店)
  '2703': { x: 604, y: 1188 }, // Tiểu Lan beside Flower Shop (花店)
  '606': { x: 230, y: 1182 }, // Tiểu Mẫn in Pocket Park (公园)
};

// Walkable sidewalk slots for dynamically spawned mission/quest residents & visitors.
export const DYNAMIC_RESIDENT_SLOTS: Point[] = [
  { x: 378, y: 520 },
  { x: 378, y: 820 },
  { x: 378, y: 1120 },
  { x: 84, y: 360 },
  { x: 682, y: 704 },
  { x: 84, y: 958 },
  { x: 632, y: 958 },
  { x: 44, y: 360 },
  { x: 560, y: 1054 },
  { x: 210, y: 404 },
  { x: 540, y: 404 },
  { x: 210, y: 1006 },
];

export function siteAnchor(id: string): SiteAnchor {
  return SITE_ANCHORS[id] ?? SITE_ANCHORS.street;
}

export function spawnFor(at: string): Point {
  const a = SITE_ANCHORS[at];
  if (a) return { x: a.doorX, y: at === 'home' ? 356 : a.doorY };
  return { x: 378, y: 520 };
}

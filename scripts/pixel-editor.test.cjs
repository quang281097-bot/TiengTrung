const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const ts = require('typescript');

require.extensions['.ts'] = (m, file) => m._compile(ts.transpileModule(fs.readFileSync(file, 'utf8'), {
  compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS },
}).outputText, file);

const { atlas, width, height } = require('../src/app/game/map-editor/pixel/atlas');
const { bounds, hit, original, parse, resize, serialize, translate } = require('../src/app/game/map-editor/pixel/layers');
const { previewGeometry } = require('../src/app/game/thanh-pho-dodo/customCity');
const {
  SITE_ANCHORS, PRIMARY_SITE_IDS, EAST_SITE_IDS, DODO_SPOT, dodoApproach, canMeetDodo, isWalkable,
} = require('../src/app/game/thanh-pho-dodo/newCityLayout');

test('the original scene has unique layers, legal crop bounds and round-trips through JSON', () => {
  assert.equal(new Set(atlas.map(a => a.id)).size, atlas.length);
  assert.deepEqual(parse(serialize(original)), original);
  for (const a of atlas) {
    assert.ok(a.sourceX >= 0 && a.sourceY >= 0 && a.w > 0 && a.h > 0);
    assert.ok(a.sourceX + a.w <= width && a.sourceY + a.h <= height);
    for (const [x,y,w,h] of a.patches || []) {
      assert.ok(x >= 0 && y >= 0 && x + w <= width && y + h <= height);
    }
  }
});

test('a selection stops at the boundaries as one group, leaving other objects untouched', () => {
  const selected = new Set(['home', 'home-sign']);
  const get = (list, id) => list.find(l => l.id === id);
  for (const dx of [-5000, 4, 5000]) {
    const moved = translate(original, selected, dx, -dx);
    assert.deepEqual(parse(serialize(moved)), moved);
    assert.equal(get(moved, 'cat'), get(original, 'cat'));
    for (const axis of ['x','y']) {
      assert.equal(get(moved, 'home-sign')[axis] - get(moved, 'home')[axis],
        get(original, 'home-sign')[axis] - get(original, 'home')[axis]);
    }
  }
});

test('all layers can be scaled at map edges and reloaded', () => {
  for (const scale of [.25,.5,.75,1,1.25,1.5,1.75,2]) {
    const next = original.map(l => resize(l,scale));
    assert.deepEqual(parse(serialize(next)), next);
  }
});

test('hit testing skips hidden layers and transparent pixels in resized sprites', () => {
  const back = original.find(l => l.id === 'home');
  const front = { ...back, id: 'front', asset: 'cat', scale: 2 };
  const sprites = new Map([
    ['home',{ canvas: { width: 171, height: 174 }, hit: () => true }],
    ['cat',{ canvas: { width: 28, height: 18 }, hit: (x,y) => x > 2 && y > 2 }],
  ]);
  const at = x => hit({ sprites }, [back, front], back.x + x, back.y + 8);
  assert.equal(at(5), back);
  assert.equal(at(6), front);
  assert.equal(at(bounds(front).w), back);
  front.hidden = true;
  assert.equal(at(8), back);
});

test('malformed layouts and duplicate ids are rejected before replacing the draft', () => {
  const first = original[0];
  for (const bad of [{ x: -1 }, { y: height }, { x: 1.5 }, { asset: 'missing' }, { scale: 10 }, { hidden: 'no' }]) {
    assert.throws(() => parse(serialize([{ ...first, ...bad }])));
  }
  assert.throws(() => parse(serialize([first,first])));
  assert.throws(() => parse('{}'));
});

test('imported shops move the door, marker and resident without changing the original game map', () => {
  const layers = translate(original, new Set(['cafe']), 22, 8);
  const preview = previewGeometry(parse(serialize(layers)));
  assert.equal(preview.sites.cafe.x, 256);
  assert.equal(preview.sites.cafe.y, 702);
  assert.equal(preview.residents['1388'].x, 316);
  assert.deepEqual(preview.spawnFor('cafe'), { x: 256, y: 708 });
  assert.equal(preview.isWalkable(315, 600), false);
  assert.equal(SITE_ANCHORS.cafe.x, 234);
  assert.equal(SITE_ANCHORS.cafe.doorY, 700);
  const start = preview.spawnFor('home');
  for (const id of PRIMARY_SITE_IDS) {
    const site = preview.siteAnchor(id);
    const door = { x: site.doorX, y: site.doorY };
    const route = preview.routeTo(start, door);
    assert.deepEqual(route.at(-1), door, id);
    let prev = start;
    for (const next of route) {
      for (let n = 0; n <= 100; n++) {
        assert.ok(preview.isWalkable(prev.x + (next.x-prev.x)*n/100, prev.y + (next.y-prev.y)*n/100), id);
      }
      prev = next;
    }
  }
});

test('walking to Dodo stops beside the sprite, within talking range and clear of entrances', () => {
  const sites = PRIMARY_SITE_IDS.map(id => SITE_ANCHORS[id]);
  const reachable = p => isWalkable(p.x, p.y);
  const left = dodoApproach(DODO_SPOT, sites, reachable);
  assert.ok(left.x <= DODO_SPOT.x - 32 && canMeetDodo(left, DODO_SPOT, sites));
  const nearShop = [...sites, SITE_ANCHORS.bikes];
  const right = dodoApproach(DODO_SPOT, nearShop, reachable);
  assert.ok(right.x >= DODO_SPOT.x + 32 && canMeetDodo(right, DODO_SPOT, nearShop));
  assert.equal(canMeetDodo(left, DODO_SPOT, nearShop), false);
  assert.deepEqual(dodoApproach(DODO_SPOT, sites, p => p.x > DODO_SPOT.x), right);
});

test('the home quest follows a moved house and Dodo does not block a small doorway', () => {
  const moved = previewGeometry(translate(original, new Set(['home']), 37, 0));
  assert.equal(moved.dodo.x, DODO_SPOT.x + 37);
  assert.equal(moved.siteAnchor('home').x, 227);
  assert.deepEqual(moved.spawnFor('home'), { x: 227, y: 356 });
  const sites = PRIMARY_SITE_IDS.map(id => moved.sites[id]);
  const stop = dodoApproach(moved.dodo, sites, p =>
    moved.isWalkable(p.x, p.y) && moved.routeTo(moved.spawnFor('home'), p).length > 0);
  assert.ok(Math.abs(stop.x - moved.dodo.x) >= 32 && canMeetDodo(stop, moved.dodo, sites));
  const small = previewGeometry(original.map(l => l.id === 'home' ? resize(l,.25) : l));
  const { home } = small.sites;
  assert.ok(Math.hypot(small.dodo.x - home.doorX, small.dodo.y - home.doorY) > small.dodo.radius);
});

test('a clone is decorative while the original exists, and hidden landmarks retain mission markers', () => {
  const tea = original.find(l => l.id === 'tea');
  const copy = { ...tea, id: 'another-tea', x: 12, y: 100 };
  const cloned = previewGeometry([copy,...original]);
  assert.equal(cloned.siteAnchor('tea').doorX, SITE_ANCHORS.tea.doorX);
  const hidden = previewGeometry(original.map(l => l.id === 'tea' ? {...l,hidden:true} : l));
  assert.equal(hidden.missing, 1);
  assert.equal(hidden.siteAnchor('tea').doorX, SITE_ANCHORS.tea.doorX);
  assert.ok(hidden.isWalkable(563, 259));
});

test('a saved 756-pixel layout keeps every eastern building, resident and street', () => {
  assert.equal(JSON.parse(serialize(original)).width, 756);
  // Move the houses these sites used to share. They must stay at their own doors.
  const ids = new Set(['tea-neighbor', 'north-house', 'brick-house', 'cafe-red']);
  const layout = previewGeometry(parse(serialize(translate(original, ids, 6, -6))));
  for (const id of EAST_SITE_IDS) {
    assert.deepEqual(layout.siteAnchor(id), SITE_ANCHORS[id], id);
    const door = { x: SITE_ANCHORS[id].doorX, y: SITE_ANCHORS[id].doorY };
    assert.deepEqual(layout.routeTo(layout.spawnFor('home'), door).at(-1), door, id);
  }
  for (const id of ['379', '2165', '1169', '2421', '1165', '1677']) assert.ok(layout.residents[id].x > 756, id);
});

test('moving the fountain keeps the farm at the stairs and blocking the stairs is rejected', () => {
  const moved = previewGeometry(original.map(l => l.id === 'park-fountain' ? {...l,x:l.x+30} : l));
  assert.notEqual(moved.sites.park.x, SITE_ANCHORS.park.x);
  assert.deepEqual(moved.sites.farm, SITE_ANCHORS.farm);
  const market = original.find(l => l.id === 'market');
  assert.throws(() => previewGeometry([...original, {...market,id:'gate-block',x:300,y:1190}]), /cầu thang/);
});

test('buildings blocking the west lead around through the second avenue, but never seal off the home', () => {
  const market = original.find(l => l.id === 'market');
  const block = spots => spots.map(([x,y],i) => ({...market,x,y,id:'block-'+i}));
  const detour = previewGeometry([...original,...block([[0,430],[250,430],[500,430],[505,430]])]);
  const { doorX: x, doorY: y } = detour.sites.bakery;
  assert.ok(detour.routeTo(detour.spawnFor('home'), { x, y }).some(p => p.x > 756));
  const sealed = block([[0,430],[250,430],[330,100],[330,250],[330,400]]);
  assert.throws(() => previewGeometry([...original,...sealed]), /Không có đường/);
});

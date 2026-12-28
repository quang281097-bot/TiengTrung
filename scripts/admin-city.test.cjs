const fs = require('node:fs');
const ts = require('typescript');
const assert = require('node:assert/strict');
const { test } = require('node:test');

require.extensions['.ts'] = (mod, filename) => mod._compile(ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
  compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS },
}).outputText, filename);

const city = '../src/app/game/thanh-pho-dodo/';
const { adminCityFor } = require(city + 'adminCity');
const { startCity, playCity, resumeCity } = require(city + 'cityGame');
const { doors, venues } = require(city + 'districts');
const { catalog, locked } = require(city + 'cityLife');
const { SITE_ANCHORS } = require(city + 'newCityLayout');
const { quest, questIds } = require(city + 'quests');
const { storyView } = require(city + 'windowStory');
const { MISSIONS_50, mission50Status } = require(city + 'missions50');
const { level, journeyLevels } = require(city + '../life/model');
const { locations } = require(city + '../life/travel');

test('only a server admin role produces a temporary city', () => {
  for (const role of [undefined, 'guest', 'learner', 'ADMIN', '']) assert.equal(adminCityFor(role), undefined);
  const g = adminCityFor('admin');
  assert.equal(level(g), journeyLevels.length);
  assert.equal(g.career, 6);
  g.dodoMissions50.completed.length = 0;
  assert.equal(adminCityFor('admin').dodoMissions50.completed.length, 50);
});

test('the admin city has finished every mission type, including branched adventures', () => {
  const g = resumeCity(adminCityFor('admin'));
  assert.equal(storyView(g).status, 'complete');
  for (const m of MISSIONS_50) assert.equal(mission50Status(g, m.id), 'done');
  for (const id of questIds) {
    const q = quest(g, id);
    assert.equal(q.status, 'claimed');
    assert.equal(q.found, q.targets.length, id);
  }
  for (const job of catalog.values()) assert.equal(locked(g,job,false), 'Đã hoàn thành', job.id);
});

test('admin can use existing entrances, while normal level checks are unchanged', () => {
  const normal = startCity();
  const before = structuredClone(normal);
  let preview = adminCityFor('admin');
  for (const id of [...Object.keys(locations).filter(key => key !== 'home'), 'home']) {
    const door = doors[id];
    const key = ['enter', id, door.x, door.y].join(':');
    if (locations[id][3] > 1) assert.equal(playCity(normal,normal.rev,key),normal);
    preview = playCity(preview,preview.rev,key);
    assert.equal(preview.at,id);
    assert.ok(SITE_ANCHORS[id],id);
  }
  for (const id of Object.keys(venues)) assert.ok(SITE_ANCHORS[id],id);
  assert.deepEqual(normal,before);
});

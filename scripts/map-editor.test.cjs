const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const ts = require('typescript');

require.extensions['.ts'] = (m, f) => m._compile(ts.transpileModule(fs.readFileSync(f, 'utf8'), {
  compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS },
}).outputText, f);

const { copyWorld, emptyWorld, expandWorld, isRoad, maxSide, paint, place, readWorld, roadPlan96, starter, trace } = require('../src/app/game/map-editor/map');

test('all roads, five entrances and four exits on the 96-square map connect on foot', () => {
  const m = roadPlan96();
  assert.deepEqual([m.cols, m.rows, m.trees.length], [96, 96, 0]);
  assert.deepEqual(readWorld(JSON.stringify(m)), m);
  const visited = new Set([48]);
  for (const i of visited) {
    const x = i % m.cols;
    const neighbors = [i - m.cols, i + m.cols];
    if (x > 0) neighbors.push(i - 1);
    if (x < m.cols - 1) neighbors.push(i + 1);
    for (const next of neighbors) if (isRoad(m.cells[next])) visited.add(next);
  }
  assert.equal(visited.size, m.cells.filter(isRoad).length);
  for (const [x, y] of [[48,0],[0,26],[95,26],[48,95],[48,52]]) assert.ok(visited.has(y * m.cols + x));
  for (const [x, y] of [[24,19],[72,19],[24,45],[72,45],[48,82]]) {
    assert.ok(visited.has(y * m.cols + x));
    for (let j = y - 12; j < y; j++) {
      assert.ok(m.cells.slice(j * m.cols + x - 8, j * m.cols + x + 8).every(id => id === 'grass'));
    }
  }
});

test('both starter maps can be saved and opened, with no tree rooted on the path', () => {
  for (const vertical of [true, false]) {
    const map = starter(vertical);
    assert.deepEqual(readWorld(JSON.stringify(map)), map);
    assert.equal(map.cols < map.rows, vertical);
    assert.equal(map.cols * map.rows, 96 * 64);
    for (const t of map.trees) assert.notEqual(map.cells[t.y * map.cols + t.x], 'sand');
  }
});

test('expanding an older draft preserves the terrain and object positions relative to each other', () => {
  const m = emptyWorld(48, 32);
  m.cells[0] = 'bloom';
  m.cells[m.cells.length - 1] = 'brick';
  place(m, { kind: 'peach', x: 47, y: 0, size: 4 });
  const original = JSON.stringify(m);
  for (const [cols, rows] of [[96, 64], [63, 32], [48, 65], [maxSide, maxSide]]) {
    const expanded = expandWorld(m, cols, rows);
    const dx = Math.floor((cols - 48) / 2), dy = Math.floor((rows - 32) / 2);
    assert.equal(expanded.cells[dy * cols + dx], 'bloom');
    assert.equal(expanded.cells[(dy + 31) * cols + dx + 47], 'brick');
    assert.deepEqual(expanded.trees[0], { kind: 'peach', x: 47 + dx, y: dy, size: 4 });
    assert.equal(expanded.cells.filter(c => c === 'grass').length, cols * rows - 2);
    assert.deepEqual(readWorld(JSON.stringify(expanded)), expanded);
  }
  assert.throws(() => expandWorld(m, 20, 32));
  assert.throws(() => expandWorld(m, 48, maxSide + 1));
  assert.equal(JSON.stringify(m), original);
});

test('painting clips to bounds and leaves objects and undo snapshots intact', () => {
  const original = emptyWorld(10, 10);
  place(original, { kind: 'oak', x: 0, y: 0, size: 3 });
  const edit = copyWorld(original);
  paint(edit, { x: 0, y: 0 }, 'stone', 5);
  assert.equal(edit.cells.filter(id => id === 'stone').length, 9);
  assert.deepEqual(edit.trees, original.trees);
  place(edit, { kind: 'bush', x: 0, y: 0, size: 1 });
  assert.equal(edit.trees.length, 1);
  assert.equal(original.trees[0].kind, 'oak');
  assert.equal(original.cells[0], 'grass');
});

test('fast single-cell road strokes connect edge to edge in both directions', () => {
  for (const [x, y] of [[15, 5], [4, 0], [1, 7], [15, 15]]) {
    const path = [{ x: 6, y: 6 }];
    trace(path[0], { x, y }, p => path.push(p), true);
    for (let i = 1; i < path.length; i++) {
      assert.equal(Math.abs(path[i].x - path[i - 1].x) + Math.abs(path[i].y - path[i - 1].y), 1);
    }
    assert.deepEqual(path.at(-1), { x, y });
  }
});

test('rejects malformed files, unknown assets and overlapping anchors', () => {
  const map = emptyWorld(8, 8);
  const tree = { kind: 'oak', x: 3, y: 2, size: 3 };
  for (const bad of [
    { version: 0 }, { cols: 9999 }, { cells: [] }, { cells: Array(64).fill('constructor') },
    { trees: [tree, tree] }, { trees: [{ ...tree, kind: 'unknown' }] },
    { trees: [{ ...tree, y: 8 }] }, { trees: [{ ...tree, size: -1 }] },
  ]) assert.throws(() => readWorld(JSON.stringify({ ...map, ...bad })));
});

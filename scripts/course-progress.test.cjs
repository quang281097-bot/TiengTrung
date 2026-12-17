// node --test scripts/course-progress.test.cjs
const assert = require('node:assert/strict');
const fs = require('node:fs');
const test = require('node:test');
const ts = require('typescript');

require.extensions['.ts'] = (mod, fileName) => {
  const { outputText } = ts.transpileModule(fs.readFileSync(fileName, 'utf8'), {
    fileName,
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  });
  mod._compile(outputText, fileName);
};

const auth = require('../src/lib/auth');
const db = require('../src/lib/db');
const { GET } = require('../src/app/api/courses/progress/route');

test('Guest requests cannot load another learner’s course progress', async () => {
  auth.getSessionUser = async () => null;
  db.getPool = () => assert.fail('Guests must not query lesson progress');
  assert.equal((await GET()).status, 401);
});

test('The completion list includes HSK 4 and is scoped to the signed-in learner', async () => {
  const rows = [
    { user: 'one', courseSlug: 'hsk-4', lessonNumber: 20 },
    { user: 'two', courseSlug: 'hsk-4', lessonNumber: 1 },
    { user: 'two', courseSlug: 'hsk-2', lessonNumber: 7 },
  ];
  db.getPool = () => ({
    async query(sql, [userId, slugs]) {
      assert.match(sql, /progress\.user_id = \$1/);
      assert.match(sql, /progress\.completed_at IS NOT NULL/);
      assert.match(sql, /course\.slug = ANY\(\$2::text\[\]\)/);
      assert.ok(slugs.includes('hsk-4'));
      return {
        rows: rows.filter(row => row.user === userId && slugs.includes(row.courseSlug))
          .map(({ courseSlug, lessonNumber }) => ({ courseSlug, lessonNumber })),
      };
    },
  });
  auth.getSessionUser = async () => ({ id: 'one' });
  const first = await GET();
  assert.match(first.headers.get('cache-control'), /no-store/);
  assert.deepEqual((await first.json()).completedLessons, [{ courseSlug: 'hsk-4', lessonNumber: 20 }]);
  auth.getSessionUser = async () => ({ id: 'two' });
  assert.deepEqual((await (await GET()).json()).completedLessons, [
    { courseSlug: 'hsk-4', lessonNumber: 1 },
    { courseSlug: 'hsk-2', lessonNumber: 7 },
  ]);
});

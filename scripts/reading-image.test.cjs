// node --env-file=.env.local --test scripts/reading-image.test.cjs
const assert = require('node:assert/strict');
const fs = require('node:fs');
const test = require('node:test');
const ts = require('typescript');
const { Client } = require('pg');

require.extensions['.ts'] = (mod, fileName) => {
  const { outputText } = ts.transpileModule(fs.readFileSync(fileName, 'utf8'), {
    fileName, compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  });
  mod._compile(outputText, fileName);
};

const db = require('../src/lib/db');
const auth = require('../src/lib/auth');
const { readingImageUrlSql } = require('../src/lib/readingImages');
const { GET } = require('../src/app/api/readings/[id]/image/route');
const fetchImage = id => GET(new Request('http://localhost/api/readings/' + id + '/image'), { params: { id: String(id) } });

test('Invalid reading IDs never reach the database', async t => {
  t.mock.method(db, 'getPool', () => assert.fail('Unexpected database access'));
  for (const id of ['abc', -1, 0, 1.1, 2147483648]) assert.equal((await fetchImage(id)).status, 404);
});

test('Reading lists use small image URLs and only admins can open drafts', {
  skip: !process.env.DATABASE_URL,
}, async t => {
  const client = new Client({ connectionString: process.env.DATABASE_URL });
  await client.connect();
  t.after(() => client.end());
  t.mock.method(db, 'getPool', () => client);
  const session = t.mock.method(auth, 'getSessionUser', async () => null);
  const png = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  await client.query(`SET search_path TO pg_temp;
    CREATE TEMP TABLE khoa_hoc (id integer, is_published boolean);
    CREATE TEMP TABLE bai_doc (id integer, course_id integer, image_url text, is_published boolean, updated_at timestamptz DEFAULT now());
    INSERT INTO khoa_hoc VALUES (1,true), (2,false)`);
  await client.query(`INSERT INTO bai_doc(id,course_id,image_url,is_published) VALUES
    (1,1,$1,true), (2,1,$1,false), (3,2,$1,true), (4,1,'/images/lesson.webp',true),
    (5,1,'data:image/png;base64,AAAA',true), (6,1,null,true)`, ['data:image/png;base64,' + png.toString('base64')]);
  const { rows } = await client.query(`SELECT ${readingImageUrlSql} AS url FROM bai_doc r ORDER BY id`);
  assert.match(rows[0].url, /^\/api\/readings\/1\/image\?v=/);
  assert.equal(rows[3].url, '/images/lesson.webp');
  assert.equal(rows[5].url, null);
  const image = await fetchImage(1);
  assert.equal(image.status, 200);
  assert.equal(image.headers.get('content-type'), 'image/png');
  assert.match(image.headers.get('cache-control'), /private/);
  assert.deepEqual(Buffer.from(await image.arrayBuffer()), png);
  for (const id of [2,3,4,5,6,7]) assert.equal((await fetchImage(id)).status, 404);
  session.mock.mockImplementation(async () => ({ role: 'learner' }));
  assert.equal((await fetchImage(2)).status, 404);
  session.mock.mockImplementation(async () => ({ role: 'admin' }));
  assert.equal((await fetchImage(2)).status, 200);
  assert.equal((await fetchImage(3)).status, 200);
});

const fs = require('node:fs');
const { Client } = require('pg');
async function main() {
  const url = process.env.DATABASE_URL;
  if (!url) throw Error('Missing DATABASE_URL');
  const db = new Client({ connectionString: url, connectionTimeoutMillis: 15000, statement_timeout: 15000 });
  await db.connect();
  try {
    await db.query('BEGIN');
    await db.query("SET LOCAL lock_timeout = '3s'");
    await db.query(fs.readFileSync('database/migrations/2026-12-24-listening-library.sql', 'utf8'));
    await db.query('SELECT video_id, draft, published, revision, updated_at, published_at FROM phu_de_luyen_nghe LIMIT 0');
    await db.query(fs.readFileSync('database/migrations/2026-12-25-youtube-caption-cache.sql', 'utf8'));
    await db.query('SELECT video_id, title, channel_title, duration_seconds, caption_language, cues, meanings, fetched_at FROM phu_de_youtube LIMIT 0');
    await db.query('COMMIT');
    console.log('Listening library schema ready.');
  } catch (err) {
    await db.query('ROLLBACK');
    throw err;
  } finally { await db.end(); }
}
main().catch(error => { console.error(error.code || error.name); process.exitCode = 1; });

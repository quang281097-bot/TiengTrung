import { Pool } from 'pg';

/** ID người học mẫu trong database/seed.sql, dùng tới khi có đăng nhập thật. */
export const DEMO_USER_ID = process.env.DEMO_USER_ID ?? '11111111-1111-4111-8111-111111111111';

const globalForPg = globalThis as unknown as { pgPool?: Pool };

export function normalizeConnectionString(raw: string): string {
  const trimmed = raw.trim();
  if (trimmed.includes('sslmode=require') && !trimmed.includes('uselibpqcompat=')) {
    return `${trimmed}&uselibpqcompat=true`;
  }
  return trimmed;
}

/** Trả về pool dùng chung, hoặc null nếu chưa cấu hình DATABASE_URL. */
export function getPool(): Pool | null {
  if (!process.env.DATABASE_URL) return null;
  if (!globalForPg.pgPool) {
    const pool = new Pool({
      connectionString: normalizeConnectionString(process.env.DATABASE_URL),
      max: 5,
      idleTimeoutMillis: 20_000,
      connectionTimeoutMillis: 10_000,
    });
    pool.on('error', (error) => {
      console.error('[db] Idle PostgreSQL client error:', error.message);
    });
    globalForPg.pgPool = pool;
  }
  return globalForPg.pgPool;
}

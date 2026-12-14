import 'server-only';

import { cache } from 'react';
import { NextResponse } from 'next/server';
import type { Pool } from 'pg';
import { activeCourseLevels } from '../data/homeData';
import { getSessionUser } from './auth';
import { getPool } from './db';

export type CourseLock = { slug: string; lockedAt: string | null };
export type CourseStatus = 'open' | 'locked' | 'unavailable';
const slugs = activeCourseLevels.map(course => course.slug);

export function lockedCourseResponse() {
  return NextResponse.json({ error: 'Khóa học này đang tạm khóa.' }, {
    status: 423,
    headers: { 'Cache-Control': 'no-store' },
  });
}

export async function listCourseLocks(pool: Pool): Promise<CourseLock[]> {
  const result = await pool.query<{ slug: string; lockedAt: Date | null }>(
    'SELECT slug, access_locked_at AS "lockedAt" FROM khoa_hoc WHERE slug = ANY($1::text[])',
    [slugs],
  );
  return result.rows.map(({ slug, lockedAt }) => ({ slug, lockedAt: lockedAt?.toISOString() ?? null }));
}

export async function updateCourseLock(pool: Pool, slug: string, locked: boolean): Promise<CourseLock | null> {
  const result = await pool.query<{ lockedAt: Date | null }>(
    `UPDATE khoa_hoc
     SET access_locked_at = CASE WHEN $2 THEN COALESCE(access_locked_at, now()) ELSE NULL END
     WHERE slug = $1
     RETURNING access_locked_at AS "lockedAt"`,
    [slug, locked],
  );
  const row = result.rows[0];
  return row ? { slug, lockedAt: row.lockedAt?.toISOString() ?? null } : null;
}

export const getCourseAccess = cache(async () => {
  const pool = getPool();
  const [user, courses] = await Promise.all([
    getSessionUser(),
    pool ? listCourseLocks(pool).catch(() => null) : null,
  ]);
  const isAdmin = user?.role === 'admin';

  function status(slug: string): CourseStatus {
    const course = courses?.find(item => item.slug === slug);
    if (!course) return 'unavailable';
    return course.lockedAt ? 'locked' : 'open';
  }

  return { isAdmin, status };
});

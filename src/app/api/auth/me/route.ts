import { NextResponse } from 'next/server';

import { getSessionUser } from '../../../../lib/auth';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const user = await getSessionUser();
    return NextResponse.json({
      user: user ? { sessionId: user.sessionId, displayName: user.displayName, role: user.role, avatarUrl: user.avatarUrl } : null,
    }, { headers: { 'Cache-Control': 'private, no-store' } });
  } catch {
    return NextResponse.json({ user: null });
  }
}

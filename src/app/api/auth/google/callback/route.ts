import { randomBytes, timingSafeEqual } from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';

import {
  hashSessionToken,
  SESSION_COOKIE,
  sessionCookieOptions,
} from '../../../../../lib/auth';
import { getPool } from '../../../../../lib/db';
import {
  GOOGLE_OAUTH_STATE_COOKIE,
  GOOGLE_OAUTH_VERIFIER_COOKIE,
  googleOAuthCookieOptions,
} from '../../../../../lib/googleOAuth';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

type GoogleTokenResponse = {
  access_token?: unknown;
};

type GoogleUserInfo = {
  sub?: unknown;
  email?: unknown;
  email_verified?: unknown;
  name?: unknown;
};

type AuthenticatedUser = {
  id: string;
  role: 'admin' | 'learner';
};

function hasMatchingState(expected: string | undefined, received: string | null): boolean {
  if (!expected || !received) return false;
  const expectedBuffer = Buffer.from(expected);
  const receivedBuffer = Buffer.from(received);
  return expectedBuffer.length === receivedBuffer.length
    && timingSafeEqual(expectedBuffer, receivedBuffer);
}

function redirectToLogin(request: NextRequest, authError: string) {
  const response = NextResponse.redirect(
    new URL(`/login?authError=${authError}`, request.url),
  );
  response.cookies.set(GOOGLE_OAUTH_STATE_COOKIE, '', googleOAuthCookieOptions(0));
  response.cookies.set(GOOGLE_OAUTH_VERIFIER_COOKIE, '', googleOAuthCookieOptions(0));
  return response;
}

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  if (searchParams.has('error')) {
    const error = searchParams.get('error');
    return redirectToLogin(request, error === 'access_denied' ? 'google_cancelled' : 'google_failed');
  }

  const code = searchParams.get('code');
  const receivedState = searchParams.get('state');
  const expectedState = request.cookies.get(GOOGLE_OAUTH_STATE_COOKIE)?.value;
  const verifier = request.cookies.get(GOOGLE_OAUTH_VERIFIER_COOKIE)?.value;
  const clientId = process.env.GOOGLE_CLIENT_ID;
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET;
  const redirectUri =
    process.env.GOOGLE_REDIRECT_URI ||
    new URL('/api/auth/google/callback', request.url).toString();

  if (!hasMatchingState(expectedState, receivedState) || !code || !verifier) {
    console.error('[auth/google] Missing or mismatched OAuth state/verifier/code', {
      hasExpectedState: Boolean(expectedState),
      hasReceivedState: Boolean(receivedState),
      hasCode: Boolean(code),
      hasVerifier: Boolean(verifier),
    });
    return redirectToLogin(request, 'google_failed');
  }
  if (!clientId || !clientSecret) {
    return redirectToLogin(request, 'google_not_configured');
  }

  try {
    const tokenResponse = await fetch('https://oauth2.googleapis.com/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        code,
        client_id: clientId,
        client_secret: clientSecret,
        redirect_uri: redirectUri,
        grant_type: 'authorization_code',
        code_verifier: verifier,
      }),
      cache: 'no-store',
    });
    if (!tokenResponse.ok) {
      console.error('[auth/google] Google token exchange failed:', tokenResponse.status);
      return redirectToLogin(request, 'google_failed');
    }

    const tokenPayload: GoogleTokenResponse = await tokenResponse.json();
    if (typeof tokenPayload.access_token !== 'string') {
      console.error('[auth/google] Google token response did not contain an access token.');
      return redirectToLogin(request, 'google_failed');
    }

    const userInfoResponse = await fetch('https://openidconnect.googleapis.com/v1/userinfo', {
      headers: { Authorization: `Bearer ${tokenPayload.access_token}` },
      cache: 'no-store',
    });
    if (!userInfoResponse.ok) {
      console.error('[auth/google] Google user info request failed:', userInfoResponse.status);
      return redirectToLogin(request, 'google_failed');
    }

    const userInfo: GoogleUserInfo = await userInfoResponse.json();
    const googleSub = typeof userInfo.sub === 'string' ? userInfo.sub : '';
    const email = typeof userInfo.email === 'string' ? userInfo.email.trim().toLowerCase() : '';
    const displayName = typeof userInfo.name === 'string' ? userInfo.name.trim() : '';
    if (
      !googleSub
      || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
      || userInfo.email_verified !== true
    ) {
      return redirectToLogin(request, 'google_unverified_email');
    }

    const pool = getPool();
    if (!pool) return redirectToLogin(request, 'google_database_unavailable');

    const client = await pool.connect();
    let transactionStarted = false;
    try {
      await client.query('BEGIN');
      transactionStarted = true;

      const linkedResult = await client.query<AuthenticatedUser>(
        `SELECT id, role
         FROM nguoi_dung
         WHERE google_sub = $1
         LIMIT 1
         FOR UPDATE`,
        [googleSub],
      );
      let user = linkedResult.rows[0];

      if (!user) {
        const emailResult = await client.query<AuthenticatedUser & { google_sub: string | null }>(
          `SELECT id, role, google_sub
           FROM nguoi_dung
           WHERE lower(email) = lower($1)
           LIMIT 1
           FOR UPDATE`,
          [email],
        );
        const emailUser = emailResult.rows[0];
        if (emailUser) {
          await client.query('ROLLBACK');
          transactionStarted = false;
          return redirectToLogin(request, 'google_email_in_use');
        }

        const created = await client.query<AuthenticatedUser>(
          `INSERT INTO nguoi_dung (email, password_hash, google_sub, display_name, role)
           VALUES ($1, NULL, $2, $3, 'learner')
           RETURNING id, role`,
          [email, googleSub, displayName || email.split('@')[0]],
        );
        user = created.rows[0];

        await client.query(
          'INSERT INTO cai_dat_nguoi_dung (user_id) VALUES ($1)',
          [user.id],
        );
        await client.query(
          `INSERT INTO khoa_hoc_nguoi_dung (user_id, course_id, status)
           SELECT $1, c.id, 'current'
           FROM khoa_hoc c
           WHERE c.slug = 'hsk-1' AND c.is_published
           LIMIT 1
           ON CONFLICT (user_id, course_id) DO UPDATE SET status = 'current'`,
          [user.id],
        );
      }

      const token = randomBytes(32).toString('base64url');
      await client.query(
        `INSERT INTO phien_dang_nhap (user_id, token_hash, expires_at)
         VALUES ($1, $2, now() + interval '30 days')`,
        [user.id, hashSessionToken(token)],
      );
      await client.query('COMMIT');
      transactionStarted = false;

      const response = NextResponse.redirect(
        new URL(user.role === 'admin' ? '/practice' : '/', request.url),
      );
      response.cookies.set(GOOGLE_OAUTH_STATE_COOKIE, '', googleOAuthCookieOptions(0));
      response.cookies.set(GOOGLE_OAUTH_VERIFIER_COOKIE, '', googleOAuthCookieOptions(0));
      response.cookies.set(SESSION_COOKIE, token, sessionCookieOptions());
      return response;
    } catch (error) {
      if (transactionStarted) {
        await client.query('ROLLBACK').catch((rollbackError: unknown) => {
          console.error('[auth/google] Failed to roll back account transaction:', rollbackError);
        });
      }
      console.error('[auth/google] Could not complete Google sign-in:', error);
      return redirectToLogin(request, 'google_failed');
    } finally {
      client.release();
    }
  } catch (error) {
    console.error('[auth/google] Google authentication request failed:', error);
    return redirectToLogin(request, 'google_failed');
  }
}

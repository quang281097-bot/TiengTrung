import { checkJsonMutation, privateJson } from '../../../../lib/adminAccess';
import { getSessionUser } from '../../../../lib/auth';
import { translateBatchZhToVi } from '../../../../lib/listeningTranslation';
import { buildSubtitleLinesFromRaw } from '../../../../lib/youtubeListening';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

type Cue = { start: number; end: number; hanzi: string; confidence: number };

export async function POST(request: Request) {
  const invalid = checkJsonMutation(request);
  if (invalid) return invalid;
  const local = process.env.NODE_ENV === 'development' && /^(localhost|127\.0\.0\.1)(:\d+)?$/.test(request.headers.get('host') ?? '');
  const token = process.env.LISTENING_WORKER_TOKEN;
  const endpoint = process.env.LISTENING_WORKER_URL || (local ? 'http://127.0.0.1:8765' : '');
  if (!endpoint || (!local && !token)) return privateJson({ error: 'offline' }, 503);
  if (!local && !(await getSessionUser())) return privateJson({ error: 'login' }, 401);

  if (Number(request.headers.get('content-length')) > 2_000_000) return privateJson({ error: 'invalid' }, 413);
  const body = await request.json().catch(() => null);
  const { videoId, jobId, offset = 0, frames } = body ?? {};
  const live = frames !== undefined;
  if (typeof videoId !== 'string' || !/^[A-Za-z0-9_-]{11}$/.test(videoId)
      || (live && (jobId !== undefined || offset !== 0 || !Array.isArray(frames)
        || frames.length < 1 || frames.length > 8 || !frames.every(frame =>
          Number.isFinite(frame?.at) && frame.at >= 0 && frame.at <= 7200
          && typeof frame.image === 'string' && frame.image.startsWith('/9j/') && frame.image.length <= 240000)))
      || (jobId !== undefined && (typeof jobId !== 'string' || !/^[a-f0-9]{32}$/.test(jobId)))
      || !Number.isSafeInteger(offset) || offset < 0 || offset > 40000) {
    return privateJson({ error: 'invalid' }, 400);
  }
  try {
    const path = live ? '/frames' : jobId ? `/jobs/${jobId}?offset=${offset}` : '/jobs';
    const res = await fetch(endpoint.replace(/\/$/, '') + path, {
      method: jobId ? 'GET' : 'POST',
      cache: 'no-store',
      signal: AbortSignal.timeout(8000),
      headers: {
        'Content-Type': 'application/json',
        'X-Listening-Worker': '1',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: jobId ? undefined : JSON.stringify(live ? { videoId, frames } : { videoId, refresh: body.refresh === true }),
    });
    if (!res.ok) return privateJson({ error: res.status === 429 ? 'busy' : 'offline' }, 503);
    const data = await res.json();
    if (!jobId && !live) return privateJson({ id: data.id });
    if (data.videoId !== videoId) return privateJson({ error: 'invalid' }, 404);
    const { stage, method, percent, seconds, duration, count, error } = data;
    const cues: Cue[] = data.cues;
    if (!Array.isArray(cues) || cues.length > 50 || !cues.every(cue =>
      typeof cue.hanzi === 'string' && /\p{Script=Han}/u.test(cue.hanzi)
      && Number.isFinite(cue.start) && Number.isFinite(cue.end) && cue.start >= 0 && cue.end > cue.start
    )) return privateJson({ error: 'invalid' }, 502);
    const clean = cues.map(cue => ({ ...cue, hanzi: cue.hanzi.replace(/^[#＃]+|[#＃]+$/g, '').trim() }));
    const meanings = await translateBatchZhToVi(clean.map(cue => cue.hanzi));
    const lines = buildSubtitleLinesFromRaw(clean.map((cue, i) => ({ ...cue, meaningVi: meanings[i] })))
      .map((line, i) => ({ ...line, index: offset + i, id: 'line-' + (offset + i + 1), confidence: cues[i].confidence }));
    return privateJson({ videoId, stage, method, percent, seconds, duration, count, error, lines });
  } catch {
    return privateJson({ error: 'offline' }, 503);
  }
}

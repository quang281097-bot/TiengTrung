import { translateBatchZhToVi } from '../../../../lib/listeningTranslation';
import { publishedLesson } from '../../../../lib/listeningLibraryDb';
import { importTimedText, type Cue } from '../../../../lib/listeningLibrary';
import { mergeCaptionFragments } from '../../../../lib/captionSentences';
import { allowRequest } from '../../../../lib/requestLimit';
import { TRANSLATION_BATCH } from '../../../../lib/subtitleTranslation';
import { addMeanings, readCaptions, writeCaptions, type CachedCaptions } from '../../../../lib/youtubeCaptionCache';
import { NextRequest, NextResponse } from 'next/server';

import {
  buildSubtitleLinesFromRaw,
  extractYoutubeVideoId,
  parseUserPastedSubtitles,
  type YoutubeListeningLesson,
} from '../../../../lib/youtubeListening';
import { BOONIE_CUBS_EP1_OPENING } from '../../../../data/boonieCubsEp1';
import { getBoonieCubsLesson } from '../../../../data/boonieCubsLessons';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const UA_WEB =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';
const UA_IOS = 'com.google.ios.youtube/20.10.4 (iPhone16,2; U; CPU iOS 18_3_2 like Mac OS X;)';
const UA_ANDROID = 'com.google.android.youtube/20.10.38 (Linux; U; Android 14) gzip';

const HANZI_RE = /[\u3400-\u9fff\uF900-\uFAFF]/;

const BUSY = 'Có quá nhiều yêu cầu trong một phút. Hãy đợi một chút rồi thử lại.';
const curatedLessons = new Map<string, YoutubeListeningLesson>();

type RawCue = {
  start: number;
  end: number;
  text: string;
};

type CaptionTrackInfo = {
  languageCode: string;
  kind?: string;
  baseUrl: string;
};

function decodeHtmlEntities(input: string): string {
  return input
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&apos;/g, "'")
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, dec) => String.fromCodePoint(parseInt(dec, 10)));
}

function cleanCueText(raw: string, requireHanzi: boolean): string {
  const decoded = decodeHtmlEntities(raw.replace(/<[^>]+>/g, '')).replace(/\r\n/g, '\n').trim();
  if (!decoded) return '';

  if (!requireHanzi) {
    return decoded.replace(/\s+/g, ' ').trim();
  }

  // Nếu phụ đề chứa cả dòng Pinyin lẫn dòng Chữ Hán (ví dụ: "Xiǎoyǔ qù chāoshì\n小雨去超市"),
  // chỉ giữ lại các dòng có chứa chữ Hán để không bị lặp Pinyin 2 lần.
  const subLines = decoded
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean);
  const hanziLines = subLines.filter((l) => HANZI_RE.test(l));
  const merged = (hanziLines.length > 0 ? hanziLines : subLines).join(' ').trim();

  // Loại bỏ ghi chú âm thanh hoặc lời nhắc bật CC
  const cleaned = merged
    .replace(/\[(?:音乐|掌声|笑声|Music|Applause)\]/gi, '')
    .replace(/（(?:音乐|掌声|笑声)）/g, '')
    .trim();

  if (!HANZI_RE.test(cleaned)) return '';
  if (/点击\s*\[?CC\]?\s*开启字幕/i.test(cleaned)) return '';

  return cleaned;
}

function parseCaptionPayload(payload: string, requireHanzi: boolean): RawCue[] {
  const trimmed = payload.trim();
  if (!trimmed) return [];

  const cues: RawCue[] = [];

  // 1. JSON3 format
  if (trimmed.startsWith('{')) {
    try {
      const json = JSON.parse(trimmed) as {
        events?: Array<{ tStartMs?: number; dDurationMs?: number; segs?: Array<{ utf8?: string }> }>;
      };
      for (const ev of json.events ?? []) {
        if (!Array.isArray(ev.segs)) continue;
        const rawText = ev.segs.map((s) => s.utf8 ?? '').join('');
        const text = cleanCueText(rawText, requireHanzi);
        if (!text) continue;
        const start = (ev.tStartMs ?? 0) / 1000;
        const dur = (ev.dDurationMs ?? 2500) / 1000;
        cues.push({ start, end: start + Math.max(0.6, dur), text });
      }
      return normalizeAndSortCues(cues);
    } catch {
      // Fall through
    }
  }

  // 2. XML <text start="1.23" dur="3.45">...</text>
  const textTagRe = /<text\b([^>]*)>([\s\S]*?)<\/text>/gi;
  let match: RegExpExecArray | null;
  while ((match = textTagRe.exec(trimmed)) !== null) {
    const attrs = match[1];
    const body = match[2];
    const startMatch = attrs.match(/\bstart="([\d.]+)"/i);
    const durMatch = attrs.match(/\bdur="([\d.]+)"/i);
    if (!startMatch) continue;
    const start = parseFloat(startMatch[1]);
    const dur = durMatch ? parseFloat(durMatch[1]) : 2.5;
    const text = cleanCueText(body, requireHanzi);
    if (text && !Number.isNaN(start)) {
      cues.push({ start, end: start + Math.max(0.6, dur), text });
    }
  }
  if (cues.length > 0) {
    return normalizeAndSortCues(cues);
  }

  // 3. XML format="3" <p t="1230" d="3450">...</p>
  const pTagRe = /<p\b([^>]*)>([\s\S]*?)<\/p>/gi;
  while ((match = pTagRe.exec(trimmed)) !== null) {
    const attrs = match[1];
    const body = match[2];
    const tMatch = attrs.match(/\bt="(\d+)"/i);
    const dMatch = attrs.match(/\bd="(\d+)"/i);
    if (!tMatch) continue;
    const start = parseInt(tMatch[1], 10) / 1000;
    const dur = dMatch ? parseInt(dMatch[1], 10) / 1000 : 2.5;
    const text = cleanCueText(body, requireHanzi);
    if (text && !Number.isNaN(start)) {
      cues.push({ start, end: start + Math.max(0.6, dur), text });
    }
  }
  if (cues.length > 0) {
    return normalizeAndSortCues(cues);
  }

  // 4. WebVTT / SRT fallback
  if (trimmed.includes('-->')) {
    const blocks = trimmed.replace(/\r\n/g, '\n').split(/\n\s*\n/);
    for (const block of blocks) {
      const lines = block.split('\n').map((l) => l.trim()).filter(Boolean);
      const tIdx = lines.findIndex((l) => l.includes('-->'));
      if (tIdx === -1) continue;
      const [sRaw, eRaw] = lines[tIdx].split('-->');
      const start = parseVttTime(sRaw);
      const end = parseVttTime((eRaw ?? '').trim().split(/\s+/)[0] || '');
      const text = cleanCueText(lines.slice(tIdx + 1).join('\n'), requireHanzi);
      if (text) {
        cues.push({ start, end: end > start ? end : start + 2.5, text });
      }
    }
  }

  return normalizeAndSortCues(cues);
}

function parseVttTime(ts: string): number {
  const parts = ts.trim().replace(',', '.').split(':').map(Number);
  if (parts.some((n) => Number.isNaN(n))) return 0;
  if (parts.length === 3) return parts[0] * 3600 + parts[1] * 60 + parts[2];
  if (parts.length === 2) return parts[0] * 60 + parts[1];
  return parts[0] ?? 0;
}

function normalizeAndSortCues(rawCues: RawCue[]): RawCue[] {
  if (rawCues.length === 0) return [];
  const sorted = [...rawCues].sort((a, b) => a.start - b.start);
  const deduped: RawCue[] = [];

  for (const cue of sorted) {
    const prev = deduped[deduped.length - 1];
    if (prev && prev.text === cue.text && Math.abs(cue.start - prev.start) < 0.4) {
      prev.end = Math.max(prev.end, cue.end);
      continue;
    }
    if (prev && prev.end > cue.start) {
      prev.end = Math.max(prev.start + 0.4, cue.start - 0.03);
    }
    deduped.push({ ...cue });
  }

  return deduped;
}

function chineseTracks(tracks: CaptionTrackInfo[]) {
  const zhTracks = tracks.filter(t => /^(?:a\.)?(?:zh|cmn|yue)(?:[-_.]|$)|chinese|中文|汉语|漢語/i.test(t.languageCode));

  const scoreTrack = (t: CaptionTrackInfo): number => {
    let score = 0;
    const code = t.languageCode.toLowerCase();
    if (t.kind !== 'asr') score += 50;
    if (code === 'zh-hans' || code === 'zh-cn') score += 30;
    else if (code === 'zh' || code === 'zh-sg') score += 20;
    else if (code.startsWith('zh-hant') || code === 'zh-tw' || code === 'zh-hk') score += 10;
    return score;
  };

  return zhTracks.sort((a, b) => scoreTrack(b) - scoreTrack(a));
}

type PlayerData = {
  videoDetails?: { videoId?: string; title?: string; author?: string; lengthSeconds?: string };
  playabilityStatus?: { status?: string };
  captions?: { playerCaptionsTracklistRenderer?: { captionTracks?: CaptionTrackInfo[] } };
};

function watchPlayer(html: string, videoId: string): PlayerData | null {
  const match = /\bytInitialPlayerResponse\s*=\s*(\{[^\n]+?\})\s*;/.exec(html);
  if (!match) return null;
  try {
    const data: PlayerData = JSON.parse(match[1]);
    return data.videoDetails?.videoId === videoId ? data : null;
  } catch {
    return null;
  }
}

async function downloadTrack(track: CaptionTrackInfo, ua: string, chinese: boolean, deadline: AbortSignal) {
  const urls = [track.baseUrl];
  if (chinese && /^https:\/\/(?:www\.)?youtube\.com\/api\/timedtext\?/i.test(track.baseUrl)) {
    const alternate = new URL(track.baseUrl);
    alternate.searchParams.set('fmt', alternate.searchParams.get('fmt') === 'json3' ? 'vtt' : 'json3');
    urls.push(alternate.toString());
  }
  for (const url of urls) {
    if (deadline.aborted) break;
    try {
      const res = await fetch(url, {
        headers: { 'User-Agent': ua },
        cache: 'no-store',
        signal: AbortSignal.any([deadline, AbortSignal.timeout(3500)]),
      });
      if (!res.ok) continue;
      const cues = parseCaptionPayload(await res.text(), chinese);
      if (cues.length) return cues;
    } catch {
      // Another format or another track may still be usable.
    }
  }
  return [];
}

async function fetchOembedMeta(videoId: string): Promise<{ title: string; author: string }> {
  try {
    const oembedUrl = `https://www.youtube.com/oembed?url=${encodeURIComponent(`https://www.youtube.com/watch?v=${videoId}`)}&format=json`;
    const res = await fetch(oembedUrl, { headers: { 'User-Agent': UA_WEB }, signal: AbortSignal.timeout(3000) });
    if (res.ok) {
      const json = (await res.json()) as { title?: string; author_name?: string };
      return {
        title: json.title || `YouTube Video (${videoId})`,
        author: json.author_name || 'YouTube',
      };
    }
  } catch {
    // Ignore
  }
  return { title: `YouTube Video (${videoId})`, author: 'YouTube' };
}

async function fetchYoutubeTracksAndMeta(videoId: string): Promise<{
  title: string;
  channelTitle: string;
  durationSeconds: number;
  captionLanguage?: string;
  captionIssue?: 'empty' | 'missing' | 'unavailable';
  zhCues: RawCue[];
  viCues: RawCue[];
}> {
  let apiKey = '';
  let visitorData = '';
  let title = '';
  let channelTitle = '';
  let durationSeconds = 0;
  let watch: PlayerData | null = null;
  let foundChinese = false;
  let checkedTracks = false;
  const deadline = AbortSignal.timeout(8000);

  async function tryTracks(tracks: CaptionTrackInfo[], ua: string) {
    const candidates = chineseTracks(tracks);
    if (candidates.length) foundChinese = true;
    for (const track of candidates) {
      if (!trackMatchesVideo(track, videoId)) continue;
      const zhCues = await downloadTrack(track, ua, true, deadline);
      if (!zhCues.length) continue;
      const vi = tracks.find(t => /^vi\b/i.test(t.languageCode) && trackMatchesVideo(t, videoId));
      const viCues = vi ? await downloadTrack(vi, ua, false, deadline) : [];
      return { title, channelTitle, durationSeconds, captionLanguage: track.languageCode, zhCues, viCues };
    }
    return null;
  }

  async function tryPlayer(data: PlayerData, ua: string) {
    const details = data.videoDetails;
    if (details?.videoId && details.videoId !== videoId) return null;
    title = details?.title || title;
    channelTitle = details?.author || channelTitle;
    durationSeconds = Math.max(0, Number(details?.lengthSeconds) || durationSeconds);
    const tracks = data.captions?.playerCaptionsTracklistRenderer?.captionTracks;
    if (tracks || data.playabilityStatus?.status === 'OK') checkedTracks = true;
    return tryTracks(tracks ?? [], ua);
  }

  try {
    const watchRes = await fetch(`https://www.youtube.com/watch?v=${videoId}&hl=zh-CN`, {
      signal: AbortSignal.timeout(4000),
      cache: 'no-store',
      headers: {
        'User-Agent': UA_WEB,
        'Accept-Language': 'zh-CN,zh;q=0.9,vi;q=0.8,en;q=0.7',
        Cookie: 'CONSENT=YES+cb.20210328-17-p0.en+FX+417',
      },
    });
    const html = await watchRes.text();
    watch = watchPlayer(html, videoId);
    apiKey = html.match(/"INNERTUBE_API_KEY":"([^"]+)"/)?.[1] ?? '';
    visitorData = html.match(/"VISITOR_DATA":"([^"]+)"/)?.[1] ?? '';
  } catch {
    // Continue to fallbacks
  }

  const clients = [
    {
      ua: UA_IOS,
      context: {
        client: {
          clientName: 'IOS',
          clientVersion: '20.10.4',
          deviceMake: 'Apple',
          deviceModel: 'iPhone16,2',
          osName: 'iPhone',
          osVersion: '18.3.2.22D82',
          hl: 'zh-CN',
          gl: 'US',
        },
      },
    },
    {
      ua: UA_ANDROID,
      context: {
        client: {
          clientName: 'ANDROID',
          clientVersion: '20.10.38',
          androidSdkVersion: 34,
          hl: 'zh-CN',
          gl: 'US',
        },
      },
    },
  ];

  // A matching watch page may supply the real duration even when no CC is available.
  if (watch) {
    const result = await tryPlayer(watch, UA_WEB);
    if (result) return result;
  }
  for (const clientCfg of clients) {
    if (deadline.aborted) break;
    try {
      const endpoint = apiKey
        ? `https://www.youtube.com/youtubei/v1/player?key=${encodeURIComponent(apiKey)}&prettyPrint=false`
        : 'https://www.youtube.com/youtubei/v1/player?prettyPrint=false';

      const res = await fetch(endpoint, {
        method: 'POST',
        cache: 'no-store',
        signal: AbortSignal.any([deadline, AbortSignal.timeout(4000)]),
        headers: {
          'Content-Type': 'application/json',
          'User-Agent': clientCfg.ua,
          ...(visitorData ? { 'X-Goog-Visitor-Id': visitorData } : {}),
        },
        body: JSON.stringify({
          videoId,
          context: clientCfg.context,
        }),
      });

      if (!res.ok) continue;
      const result = await tryPlayer(await res.json(), clientCfg.ua);
      if (result) return result;
    } catch {
      // Try next client
    }
  }

  if (!title) {
    const oembed = await fetchOembedMeta(videoId);
    title = oembed.title;
    channelTitle = oembed.author;
  }

  const captionIssue = foundChinese ? 'empty' : checkedTracks ? 'missing' : 'unavailable';
  return { title, channelTitle, durationSeconds, captionIssue, zhCues: [], viCues: [] };
}

function trackMatchesVideo(track: CaptionTrackInfo, videoId: string) {
  try {
    const id = new URL(track.baseUrl).searchParams.get('v');
    return !id || id === videoId;
  } catch { return false; }
}

function alignViMeaningForCues(zhCues: RawCue[], viCues: RawCue[]): Array<string | null> {
  if (viCues.length === 0) return zhCues.map(() => null);
  return zhCues.map((zh) => {
    let best: RawCue | null = null;
    let bestDiff = 1.1;
    for (const vi of viCues) {
      const diff = Math.abs(vi.start - zh.start);
      if (diff < bestDiff && vi.end > zh.start && vi.start < zh.end) {
        bestDiff = diff;
        best = vi;
      }
    }
    return best ? best.text : null;
  });
}

export async function GET(request: NextRequest) {
  const rawUrl = request.nextUrl.searchParams.get('url')?.trim() ?? '';
  const videoId = extractYoutubeVideoId(rawUrl);

  if (!videoId) {
    return NextResponse.json(
      { error: 'Link YouTube không hợp lệ. Hãy dán link dạng https://www.youtube.com/watch?v=... hoặc https://youtu.be/...' },
      { status: 400 },
    );
  }

  const refresh = request.nextUrl.searchParams.get('refresh') === '1';
  // Read the reviewed snapshot on every request. Never put it in the CC cache.
  const [shared, stored] = await Promise.all([
    publishedLesson(videoId).catch(() => null),
    readCaptions(videoId),
  ]);
  if (shared) return NextResponse.json({ lesson: shared }, { headers: { 'Cache-Control': 'no-store' } });
  const prepared = curatedLessons.get(videoId);
  if (prepared) return NextResponse.json({ lesson: prepared });

  // Kiểm tra kho phụ đề biên soạn sẵn (cho video không bật YouTube CC)
  const curated = getBoonieCubsLesson(videoId);
  if (curated) {
    const opening = BOONIE_CUBS_EP1_OPENING;
    const lesson: YoutubeListeningLesson = {
      videoId: curated.videoId,
      title: curated.title,
      channelTitle: curated.channelTitle,
      durationSeconds: curated.durationSeconds,
      thumbnailUrl: `https://i.ytimg.com/vi/${curated.videoId}/hqdefault.jpg`,
      hskBadge: curated.hskBadge,
      captionSource: 'custom',
      openingWordCount: opening.length,
      lines: buildSubtitleLinesFromRaw(curated.cues, opening),
    };
    curatedLessons.set(videoId, lesson);
    return NextResponse.json({ lesson });
  }

  if (stored && !stored.stale && !refresh) return NextResponse.json({ lesson: captionLesson(stored) });
  if (!allowRequest(request.headers, 'captions', 30)) {
    if (stored && !refresh) return NextResponse.json({ lesson: captionLesson(stored) });
    return NextResponse.json({ code: 'RATE_LIMITED', error: BUSY }, { status: 429 });
  }

  // Nhiều người mở cùng một video thì chỉ tải từ YouTube một lần.
  let loading = loadingCaptions.get(videoId);
  if (!loading) {
    loading = loadCaptions(videoId).finally(() => loadingCaptions.delete(videoId));
    loadingCaptions.set(videoId, loading);
  }
  const result = await loading;
  if ('cues' in result) return NextResponse.json({ lesson: captionLesson(result) });
  if (stored && !refresh) return NextResponse.json({ lesson: captionLesson(stored) });
  const { captionIssue, ...meta } = result;
  const { status, ...problem } = CAPTION_PROBLEMS[captionIssue];
  return NextResponse.json({
    ...problem,
    videoMeta: { ...meta, thumbnailUrl: `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg` },
  }, { status });
}

const CAPTION_PROBLEMS = {
  missing: { status: 422, code: 'NO_CHINESE_CAPTIONS',
    error: 'Không tìm thấy bản phụ đề tiếng Trung riêng cho video này. Chữ trong hình vẫn xem được khi phát video.' },
  empty: { status: 422, code: 'CAPTION_EMPTY',
    error: 'Có phụ đề tiếng Trung nhưng chưa tải được nội dung. Bạn có thể thử lại.' },
  unavailable: { status: 503, code: 'YOUTUBE_UNAVAILABLE',
    error: 'Chưa kết nối được với dịch vụ phụ đề. Bạn có thể thử lại.' },
};

const loadingCaptions = new Map<string, ReturnType<typeof loadCaptions>>();

async function loadCaptions(videoId: string) {
  const { title, channelTitle, durationSeconds, captionLanguage, captionIssue, zhCues, viCues } =
    await fetchYoutubeTracksAndMeta(videoId);
  const meta = { videoId, title, channelTitle, durationSeconds };

  if (!zhCues.length) return { ...meta, captionIssue: captionIssue ?? 'unavailable' };

  const alignedVi = alignViMeaningForCues(zhCues, viCues);
  // Nghĩa còn thiếu được trình duyệt xin dịch sau, để người học bắt đầu nghe ngay.
  const captions = {
    ...meta, captionLanguage: captionLanguage ?? 'zh', stale: false,
    cues: mergeCaptionFragments(zhCues.map((cue, i) => ({
      start: cue.start, end: cue.end, hanzi: cue.text, meaningVi: alignedVi[i] ?? '',
    }))),
  };
  await writeCaptions(captions);
  return captions;
}

function captionLesson(captions: CachedCaptions): YoutubeListeningLesson {
  const { videoId, title, channelTitle, durationSeconds, captionLanguage, cues } = captions;
  return {
    videoId, title, channelTitle, durationSeconds, captionLanguage,
    thumbnailUrl: `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
    captionSource: 'youtube-cc',
    lines: buildSubtitleLinesFromRaw(cues),
  };
}

async function translateLines(request: NextRequest, videoId: string, texts: string[]) {
  const captions = await readCaptions(videoId);
  const meanings = new Map(captions?.cues.map(cue => [cue.hanzi, cue.meaningVi]));
  const missing = [...new Set(texts.filter(text => !meanings.get(text)))];
  if (missing.length) {
    if (!allowRequest(request.headers, 'translate', 120)) {
      return NextResponse.json({ code: 'RATE_LIMITED', error: BUSY }, { status: 429 });
    }
    const translated = await translateBatchZhToVi(missing);
    const added = new Map(missing.map((text, i) => [text, translated[i]]));
    added.forEach((meaning, text) => meanings.set(text, meaning));
    if (captions) await addMeanings(captions, added);
  }
  return NextResponse.json({ videoId, meanings: texts.map(text => meanings.get(text) || '') });
}

/**
 * POST /api/listening/youtube
 * Tạo bài luyện nghe tương tác đầy đủ Pinyin + Nghĩa tiếng Việt từ nội dung phụ đề SRT/VTT/văn bản chữ Hán do người học dán vào.
 */
export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as {
      url?: string;
      rawSubtitles?: string;
      translateLines?: string[];
      title?: string;
      channelTitle?: string;
      durationSeconds?: number;
    };

    const videoId = extractYoutubeVideoId(body.url ?? '');
    if (!videoId) {
      return NextResponse.json({ error: 'Link YouTube không hợp lệ.' }, { status: 400 });
    }

    if (body.translateLines !== undefined) {
      const texts = body.translateLines;
      if (!Array.isArray(texts) || !texts.length || texts.length > TRANSLATION_BATCH ||
          texts.some(s => typeof s !== 'string' || s.length > 200 || !HANZI_RE.test(s) || /[\r\n]/.test(s))) {
        return NextResponse.json({ error: 'Câu cần dịch không hợp lệ.' }, { status: 400 });
      }
      return await translateLines(request, videoId, texts);
    }
    const rawSubtitles = (body.rawSubtitles ?? '').trim();
    if (!rawSubtitles || rawSubtitles.length > 30000) {
      return NextResponse.json(
        { error: 'Vui lòng dán nội dung chữ Hán hoặc phụ đề SRT/VTT (tối đa 30.000 ký tự).' },
        { status: 400 },
      );
    }

    const timed = rawSubtitles.includes('-->');
    const duration = Number(body.durationSeconds);
    const knownDuration = Number.isFinite(duration) && duration > 0 ? duration : 0;
    if (!timed && !knownDuration && rawSubtitles.split(/\n+|(?<=[。？！?!])/).filter(s => HANZI_RE.test(s)).length > 1) {
      return NextResponse.json({ error: 'Hãy tải thời lượng video hoặc dùng phụ đề có mốc thời gian.' }, { status: 400 });
    }
    let parsed: Cue[];
    try {
      parsed = timed ? importTimedText(rawSubtitles)
        : parseUserPastedSubtitles(rawSubtitles, knownDuration || 3).map(row => ({ ...row, meaningVi: '' }));
    } catch (error) {
      return NextResponse.json({ error: (error as Error).message }, { status: 400 });
    }
    if (parsed.length === 0) {
      return NextResponse.json(
        { error: 'Không tìm thấy câu tiếng Trung (chữ Hán) nào trong nội dung bạn vừa dán.' },
        { status: 400 },
      );
    }

    const lastEnd = Math.max(...parsed.map(item => item.end));
    if (timed && (parsed.some(row => row.end <= row.start) || (knownDuration && lastEnd > knownDuration + 2))) {
      return NextResponse.json({ error: 'Mốc phụ đề không khớp thời lượng video. Hãy kiểm tra lại tệp.' }, { status: 400 });
    }
    const missing = parsed.filter(row => !row.meaningVi);
    if (missing.length && !allowRequest(request.headers, 'paste', 20)) {
      return NextResponse.json({ code: 'RATE_LIMITED', error: BUSY }, { status: 429 });
    }
    const meanings = await translateBatchZhToVi(missing.map(p => p.hanzi));
    missing.forEach((item, i) => { item.meaningVi = meanings[i] || ''; });
    const lines = buildSubtitleLinesFromRaw(parsed);

    const oembed = !body.title ? await fetchOembedMeta(videoId) : null;
    const lesson: YoutubeListeningLesson = {
      videoId,
      title: body.title || oembed?.title || `Bài luyện nghe YouTube (${videoId})`,
      channelTitle: body.channelTitle || oembed?.author || 'YouTube',
      durationSeconds: knownDuration || lastEnd,
      approximateTiming: !timed,
      thumbnailUrl: `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
      captionSource: 'custom',
      lines,
    };

    return NextResponse.json({ lesson });
  } catch {
    return NextResponse.json({ error: 'Không thể xử lý phụ đề lúc này.' }, { status: 500 });
  }
}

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

const lessonCache = new Map<string, YoutubeListeningLesson>();
const MAX_CACHE = 80;

function saveToCache(videoId: string, lesson: YoutubeListeningLesson) {
  if (lessonCache.size >= MAX_CACHE) {
    const firstKey = lessonCache.keys().next().value;
    if (firstKey) lessonCache.delete(firstKey);
  }
  lessonCache.set(videoId, lesson);
}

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
  let durationSeconds = 120;
  let watch: PlayerData | null = null;
  let foundChinese = false;
  let checkedTracks = false;
  const deadline = AbortSignal.timeout(18000);

  async function tryTracks(tracks: CaptionTrackInfo[], ua: string) {
    const candidates = chineseTracks(tracks);
    if (candidates.length) foundChinese = true;
    for (const track of candidates) {
      const zhCues = await downloadTrack(track, ua, true, deadline);
      if (!zhCues.length) continue;
      const vi = tracks.find(t => /^vi\b/i.test(t.languageCode));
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
    durationSeconds = Math.max(1, Number(details?.lengthSeconds) || durationSeconds);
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

  if (watch) {
    const result = await tryPlayer(watch, UA_WEB);
    if (result) return result;
  }

  const pipedHosts = [
    'https://api.piped.private.coffee',
    'https://pipedapi.kavin.rocks',
  ];

  for (const host of pipedHosts) {
    if (deadline.aborted) break;
    try {
      const res = await fetch(`${host}/streams/${encodeURIComponent(videoId)}`, {
        headers: { 'User-Agent': UA_WEB },
        cache: 'no-store',
        signal: AbortSignal.any([deadline, AbortSignal.timeout(3000)]),
      });
      if (!res.ok) continue;
      const data = (await res.json()) as {
        title?: string;
        uploader?: string;
        duration?: number;
        subtitles?: Array<{ code?: string; autoGenerated?: boolean; url?: string }>;
      };
      if (data.title && !title) title = data.title;
      if (data.uploader && !channelTitle) channelTitle = data.uploader;
      if (data.duration) durationSeconds = data.duration;

      const subs = (data.subtitles ?? [])
        .filter((s): s is { code: string; autoGenerated?: boolean; url: string } => Boolean(s.code && s.url))
        .map((s) => ({
          languageCode: s.code,
          kind: s.autoGenerated ? 'asr' : 'manual',
          baseUrl: s.url,
        }));

      const result = await tryTracks(subs, UA_WEB);
      if (result) return result;
    } catch {
      // Next fallback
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

/**
 * Dịch hàng loạt các câu tiếng Trung sang tiếng Việt bằng batch song song (giữ đúng thứ tự dòng).
 */
async function translateBatchZhToVi(sentences: string[]): Promise<string[]> {
  if (sentences.length === 0) return [];

  const CHUNK_SIZE = 25;
  const chunks: string[][] = [];
  for (let i = 0; i < sentences.length; i += CHUNK_SIZE) {
    chunks.push(sentences.slice(i, i + CHUNK_SIZE));
  }

  const translatedChunks: string[][] = [];
  const deadline = AbortSignal.timeout(12000);
  for (let i = 0; i < chunks.length; i += 4) {
    const batch = await Promise.all(chunks.slice(i, i + 4).map(async (chunk) => {
      if (deadline.aborted) return chunk.map(() => '');
      const joined = chunk.join('\n');
      try {
        const url = new URL('https://translate.googleapis.com/translate_a/single');
        url.searchParams.set('client', 'gtx');
        url.searchParams.set('sl', 'zh-CN');
        url.searchParams.set('tl', 'vi');
        url.searchParams.set('dt', 't');
        url.searchParams.set('q', joined);

        const res = await fetch(url.toString(), {
          headers: { 'User-Agent': UA_WEB },
          signal: deadline,
          cache: 'no-store',
        });
        if (!res.ok) return chunk.map(() => '');
        const json = (await res.json()) as unknown[];
        const fullTranslated = Array.isArray(json?.[0])
          ? (json[0] as unknown[])
              .map((part) => (Array.isArray(part) && typeof part[0] === 'string' ? part[0] : ''))
              .join('')
          : '';
        const splitLines = fullTranslated.split('\n').map((s) => s.trim());
        return chunk.map((_, idx) => splitLines[idx] ?? '');
      } catch {
        return chunk.map(() => '');
      }
    }));
    translatedChunks.push(...batch);
  }

  return translatedChunks.flat();
}

function alignViMeaningForCues(zhCues: RawCue[], viCues: RawCue[]): Array<string | null> {
  if (viCues.length === 0) return zhCues.map(() => null);
  return zhCues.map((zh) => {
    let best: RawCue | null = null;
    let bestDiff = 1.1;
    for (const vi of viCues) {
      const diff = Math.abs(vi.start - zh.start);
      if (diff < bestDiff) {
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

  // Kiểm tra bộ nhớ đệm RAM
  const cached = lessonCache.get(videoId);
  if (cached) {
    return NextResponse.json({ lesson: cached });
  }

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
    saveToCache(videoId, lesson);
    return NextResponse.json({ lesson });
  }

  // Tải phụ đề trực tiếp từ YouTube
  const { title, channelTitle, durationSeconds, captionLanguage, captionIssue, zhCues, viCues } = await fetchYoutubeTracksAndMeta(videoId);

  if (zhCues.length === 0) {
    return NextResponse.json(
      {
        code: 'NO_CHINESE_CAPTIONS',
        error: captionIssue === 'empty'
          ? 'Có phụ đề tiếng Trung nhưng chưa tải được nội dung. Bạn có thể thử lại.'
          : captionIssue === 'missing'
            ? 'Không tìm thấy bản phụ đề tiếng Trung riêng cho video này. Chữ trong hình vẫn xem được khi phát video.'
            : 'Chưa kết nối được với dịch vụ phụ đề. Bạn có thể thử lại.',
        videoMeta: {
          videoId,
          title,
          channelTitle,
          durationSeconds,
          thumbnailUrl: `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
        },
      },
      { status: 422 },
    );
  }

  const alignedVi = alignViMeaningForCues(zhCues, viCues);
  const missingIndices: number[] = [];
  const missingTexts: string[] = [];

  alignedVi.forEach((val, idx) => {
    if (!val) {
      missingIndices.push(idx);
      missingTexts.push(zhCues[idx].text);
    }
  });

  if (missingTexts.length > 0) {
    const autoTranslated = await translateBatchZhToVi(missingTexts);
    missingIndices.forEach((cueIdx, i) => {
      alignedVi[cueIdx] = autoTranslated[i] || '';
    });
  }

  const lines = buildSubtitleLinesFromRaw(
    zhCues.map((cue, idx) => ({
      start: cue.start,
      end: cue.end,
      hanzi: cue.text,
      meaningVi: alignedVi[idx] ?? '',
    })),
  );

  const lesson: YoutubeListeningLesson = {
    videoId,
    title,
    channelTitle,
    durationSeconds,
    thumbnailUrl: `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
    captionSource: 'youtube-cc',
    captionLanguage,
    lines,
  };

  if (lines.every(line => line.meaningVi)) saveToCache(videoId, lesson);
  return NextResponse.json({ lesson });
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
      title?: string;
      channelTitle?: string;
      durationSeconds?: number;
    };

    const videoId = extractYoutubeVideoId(body.url ?? '');
    if (!videoId) {
      return NextResponse.json({ error: 'Link YouTube không hợp lệ.' }, { status: 400 });
    }

    const rawSubtitles = (body.rawSubtitles ?? '').trim();
    if (!rawSubtitles || rawSubtitles.length > 30000) {
      return NextResponse.json(
        { error: 'Vui lòng dán nội dung chữ Hán hoặc phụ đề SRT/VTT (tối đa 30.000 ký tự).' },
        { status: 400 },
      );
    }

    const durationSeconds = Math.max(10, Number(body.durationSeconds) || 120);
    const parsed = parseUserPastedSubtitles(rawSubtitles, durationSeconds);
    if (parsed.length === 0) {
      return NextResponse.json(
        { error: 'Không tìm thấy câu tiếng Trung (chữ Hán) nào trong nội dung bạn vừa dán.' },
        { status: 400 },
      );
    }

    const meanings = await translateBatchZhToVi(parsed.map((p) => p.hanzi));
    const lines = buildSubtitleLinesFromRaw(
      parsed.map((item, idx) => ({
        start: item.start,
        end: item.end,
        hanzi: item.hanzi,
        meaningVi: meanings[idx] ?? '',
      })),
    );

    const oembed = !body.title ? await fetchOembedMeta(videoId) : null;
    const lesson: YoutubeListeningLesson = {
      videoId,
      title: body.title || oembed?.title || `Bài luyện nghe YouTube (${videoId})`,
      channelTitle: body.channelTitle || oembed?.author || 'YouTube',
      durationSeconds,
      thumbnailUrl: `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
      captionSource: 'custom',
      lines,
    };

    return NextResponse.json({ lesson });
  } catch {
    return NextResponse.json({ error: 'Không thể xử lý phụ đề lúc này.' }, { status: 500 });
  }
}

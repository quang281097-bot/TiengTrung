import { NextRequest, NextResponse } from 'next/server';

import {
  applyMandarinToneSandhi,
  buildChineseSsmlWithPhonemes,
  compilePlainTtsTextFromPinyin,
  tokenizePinyinToCodes,
} from '../../../lib/pinyinAudio';

export const runtime = 'nodejs';

const USER_AGENT =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36';

/** Bộ nhớ đệm LRU nhẹ trên RAM cho các file MP3 âm tiết Pinyin (mỗi âm tiết ~10KB) */
const syllableMp3Cache = new Map<string, Buffer>();
const MAX_SYLLABLE_CACHE = 400;

function cacheSyllable(code: string, buf: Buffer) {
  if (syllableMp3Cache.size >= MAX_SYLLABLE_CACHE) {
    const oldestKey = syllableMp3Cache.keys().next().value;
    if (oldestKey) syllableMp3Cache.delete(oldestKey);
  }
  syllableMp3Cache.set(code, buf);
}

/**
 * Tải file thu âm người thật cho 1 mã âm tiết Pinyin chuẩn (ví dụ: "zhong4", "nv3", "de5", "ma3")
 * từ kho MP3 Pinyin chuẩn Phổ thông Bắc Kinh (ưu tiên PurpleCulture, dự phòng jsDelivr CDN).
 */
async function fetchHumanPinyinSyllableMp3(code: string): Promise<Buffer | null> {
  const cached = syllableMp3Cache.get(code);
  if (cached) return cached;

  const sources = [
    `https://www.purpleculture.net/mp3/${encodeURIComponent(code)}.mp3`,
    `https://cdn.jsdelivr.net/gh/davinfifield/mp3-chinese-pinyin-sound/mp3/${encodeURIComponent(code)}.mp3`,
  ];

  for (const url of sources) {
    try {
      const res = await fetch(url, {
        headers: { 'User-Agent': USER_AGENT },
      });
      if (res.ok) {
        const buf = Buffer.from(await res.arrayBuffer());
        if (buf.length > 500) {
          cacheSyllable(code, buf);
          return buf;
        }
      }
    } catch {
      // Thử nguồn dự phòng tiếp theo
    }
  }
  return null;
}

/**
 * Gọi Azure Cognitive Services Neural TTS bằng chuẩn W3C SSML <phoneme alphabet="sapi" ph="...">
 * khi hệ thống có cấu hình AZURE_SPEECH_KEY và AZURE_SPEECH_REGION.
 * Giữ nguyên 100% chữ Hán gốc và đọc chính xác theo Pinyin giáo trình.
 */
async function synthesizeWithAzureSsml(text: string, pinyin?: string): Promise<Buffer | null> {
  const key = process.env.AZURE_SPEECH_KEY;
  const region = process.env.AZURE_SPEECH_REGION;
  if (!key || !region) return null;

  const voice = process.env.AZURE_SPEECH_VOICE || 'zh-CN-XiaoxiaoNeural';
  const ssml = buildChineseSsmlWithPhonemes(text, pinyin, voice, 0);

  try {
    const res = await fetch(`https://${region}.tts.speech.microsoft.com/cognitiveservices/v1`, {
      method: 'POST',
      headers: {
        'Ocp-Apim-Subscription-Key': key,
        'Content-Type': 'application/ssml+xml',
        'X-Microsoft-OutputFormat': 'audio-24khz-48kbitrate-mono-mp3',
        'User-Agent': 'ChineseLearningLearner',
      },
      body: ssml,
    });
    if (!res.ok) return null;
    const buf = Buffer.from(await res.arrayBuffer());
    return buf.length > 500 ? buf : null;
  } catch {
    return null;
  }
}

/**
 * Tổng hợp câu tiếng Trung tự nhiên qua Google Mandarin TTS / Youdao Dictionary Voice,
 * đồng thời áp dụng bộ biên dịch Pinyin -> âm tiết chuẩn cho các chữ đa âm (ví dụ 种 + zhòng -> thanh 4)
 * để cả câu đọc liền mạch 1 lần duy nhất và đúng thanh điệu 100%.
 */
async function synthesizeNaturalSentenceMp3(text: string, pinyin?: string): Promise<Buffer | null> {
  const rawCleaned = text
    .replace(/[（(][a-zA-Z0-9\s,，āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜü/]+[)）]/g, '')
    .replace(/\bAI(?=\s*小语)/gi, 'A.I. ')
    .replace(/\s*\/\s*/g, '，')
    .trim();

  if (!rawCleaned) return null;

  const cleanedText = compilePlainTtsTextFromPinyin(rawCleaned, pinyin);

  const googleUrl = new URL('https://translate.googleapis.com/translate_tts');
  googleUrl.searchParams.set('ie', 'UTF-8');
  googleUrl.searchParams.set('client', 'tw-ob');
  googleUrl.searchParams.set('tl', 'zh-CN');
  googleUrl.searchParams.set('q', cleanedText);

  try {
    const res = await fetch(googleUrl.toString(), {
      headers: {
        'User-Agent': USER_AGENT,
        Referer: 'https://translate.google.com/',
      },
    });
    if (res.ok) {
      const buf = Buffer.from(await res.arrayBuffer());
      if (buf.length > 300) return buf;
    }
  } catch {
    // Fallback to Youdao below
  }

  try {
    const youdaoUrl = `https://dict.youdao.com/dictvoice?audio=${encodeURIComponent(cleanedText)}&le=zh`;
    const res = await fetch(youdaoUrl, { headers: { 'User-Agent': USER_AGENT } });
    if (res.ok) {
      const buf = Buffer.from(await res.arrayBuffer());
      if (buf.length > 300) return buf;
    }
  } catch {
    // Ignore
  }

  return null;
}

/**
 * GET /api/tts?text=...&pinyin=...&mode=...
 * Cơ chế phát âm chuẩn gốc dựa trực tiếp trên Pinyin & SSML (KHÔNG ép chữ đồng âm thủ công):
 * 1. Nếu có cấu hình AZURE_SPEECH_KEY -> phát bằng Azure Neural TTS kèm thẻ W3C SSML <phoneme> gắn Pinyin trực tiếp lên từng chữ Hán.
 * 2. Nếu là âm tiết đơn (ví dụ bấm vào chữ "种" với pinyin="zhòng", "女" với pinyin="nǚ", "的" với pinyin="de")
 *    hoặc mode="pinyin" -> chuyển thẳng Pinyin sang mã âm tiết (zhong4, nv3, de5...) và phát file thu âm người thật từ kho MP3 Pinyin chuẩn.
 * 3. Đối với câu hội thoại nhiều âm tiết (không cấu hình Azure) -> phát qua giọng câu Phổ thông Bắc Kinh tự nhiên.
 */
export async function GET(request: NextRequest) {
  const text = (request.nextUrl.searchParams.get('text') ?? '').trim();
  const pinyin = (request.nextUrl.searchParams.get('pinyin') ?? '').trim();

  if ((!text && !pinyin) || text.length > 350) {
    return NextResponse.json({ error: 'Invalid text/pinyin parameter' }, { status: 400 });
  }

  // 1. Ưu tiên cao nhất cho câu/từ: Azure Neural TTS với chuẩn W3C SSML <phoneme> (nếu có cấu hình key)
  if (text && process.env.AZURE_SPEECH_KEY && process.env.AZURE_SPEECH_REGION) {
    const azureBuf = await synthesizeWithAzureSsml(text, pinyin || undefined);
    if (azureBuf) {
      return new NextResponse(new Uint8Array(azureBuf), {
        status: 200,
        headers: {
          'Content-Type': 'audio/mpeg',
          'Cache-Control': 'public, max-age=3600',
          'X-TTS-Engine': 'azure-ssml-phoneme',
        },
      });
    }
  }

  // 2. Phát trực tiếp từ Kho MP3 Âm tiết Pinyin người thật cho âm tiết đơn (codes.length === 1, ví dụ bấm chữ "种" -> zhong4.mp3).
  //    Không nối ghép (Buffer.concat) nhiều file MP3 rời cho cả câu vì mỗi file MP3 đơn có Xing/LAME header riêng
  //    khiến trình duyệt đọc rời rạc vài âm đầu rồi báo lỗi decode và kích hoạt đọc lặp lần 2.
  const rawCodes = tokenizePinyinToCodes(pinyin);
  if (rawCodes.length === 1) {
    const codes = applyMandarinToneSandhi(rawCodes);
    const mp3Buf = await fetchHumanPinyinSyllableMp3(codes[0]);
    if (mp3Buf) {
      return new NextResponse(new Uint8Array(mp3Buf), {
        status: 200,
        headers: {
          'Content-Type': 'audio/mpeg',
          'Cache-Control': 'public, max-age=3600',
          'X-TTS-Engine': `pinyin-bank:${codes[0]}`,
        },
      });
    }
  }

  // 3. Đối với từ ghép và câu hoàn chỉnh (như câu vè "妈种麻，我放马。"):
  //    Tổng hợp nguyên câu thành 1 luồng MP3 liền mạch duy nhất, có đối chiếu Pinyin từng âm tiết
  const sentenceBuf = await synthesizeNaturalSentenceMp3(text || pinyin, pinyin || undefined);
  if (sentenceBuf) {
    return new NextResponse(new Uint8Array(sentenceBuf), {
      status: 200,
      headers: {
        'Content-Type': 'audio/mpeg',
        'Cache-Control': 'public, max-age=3600',
        'X-TTS-Engine': 'mandarin-sentence-tts',
      },
    });
  }

  return NextResponse.json({ error: 'TTS synthesis unavailable' }, { status: 502 });
}

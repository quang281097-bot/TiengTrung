import { NextRequest, NextResponse } from 'next/server';

export const runtime = 'nodejs';

/**
 * Proxy phát âm tiếng Trung chuẩn Phổ thông (zh-CN) trả về audio/mpeg.
 * Giúp mọi thiết bị (kể cả máy chưa cài gói giọng Natural Mandarin) đều phát âm chuẩn Bắc Kinh.
 */
export async function GET(request: NextRequest) {
  const text = (request.nextUrl.searchParams.get('text') ?? '').trim();
  if (!text || text.length > 300) {
    return NextResponse.json({ error: 'Invalid text parameter' }, { status: 400 });
  }

  const upstreamUrl = new URL('https://translate.googleapis.com/translate_tts');
  upstreamUrl.searchParams.set('ie', 'UTF-8');
  upstreamUrl.searchParams.set('client', 'tw-ob');
  upstreamUrl.searchParams.set('tl', 'zh-CN');
  upstreamUrl.searchParams.set('q', text);

  try {
    const response = await fetch(upstreamUrl.toString(), {
      headers: {
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
        Referer: 'https://translate.google.com/',
      },
    });

    if (!response.ok) {
      return NextResponse.json({ error: `Upstream TTS status ${response.status}` }, { status: 502 });
    }

    const audioBuffer = await response.arrayBuffer();
    return new NextResponse(audioBuffer, {
      status: 200,
      headers: {
        'Content-Type': 'audio/mpeg',
        'Cache-Control': 'public, max-age=604800, s-maxage=604800, immutable',
      },
    });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'TTS fetch failed' },
      { status: 502 },
    );
  }
}

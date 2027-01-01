import type { ListeningSubtitleLine, YoutubeListeningLesson } from './youtubeListening';

export const TRANSLATION_BATCH = 20;

/** Phụ đề người học tự nhập ở lại trên máy. Chỉ tự dịch lời thoại lấy từ CC hoặc máy chủ nhận diện. */
export function canAutoTranslate(lesson: YoutubeListeningLesson | null): lesson is YoutubeListeningLesson {
  return lesson?.captionSource === 'youtube-cc' || lesson?.captionSource === 'speech';
}

export function translatable(line: ListeningSubtitleLine) {
  return !line.meaningVi.trim() && line.hanzi.length <= 200
    && /[\u3400-\u9fff\uF900-\uFAFF]/.test(line.hanzi) && !/[\r\n]/.test(line.hanzi);
}

/** Dịch từ câu đang nghe trở đi, sau đó mới quay lại phần trước. */
export function nextTranslationBatch(lines: ListeningSubtitleLine[], active: number, tried: Set<string>) {
  const waiting = lines.filter(line => translatable(line) && !tried.has(line.id));
  return [...waiting.filter(line => line.index >= active), ...waiting.filter(line => line.index < active)]
    .slice(0, TRANSLATION_BATCH);
}

/** Bỏ qua câu đã bị sửa trong lúc chờ dịch. */
export function applyMeanings(lesson: YoutubeListeningLesson, batch: ListeningSubtitleLine[], meanings: string[]) {
  const results = new Map(batch.map((line, i) => [line.id, { hanzi: line.hanzi, meaning: meanings[i]?.trim() }]));
  return { ...lesson, lines: lesson.lines.map(line => {
    const result = results.get(line.id);
    return result?.meaning && result.hanzi === line.hanzi && !line.meaningVi.trim()
      ? { ...line, meaningVi: result.meaning } : line;
  }) };
}

export async function requestMeanings(videoId: string, lines: ListeningSubtitleLine[], signal: AbortSignal) {
  const res = await fetch('/api/listening/youtube', {
    method: 'POST', signal, headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ url: videoId, translateLines: lines.map(line => line.hanzi) }),
  });
  const data = await res.json();
  if (!res.ok || data.videoId !== videoId || !Array.isArray(data.meanings) || data.meanings.length !== lines.length) {
    throw new Error('Translation unavailable');
  }
  return data.meanings as string[];
}

import type { ListeningSubtitleLine, YoutubeListeningLesson } from './youtubeListening';

const stages = {
  queued: 'Đang chờ xử lý',
  download: 'Đang tải hình ảnh video',
  ocr: 'Đang đọc chữ tiếng Trung trong video',
  speech: 'Đang nhận diện lời thoại',
  done: 'Đang hoàn tất Pinyin và bản dịch',
};

export type RecognitionProgress = {
  stage: keyof typeof stages;
  percent: number;
  count: number;
  seconds: number;
  duration: number;
};

export function progressLabel(progress: RecognitionProgress) {
  return stages[progress.stage];
}

const errors: Record<string, string> = {
  offline: 'Dịch vụ nhận diện phụ đề chưa kết nối.',
  login: 'Đăng nhập để nhận diện chữ trong video.',
  busy: 'Hàng đợi nhận diện đang đầy. Hãy thử lại sau ít phút.',
  download: 'Chưa lấy được hình ảnh video để nhận diện chữ.',
  no_text: 'Chưa đọc được chữ tiếng Trung trong video. Nhận diện giọng nói cần tệp có âm thanh trong thư viện.',
  speech: 'Chưa nhận diện được lời thoại trong tệp.',
};

export async function recognizeVideo(
  preview: YoutubeListeningLesson, signal: AbortSignal, refresh: boolean,
  update: (progress: RecognitionProgress, partial?: YoutubeListeningLesson) => void,
) {
  const videoId = preview.videoId;
  async function request(jobId?: string, offset = 0) {
    const res = await fetch('/api/listening/recognize', {
      method: 'POST', signal, headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ videoId, jobId, offset, refresh }),
    });
    const data = await res.json();
    signal.throwIfAborted();
    if (!res.ok || data.stage === 'failed') throw new Error(errors[data.error] ?? 'Nhận diện phụ đề bị gián đoạn.');
    return data;
  }

  update({ stage: 'queued', percent: 0, count: 0, seconds: 0, duration: 0 });
  const { id } = await request();
  if (!id) throw new Error(errors.offline);
  const lines: ListeningSubtitleLine[] = [];
  while (!signal.aborted) {
    const result = await request(id, lines.length);
    if (result.videoId !== videoId || !Array.isArray(result.lines)
        || !Number.isSafeInteger(result.count) || result.count < lines.length + result.lines.length
        || (result.count > lines.length && !result.lines.length)
        || (result.stage === 'done' && !result.count)
        || (result.lines.length && result.lines[0].index !== lines.length)) throw new Error(errors.offline);
    lines.push(...result.lines);
    const partial: YoutubeListeningLesson = {
      ...preview, lines: [...lines], captionSource: result.method,
      durationSeconds: result.duration || preview.durationSeconds,
    };
    if (result.stage === 'done' && lines.length === result.count && lines.length) return partial;
    const progress = result.stage === 'done'
      ? { ...result, percent: Math.floor(100 * lines.length / result.count), count: lines.length }
      : result;
    update(progress, result.lines.length ? partial : undefined);
    if (lines.length >= result.count) await new Promise(resolve => setTimeout(resolve, 2200));
  }
  throw new Error('Đã dừng nhận diện.');
}

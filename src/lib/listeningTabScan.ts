import type { ListeningSubtitleLine, YoutubeListeningLesson } from './youtubeListening';

type Player = {
  getCurrentTime(): number;
  getDuration(): number;
  getPlayerState(): number;
  seekTo(time: number, allowSeekAhead: boolean): void;
  playVideo(): void;
  pauseVideo(): void;
};

type Band = { at: number; image: string };
type Croppable = MediaStreamTrack & { cropTo?: (target: unknown) => Promise<void> };
type RegionWindow = Window & { CropTarget?: { fromElement(element: Element): Promise<unknown> } };
const unsupported = 'Trình duyệt chưa hỗ trợ quét riêng vùng video. Hãy mở trang bằng Chrome trên máy tính qua HTTPS hoặc localhost.';
const wrongTab = 'Hãy chọn chính tab đang mở bài luyện nghe để quét chữ.';
const interrupted = 'Đã ngắt quét. Hãy giữ video trong tầm nhìn và tránh tua khi đang quét.';
const offline = 'Không kết nối được dịch vụ đọc chữ. Hãy kiểm tra dịch vụ OCR rồi thử lại.';

export function isPhoneticTranslation(line: ListeningSubtitleLine) {
  // A translator may just transliterate an unrecognized phrase or name.
  // Limit this check to automatic lines, preserving all manual corrections.
  if (line.confidence === undefined || !line.pinyin || !line.meaningVi) return false;
  const fold = (s: string) => s.normalize('NFD').toLowerCase().replace(/[^a-z]/g, '');
  const syllables = fold(line.pinyin);
  return syllables.length >= 5 && syllables === fold(line.meaningVi);
}

// OCR can read a single corrupted frame while the subtitle is fading in or
// out. Keep the original IDs so edits always reach the right cached line.
export function filterOcrLines(lines: ListeningSubtitleLine[]) {
  const kept = lines.filter((line, i) => {
    if (line.confidence === undefined || line.confidence >= .9) return true;
    const duration = line.end - line.start;
    if (line.confidence < .85 && isPhoneticTranslation(line)) return false;
    if (duration <= .3 && line.confidence < .85) return false;
    if (duration > 1.2) return true;
    const text = line.hanzi.replace(/[^\p{Script=Han}]/gu, '');
    const mixed = /[a-zA-Z]/.test(line.hanzi);
    return ![lines[i - 1], lines[i + 1]].some(other => {
      if (!other || Math.max(other.start - line.end, line.start - other.end) > .55
        || (other.confidence ?? 1) < .9) return false;
      const adjacent = other.hanzi.replace(/[^\p{Script=Han}]/gu, '');
      return text.length >= 2 && (adjacent.includes(text)
        || (mixed && (adjacent.startsWith(text.slice(0, 2)) || adjacent.endsWith(text.slice(-2)))));
    });
  });
  if (!kept.length || kept.length === lines.length) return lines;
  return kept.map((line, index) => ({ ...line, index }));
}

export function mergeTabLines(lines: ListeningSubtitleLine[], batch: ListeningSubtitleLine[]) {
  for (const line of batch) {
    const last = lines.at(-1);
    if (last && last.hanzi === line.hanzi && line.start - last.end <= .45) {
      lines[lines.length - 1] = { ...last, end: Math.max(last.end, line.end),
        meaningVi: last.meaningVi || line.meaningVi };
      continue;
    }
    if (last && line.start <= last.start) continue;
    if (last && line.start < last.end) lines[lines.length - 1] = { ...last, end: line.start };
    lines.push({ ...line, index: lines.length, id: 'line-' + (lines.length + 1) });
  }
}

async function readBands(videoId: string, frames: Band[], signal: AbortSignal) {
  const response = await fetch('/api/listening/recognize', {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ videoId, frames }), signal: AbortSignal.any([signal, AbortSignal.timeout(30000)]),
  });
  if (!response.ok) throw new Error(offline);
  const data = await response.json();
  if (data.videoId !== videoId || !Array.isArray(data.lines)) throw new Error(offline);
  return data.lines as ListeningSubtitleLine[];
}

export async function scanListeningTab(
  mount: HTMLElement, player: Player, lesson: YoutubeListeningLesson,
  cancel: AbortSignal, stop: AbortSignal,
  update: (partial: YoutubeListeningLesson, draining: boolean) => void,
) {
  const crop = (window as RegionWindow).CropTarget;
  if (!crop || !navigator.mediaDevices?.getDisplayMedia) throw new Error(unsupported);
  const stream = await navigator.mediaDevices.getDisplayMedia({
    video: { displaySurface: 'browser', frameRate: 10 }, audio: false,
    preferCurrentTab: true, selfBrowserSurface: 'include', surfaceSwitching: 'exclude',
    monitorTypeSurfaces: 'exclude',
  } as DisplayMediaStreamOptions).catch(() => { throw new Error('Chưa chia sẻ tab. Bạn có thể thử lại khi sẵn sàng.'); });
  const track: Croppable = stream.getVideoTracks()[0];
  const video = document.createElement('video');
  let released = false;
  const release = () => {
    if (released) return;
    released = true;
    stream.getTracks().forEach(item => item.stop());
    video.srcObject = null;
  };
  cancel.addEventListener('abort', release, { once: true });
  stop.addEventListener('abort', release, { once: true });
  try {
    cancel.throwIfAborted();
    if (stop.aborted) return;
    if (!track || track.getSettings().displaySurface !== 'browser') throw new Error(wrongTab);
    if (!track.cropTo || !video.requestVideoFrameCallback) throw new Error(unsupported);
    mount.scrollIntoView({ block: 'center', behavior: 'instant' });
    // Never attach an uncropped stream to a video or canvas. A different tab
    // cannot apply this document's crop target.
    try {
      await track.cropTo(await crop.fromElement(mount));
    } catch {
      throw new Error(wrongTab);
    }
    cancel.throwIfAborted();
    if (stop.aborted || track.readyState === 'ended') return;
    video.muted = true;
    video.playsInline = true;
    video.srcObject = stream;
    await new Promise<void>((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error(interrupted)), 10000);
      video.play().then(resolve, reject).finally(() => clearTimeout(timer));
    });
    cancel.throwIfAborted();
    if (released) return;
    const canvas = document.createElement('canvas');
    canvas.width = 960;
    canvas.height = 156;
    const context = canvas.getContext('2d');
    if (!context) throw new Error(unsupported);
    const start = lesson.tabScanUntil ?? 0;
    const lines = lesson.tabScanUntil === undefined ? [] : [...lesson.lines];
    let until = start;
    let duration = player.getDuration();
    let last = start - .2;
    let pending: Promise<void> | undefined;
    let buffer: Band[] = [];
    let failure = '';
    let complete = false;
    const snapshot = (): YoutubeListeningLesson => ({
      ...lesson, captionSource: 'ocr', durationSeconds: duration || lesson.durationSeconds,
      lines: [...lines], tabScanUntil: until,
    });
    const submit = () => {
      const batch = buffer;
      buffer = [];
      pending = readBands(lesson.videoId, batch, cancel).then(result => {
        if (cancel.aborted) return;
        mergeTabLines(lines, result);
        until = Math.min(7200, batch[batch.length - 1].at + .2);
        update(snapshot(), false);
      }).catch(() => { failure = offline; }).finally(() => { pending = undefined; });
    };

    const hidden = () => { if (document.hidden) release(); };
    document.addEventListener('visibilitychange', hidden);
    try {
      player.seekTo(start, true);
      player.playVideo();
      update(snapshot(), false);
      const seekDeadline = performance.now() + 6000;
      let fresh = false;
      const onFrame = () => {
        fresh = true;
        if (video.srcObject) video.requestVideoFrameCallback(onFrame);
      };
      video.requestVideoFrameCallback(onFrame);
      while (!cancel.aborted && !stop.aborted && track.readyState === 'live' && !failure) {
        await new Promise(resolve => setTimeout(resolve, 60));
        if (cancel.aborted || stop.aborted || !video.srcObject || failure || track.readyState !== 'live') break;
        const state = player.getPlayerState();
        const at = player.getCurrentTime();
        duration = player.getDuration() || duration;
        if (state === 0 && (last >= start || performance.now() > seekDeadline)) {
          complete = duration > 0 && last >= start && last >= duration - 1;
          if (!complete) failure = interrupted;
          break;
        }
        if (duration > 7200) {
          failure = 'Chỉ hỗ trợ quét video dài tối đa 2 giờ.';
          break;
        }
        if (state !== 1) continue;
        if (last < start && Math.abs(at - start) > .8 && performance.now() < seekDeadline) continue;
        if (at < last - .4 || at > last + 1) {
          failure = interrupted;
          break;
        }
        if (at - last < .18 || at < start || !fresh || track.muted) continue;
        const rect = mount.getBoundingClientRect();
        if (document.hidden || rect.top < -1 || rect.bottom > window.innerHeight + 1 || rect.left < -1
          || ![.1, .5, .9].every(x => mount.contains(document.elementFromPoint(
            rect.left + x * rect.width, rect.top + .86 * rect.height)))
          || rect.right > window.innerWidth + 1 || Math.abs(video.videoWidth / video.videoHeight - 16/9) > .05) {
          failure = interrupted;
          break;
        }
        fresh = false;
        const height = video.videoHeight * 156 / 540;
        context.drawImage(video, 0, video.videoHeight - height, video.videoWidth, height, 0, 0, 960, 156);
        buffer.push({ at, image: canvas.toDataURL('image/jpeg', .9).split(',')[1] });
        last = at;
        if (buffer.length === 8) {
          // Limit memory to one request and one buffer, even on slow OCR hosts.
          if (pending) {
            player.pauseVideo();
            update(snapshot(), true);
            await pending;
            if (failure || cancel.aborted || stop.aborted || !video.srcObject) break;
            player.playVideo();
          }
          submit();
        }
      }
    } finally {
      document.removeEventListener('visibilitychange', hidden);
      release();
      if (!cancel.aborted && mount.isConnected) player.pauseVideo();
    }
    cancel.throwIfAborted();
    await pending;
    if (buffer.length && failure !== offline && !cancel.aborted) {
      submit();
      await pending;
    }
    cancel.throwIfAborted();
    if (failure) throw new Error(failure);
    if (!lines.length) throw new Error('Chưa đọc được chữ Hán. Hãy kiểm tra xem video có chữ rõ ở phía dưới khung hình.');
    return { ...snapshot(), tabScanUntil: complete ? undefined : until };
  } finally {
    cancel.removeEventListener('abort', release);
    stop.removeEventListener('abort', release);
    release();
  }
}

import { hasChineseSubtitles, type YoutubeListeningLesson } from './youtubeListening';

const DATABASE = 'dodo-listening';
const STORE = 'youtube-subtitles';

export function validCachedLesson(videoId: string, lesson?: YoutubeListeningLesson): lesson is YoutubeListeningLesson {
  return lesson?.videoId === videoId && typeof lesson.title === 'string'
    && (lesson.tabScanUntil === undefined || (lesson.captionSource === 'ocr'
      && Number.isFinite(lesson.tabScanUntil) && lesson.tabScanUntil >= 0 && lesson.tabScanUntil <= 7200))
    && Array.isArray(lesson.lines) && lesson.lines.length > (lesson.openingWordCount ?? 0)
    && lesson.lines.every((line, index) => line?.index === index
      && Number.isFinite(line.start) && Number.isFinite(line.end) && line.end > line.start
      && typeof line.hanzi === 'string' && typeof line.pinyin === 'string'
      && typeof line.meaningVi === 'string' && Array.isArray(line.tokens)
      && line.tokens.every(token => typeof token?.text === 'string' && typeof token.pinyin === 'string'))
    && hasChineseSubtitles(lesson);
}

// Resolve writes only after IndexedDB has committed. A blocked browser store must
// never prevent the learner from opening a lesson over the network.
function accessCache<T>(mode: IDBTransactionMode, run: (store: IDBObjectStore) => IDBRequest<T>) {
  return new Promise<T>((resolve, reject) => {
    const open = indexedDB.open(DATABASE, 1);
    let expired = false;
    const timer = window.setTimeout(() => {
      expired = true;
      reject(new Error('Subtitle cache unavailable'));
    }, 2500);
    const fail = () => {
      window.clearTimeout(timer);
      reject(new Error('Subtitle cache unavailable'));
    };
    open.onupgradeneeded = () => open.result.createObjectStore(STORE);
    open.onerror = fail;
    open.onsuccess = () => {
      const db = open.result;
      try {
        if (expired) return;
        const tx = db.transaction(STORE, mode);
        const request = run(tx.objectStore(STORE));
        tx.onabort = fail;
        tx.oncomplete = () => {
          window.clearTimeout(timer);
          resolve(request.result);
        };
      } catch {
        fail();
      } finally {
        db.close();
      }
    };
  });
}

export async function readSubtitleCache(scope: string, videoId: string) {
  const lesson = await accessCache<YoutubeListeningLesson | undefined>('readonly',
    store => store.get([scope, videoId])).catch(() => undefined);
  return validCachedLesson(videoId, lesson) ? lesson : null;
}

export async function writeSubtitleCache(scope: string, lesson: YoutubeListeningLesson) {
  if (!validCachedLesson(lesson.videoId, lesson)) return false;
  return accessCache('readwrite', store => store.put(lesson, [scope, lesson.videoId]))
    .then(() => true, () => false);
}
